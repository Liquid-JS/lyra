import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * Packs the built packages as tarballs to try a build before it's released, e.g. in a test app:
 * `node scripts/pack-local.ts <folder>`, after `yarn build`. Each gets a version of its own, a prerelease of the
 * package's, e.g. `22.0.0-local.<time>`, so nothing of npm's is taken for it, and the packages ask for each other at
 * these versions. `ng add` with the `@liquid-js/lyra` tarball adds the other packages from their tarballs where they
 * were packed: pack into the folder the test app will use, rather than moving them after. It changes the builds in
 * `dist`, so build again before publishing.
 */
const root = resolve(import.meta.dirname, '..')
const folder = resolve(process.argv[2] ?? '')
if (!process.argv[2]) {
    console.error('Name the folder to pack into: node scripts/pack-local.ts <folder>')
    process.exit(1)
}
mkdirSync(folder, { recursive: true })

const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 12)
const packages = ['lyra', 'core', 'icons', 'auth', 'extras', 'native', 'date-fns', 'moment'].filter((name) => existsSync(join(root, 'dist', name, 'package.json')))
type Manifest = { name: string, version: string } & Partial<Record<'dependencies' | 'peerDependencies' | 'optionalDependencies', Record<string, string>>>
const manifests = new Map<string, Manifest>()
const local = new Map<string, string>()
for (const name of packages) {
    const manifest = JSON.parse(readFileSync(join(root, 'dist', name, 'package.json'), 'utf8')) as Manifest
    // A prerelease of the release: `22.0.0-local.<time>`, or `22.0.0-alpha.3.local.<time>` of a prerelease.
    const release = manifest.version.replace(/[-.]local\.\d+$/, '')
    manifest.version = `${release}${release.includes('-') ? '.' : '-'}local.${stamp}`
    manifests.set(name, manifest)
    local.set(manifest.name, manifest.version)
}
const tarballs: Record<string, string> = {}
for (const [name, manifest] of manifests) {
    // A release's ranges, e.g. `^22.0.0`, don't take a prerelease of it: the packages ask for each other's local build.
    for (const field of ['dependencies', 'peerDependencies', 'optionalDependencies'] as const) {
        for (const dependency of Object.keys(manifest[field] ?? {})) {
            const version = local.get(dependency)
            if (version && manifest[field]) {
                manifest[field][dependency] = version
            }
        }
    }
    writeFileSync(join(root, 'dist', name, 'package.json'), `${JSON.stringify(manifest, undefined, 2)}\n`)
    tarballs[manifest.name] = join(folder, `${manifest.name.replace('@', '').replace('/', '-')}-${manifest.version}.tgz`)
}

// `ng add` adds the other packages from these tarballs, rather than the registry.
const versions = join(root, 'dist', 'lyra', 'schematics', 'lyra-packages.json')
writeFileSync(versions, `${JSON.stringify(Object.fromEntries(Object.entries(tarballs).map(([name, tarball]) => [name, `file:${tarball}`])), undefined, 4)}\n`)

for (const name of packages) {
    execFileSync('npm', ['pack', '--pack-destination', folder], { cwd: join(root, 'dist', name), stdio: 'ignore', shell: process.platform === 'win32' })
}
console.log(Object.values(tarballs).join('\n'))
