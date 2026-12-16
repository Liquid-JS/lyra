import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

import { componentData, fingerprintOf } from './component-data.ts'
import type { Kit } from './kit.ts'
import { KIT_DIR, KIT_FILE } from './paths.ts'

/** The document setting each component's build records its fingerprint in, as sketch/document.ts names it. */
const BUILT = 'lyra-kit-built'

/** Stops where the kit's Sketch file isn't, saying where to get it. */
export function requireKitFile(file = KIT_FILE): void {
    if (!existsSync(file)) {
        console.error(`The kit's Sketch file isn't at ${file}: put it there, e.g. "Lyra design kit.sketch" from the latest release's Lyra-design-kit.zip.`)
        process.exit(1)
    }
}

/**
 * The fingerprints a saved kit's builds recorded, by component: its document settings, under whichever script's
 * identifier wrote them.
 */
export function builtFingerprints(file = KIT_FILE): Record<string, string> {
    const document = JSON.parse(execFileSync('unzip', ['-p', file, 'document.json'], { maxBuffer: 1 << 28 }).toString('utf8')) as { userInfo?: Record<string, Record<string, unknown>> }
    const found = Object.values(document.userInfo ?? {}).find((settings) => settings[BUILT] !== undefined)?.[BUILT]
    return (typeof found === 'string' ? JSON.parse(found) : (found ?? {})) as Record<string, string>
}

/** Each component of the model, in its order, which builds them, with the fingerprint of what its build draws. */
export function modelFingerprints(): Array<{ component: string, key: string, fingerprint: string }> {
    const kit = JSON.parse(readFileSync(join(KIT_DIR, 'kit.json'), 'utf8')) as Kit
    return kit.components.map((component) => ({ component: component.name, key: component.key, fingerprint: fingerprintOf(componentData(kit, component)) }))
}

/** The components the saved kit has from another model, or not at all: built before the model last changed. */
export function staleComponents(file = KIT_FILE): Array<{ component: string, key: string }> {
    const built = builtFingerprints(file)
    return modelFingerprints()
        .filter(({ component, fingerprint }) => built[component] !== fingerprint)
        .map(({ component, key }) => ({ component, key }))
}

/**
 * Says which of the kit's components to build again, from the model in dist/design-kit and the kit's saved file:
 *
 *   yarn design-kit:status [<kit.sketch>]
 */
if (import.meta.filename === resolve(process.argv[1] ?? '')) {
    const file = process.argv[2] ? resolve(process.env['INIT_CWD'] ?? process.cwd(), process.argv[2]) : KIT_FILE
    requireKitFile(file)
    const stale = staleComponents(file)
    console.log(stale.length ? `Build again, with yarn design-kit:build: ${stale.map(({ component }) => component).join(', ')}` : 'The kit is built from the current model.')
}
