import { execFileSync } from 'node:child_process'
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * The design kit's download, `dist/design-kit/Lyra-design-kit.zip`: a folder, `Lyra design kit`, with the kit, its
 * plugin, `lyra-kit.json`, `tokens.json`, the licence and a README that says what each is and where to start. It takes
 * the kit's Sketch file, saved after its last build, and the rest from `dist/design-kit`, so it runs after
 * `yarn design-kit:sketch`, the kit's build in Sketch and `yarn design-kit:manifest`:
 *
 *   yarn design-kit:bundle "<kit.sketch>"
 */

const root = resolve(import.meta.dirname, '..', '..', '..')
const kitDir = join(root, 'dist', 'design-kit')
// A relative path is from the repository's root, where the root's scripts run; Yarn runs this one in its package.
const sketchFile = process.argv[2] ? resolve(root, process.argv[2]) : undefined
if (!sketchFile) {
    console.error('Name the kit\'s Sketch file: yarn design-kit:bundle "<kit.sketch>"')
    process.exit(1)
}

const plugin = join(kitDir, 'Lyra design kit.sketchplugin')
const missing = [sketchFile, plugin, join(kitDir, 'lyra-kit.json'), join(kitDir, 'tokens.json')].filter((file) => !existsSync(file))
if (missing.length) {
    console.error(`Build the kit first; these are missing:\n${missing.map((file) => `  ${file}`).join('\n')}`)
    process.exit(1)
}

const staging = join(kitDir, 'bundle')
const folder = join(staging, 'Lyra design kit')
const zip = join(kitDir, 'Lyra-design-kit.zip')
rmSync(staging, { recursive: true, force: true })
rmSync(zip, { force: true })
mkdirSync(folder, { recursive: true })

copyFileSync(sketchFile, join(folder, 'Lyra design kit.sketch'))
cpSync(plugin, join(folder, 'Lyra design kit.sketchplugin'), { recursive: true })
copyFileSync(join(kitDir, 'lyra-kit.json'), join(folder, 'lyra-kit.json'))
copyFileSync(join(kitDir, 'tokens.json'), join(folder, 'tokens.json'))
copyFileSync(join(root, 'packages', 'design-kit', 'KIT-LICENSE.txt'), join(folder, 'LICENSE.txt'))

// The release's version, which names its tag and the GitHub release the kit goes on: a package the release didn't
// change keeps an earlier one.
const { version } = JSON.parse(readFileSync(join(root, 'lerna.json'), 'utf8')) as { version: string }
const readme = readFileSync(join(root, 'packages', 'design-kit', 'BUNDLE-README.md'), 'utf8')
writeFileSync(join(folder, 'README.md'), readme.replaceAll('__VERSION__', version).replace('__DATE__', new Date().toISOString().slice(0, 10)))

// The plugin is a folder Sketch installs as one; zip keeps it whole, and -X leaves out the Mac's extra attributes.
execFileSync('zip', ['-r', '-X', '-q', zip, 'Lyra design kit'], { cwd: staging, stdio: 'inherit' })
rmSync(staging, { recursive: true, force: true })
console.log(zip)
