import { crc32, deflateRawSync, inflateRawSync } from 'node:zlib'

/** Where a ZIP archive's central directory ends: its signature, within the last 64 KiB and 22 bytes, its comment's room. */
function endOfDirectory(archive: Buffer): number {
    for (let candidate = archive.length - 22; candidate >= Math.max(0, archive.length - 65_557); candidate--) {
        if (archive.readUInt32LE(candidate) === 0x06054b50) {
            return candidate
        }
    }
    throw new Error('Not a ZIP archive, as a .sketch file is.')
}

/** Each file's entry in a ZIP archive's central directory: its name, and where its entry and its local header are. */
function* directory(archive: Buffer): Generator<{ name: string, at: number, length: number, local: number }> {
    const end = endOfDirectory(archive)
    const count = archive.readUInt16LE(end + 10)
    let at = archive.readUInt32LE(end + 16)
    for (let index = 0; index < count; index++) {
        const nameLength = archive.readUInt16LE(at + 28)
        const length = 46 + nameLength + archive.readUInt16LE(at + 30) + archive.readUInt16LE(at + 32)
        yield { name: archive.toString('utf8', at + 46, at + 46 + nameLength), at, length, local: archive.readUInt32LE(at + 42) }
        at += length
    }
}

/** The files in a ZIP archive whose names pass `wanted`, e.g. a `.sketch` document's pages, read from its central directory. */
export function readZipEntries(archive: Buffer, wanted: (name: string) => boolean): Map<string, Buffer> {
    const entries = new Map<string, Buffer>()
    for (const { name, at, local } of directory(archive)) {
        if (wanted(name)) {
            const method = archive.readUInt16LE(at + 10)
            const compressed = archive.readUInt32LE(at + 20)
            const dataAt = local + 30 + archive.readUInt16LE(local + 26) + archive.readUInt16LE(local + 28)
            const data = archive.subarray(dataAt, dataAt + compressed)
            entries.set(name, method === 8 ? inflateRawSync(data) : Buffer.from(data))
        }
    }
    return entries
}

/**
 * A ZIP archive with some of its files' contents replaced, deflated, and the others as they were, byte for byte, e.g. a
 * `.sketch` document with a new `document.json`.
 */
export function replaceZipEntries(archive: Buffer, replaced: Map<string, Buffer>): Buffer {
    const locals: Buffer[] = []
    const central: Buffer[] = []
    let offset = 0
    for (const { name, at, length, local } of directory(archive)) {
        const header = Buffer.from(archive.subarray(at, at + length))
        const localLength = 30 + archive.readUInt16LE(local + 26) + archive.readUInt16LE(local + 28)
        let localHeader = Buffer.from(archive.subarray(local, local + localLength))
        const dataAt = local + localLength
        const dataEnd = dataAt + archive.readUInt32LE(at + 20)
        // A data descriptor after the data, where the header leaves the sizes to it: with its signature, or without.
        const descriptor = archive.readUInt16LE(local + 6) & 0x08 ? (archive.readUInt32LE(dataEnd) === 0x08074b50 ? 16 : 12) : 0
        let data = archive.subarray(dataAt, dataEnd + descriptor)
        const contents = replaced.get(name)
        if (contents) {
            data = deflateRawSync(contents)
            const crc = crc32(contents)
            // Sizes and checksums in the headers, without a data descriptor after the data.
            localHeader = Buffer.concat([archive.subarray(local, local + 30), archive.subarray(local + 30, local + 30 + archive.readUInt16LE(local + 26))])
            localHeader.writeUInt16LE(0, 28)
            localHeader.writeUInt16LE(archive.readUInt16LE(local + 6) & ~0x08, 6)
            localHeader.writeUInt16LE(8, 8)
            for (const [target, base] of [[localHeader, 14], [header, 16]] as const) {
                target.writeUInt32LE(crc, base)
                target.writeUInt32LE(data.length, base + 4)
                target.writeUInt32LE(contents.length, base + 8)
            }
            header.writeUInt16LE(header.readUInt16LE(8) & ~0x08, 8)
            header.writeUInt16LE(8, 10)
        }
        header.writeUInt32LE(offset, 42)
        locals.push(localHeader, data)
        central.push(header)
        offset += localHeader.length + data.length
    }
    const directoryBytes = Buffer.concat(central)
    const end = Buffer.from(archive.subarray(endOfDirectory(archive), endOfDirectory(archive) + 22))
    end.writeUInt32LE(directoryBytes.length, 12)
    end.writeUInt32LE(offset, 16)
    end.writeUInt16LE(0, 20)
    return Buffer.concat([...locals, directoryBytes, end])
}
