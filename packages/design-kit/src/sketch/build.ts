import sketch = require('sketch')

import { openDocument, samePath } from './document.ts'
import { oneLayerIcons } from './icons.ts'

/** What `yarn design-kit:build` has the build plugin run: the kit's file, the components' builds and the theme script. */
interface KitRun {
    document: string
    builds: Array<{ component: string, file: string }>
    theme: string
}

/** The line the run ends with, which `yarn design-kit:build` reads: the components built, those that failed, and the theme's outcome. */
const RESULT = 'LYRA-KIT-BUILD'

/**
 * The build plugin's command: on the kit's file, opened if it isn't, gives each icon one colourable layer where it has
 * none, builds each component the run file lists, in its order, then applies the default theme over the kit, as its
 * builds draw it in the kit's theme, and saves it. A component whose build fails is reported, and the others still
 * built.
 */
export function onRun(context: { run?: unknown }): void {
    run(String(context.run)).catch((error: unknown) => console.log(`${RESULT} ${JSON.stringify({ error: String(error) })}`))
}

async function run(runFile: string): Promise<void> {
    // The run file is a module the command loads from disk, as the components' builds are.
    const load = require as (path: string) => unknown
    const plan = load(runFile) as KitRun
    const wanted = samePath(plan.document)
    const open = sketch.getDocuments().find((candidate) => candidate.path && samePath(String(candidate.path)) === wanted)
    if (!open) {
        await new Promise<void>((done, fail) => sketch.Document.open(plan.document, (error) => (error ? fail(new Error(String(error))) : done())))
    }
    const doc = openDocument(plan.document)

    const icons = oneLayerIcons(doc)
    if (icons.changed) {
        console.log(`Gave ${String(icons.changed)} icons one colourable layer`)
    }

    const built = new Array<string>()
    const failed = new Array<{ component: string, error: string }>()
    for (const [index, { component, file }] of plan.builds.entries()) {
        console.log(`Building ${component} (${String(index + 1)} of ${String(plan.builds.length)})`)
        try {
            const build = load(file) as () => void
            build()
            built.push(component)
        } catch (error) {
            failed.push({ component, error: String(error) })
            console.log(`${component} failed: ${String(error)}`)
        }
    }

    console.log('Applying the default theme')
    const applyTheme = load(plan.theme) as (options: object) => Promise<string>
    const theme = JSON.parse(await applyTheme({ document: doc.id, theme: {}, base: 'default', name: 'Default' })) as { warnings?: string[] }

    await new Promise<void>((done, fail) => doc.save((error) => (error ? fail(new Error(String(error))) : done())))
    // A kit the run opened it closes again, as it found Sketch.
    if (!open) {
        doc.close()
    }
    console.log(`${RESULT} ${JSON.stringify({ built, failed, themeWarnings: theme.warnings ?? [], iconsMixed: icons.mixed })}`)
}
