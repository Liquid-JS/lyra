import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { crc32, deflateRawSync, inflateRawSync } from 'node:zlib'

import { describe, expect, it } from 'vitest'

import { bothSchemes } from './look-code.ts'
import { readZipEntries, replaceZipEntries } from './zip.ts'

/** A ZIP archive of files, the first stored and the rest deflated, with data descriptors, as Sketch writes them. */
function archiveOf(files: Array<[string, string]>): Buffer {
    const locals: Buffer[] = []
    const central: Buffer[] = []
    let offset = 0
    files.forEach(([name, text], index) => {
        const contents = Buffer.from(text)
        const data = index ? deflateRawSync(contents) : contents
        const crc = Buffer.alloc(4)
        crc.writeUInt32LE(crc32(contents))
        const nameBytes = Buffer.from(name)
        const local = Buffer.alloc(30)
        local.writeUInt32LE(0x04034b50, 0)
        local.writeUInt16LE(8, 6)
        local.writeUInt16LE(index ? 8 : 0, 8)
        local.writeUInt16LE(nameBytes.length, 26)
        const descriptor = Buffer.alloc(16)
        descriptor.writeUInt32LE(0x08074b50, 0)
        crc.copy(descriptor, 4)
        descriptor.writeUInt32LE(data.length, 8)
        descriptor.writeUInt32LE(contents.length, 12)
        const entry = Buffer.alloc(46)
        entry.writeUInt32LE(0x02014b50, 0)
        entry.writeUInt16LE(8, 8)
        entry.writeUInt16LE(index ? 8 : 0, 10)
        crc.copy(entry, 16)
        entry.writeUInt32LE(data.length, 20)
        entry.writeUInt32LE(contents.length, 24)
        entry.writeUInt16LE(nameBytes.length, 28)
        entry.writeUInt32LE(offset, 42)
        locals.push(local, nameBytes, data, descriptor)
        central.push(entry, nameBytes)
        offset += local.length + nameBytes.length + data.length + descriptor.length
    })
    const directory = Buffer.concat(central)
    const end = Buffer.alloc(22)
    end.writeUInt32LE(0x06054b50, 0)
    end.writeUInt16LE(files.length, 8)
    end.writeUInt16LE(files.length, 10)
    end.writeUInt32LE(directory.length, 12)
    end.writeUInt32LE(offset, 16)
    return Buffer.concat([...locals, directory, end])
}

describe('zip', () => {
    it('replaces one file and keeps the others as they were', () => {
        const archive = archiveOf([['meta.json', '{"a":1}'], ['document.json', '{"do_objectID":"A"}'], ['pages/p.json', 'x'.repeat(500)]])
        const copy = replaceZipEntries(archive, new Map([['document.json', Buffer.from('{"do_objectID":"B"}')]]))
        const read = readZipEntries(copy, () => true)
        expect(read.get('meta.json')?.toString()).toBe('{"a":1}')
        expect(read.get('document.json')?.toString()).toBe('{"do_objectID":"B"}')
        expect(read.get('pages/p.json')?.toString()).toBe('x'.repeat(500))
        // Each local header still starts where the central directory says.
        expect(readZipEntries(copy, (name) => name === 'pages/p.json').size).toBe(1)
        expect(inflateRawSync(deflateRawSync(Buffer.from('ok'))).toString()).toBe('ok')
    })

    it('reads a saved kit if there is one', () => {
        let kit: Buffer
        try {
            kit = readFileSync(join(import.meta.dirname, '..', 'kit', 'Lyra design kit.sketch'))
        } catch {
            return
        }
        const copy = replaceZipEntries(kit, new Map([['document.json', Buffer.from('{}')]]))
        expect(readZipEntries(copy, (name) => name === 'document.json').get('document.json')?.toString()).toBe('{}')
        expect(readZipEntries(copy, (name) => name.startsWith('pages/')).size).toBe(readZipEntries(kit, (name) => name.startsWith('pages/')).size)
    })
})

describe('bothSchemes', () => {
    it('puts both themes\' rules first, once', () => {
        const light = '// Light\n@use \'sass:map\';\n@use \'a\';\n\n$x: 1;\n'
        const dark = '// Dark\n@use \'sass:map\';\n@use \'b\';\n\n$x: 2;\n'
        expect(bothSchemes(light, dark)).toBe('@use \'sass:map\';\n@use \'a\';\n@use \'b\';\n\n// Light\n\n$x: 1;\n\n// Dark\n\n$x: 2;\n')
    })
})
