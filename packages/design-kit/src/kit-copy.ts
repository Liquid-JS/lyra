import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'

import { readZipEntries, replaceZipEntries } from './zip.ts'

/**
 * Copies a saved `.sketch` document, e.g. the kit, as a document of its own: Sketch tells libraries apart by their
 * documents' IDs, so a copy made in Finder is the same library as the kit, and a design can't use both, e.g. the kit
 * themed light and a copy themed dark. The copy has a new ID and is otherwise the same, byte for byte, so apply its
 * theme to it after, e.g. with `base: 'dark'`, and add it as a library beside the kit. It reads and writes the files,
 * so Sketch needn't run:
 *
 * ```sh
 * node kit-copy.mjs "Lyra design kit.sketch" "Lyra design kit Dark.sketch"
 * ```
 */
function main(source: string | undefined, target: string | undefined) {
    if (!source || !target) {
        console.error('Usage: node kit-copy.mjs <document.sketch> <copy.sketch>')
        process.exit(1)
    }
    if (resolve(source) === resolve(target) || existsSync(target)) {
        console.error(`${target} is there already: name a new file for the copy.`)
        process.exit(1)
    }
    const archive = readFileSync(source)
    const json = readZipEntries(archive, (name) => name === 'document.json').get('document.json')
    if (!json) {
        throw new Error(`${source} has no document.json, as a saved .sketch file has.`)
    }
    const document = JSON.parse(json.toString('utf8')) as { do_objectID: string }
    const before = document.do_objectID
    document.do_objectID = randomUUID().toUpperCase()
    writeFileSync(target, replaceZipEntries(archive, new Map([['document.json', Buffer.from(JSON.stringify(document))]])))
    console.log(`${basename(target)}: a copy of ${basename(source)} as a document of its own, ${document.do_objectID}, not ${before}. Apply its theme to it, then add it as a library.`)
}

main(process.argv[2], process.argv[3])
