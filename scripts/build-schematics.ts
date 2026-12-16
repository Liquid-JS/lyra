import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'

/**
 * Builds `@liquid-js/lyra`, the package `ng add` runs, into `dist/lyra`: compiles its schematics, copies their JSON
 * and template files, its README and licence, and its manifest without the scripts. `--spec` compiles the specs too,
 * for `yarn test:schematics`.
 *
 * It records the data `ng add` needs beside the schematics, as it runs before any other Lyra package is installed:
 * the version each Lyra package has in this build (`lyra-packages.json`), to add them at, since a release only bumps
 * the packages it changes and a range of the whole major line would let npm install whatever its `latest` tag points
 * at; and core's peer dependencies (`core-peer-dependencies.json`), for `@angular/cdk` in a project that names no
 * `@angular/core`, whose major it otherwise follows.
 */
const source = join('packages', 'lyra')
const out = join('dist', 'lyra')
const spec = process.argv.includes('--spec')

if (!spec) {
    rmSync(out, { recursive: true, force: true })
}
execFileSync(join('node_modules', '.bin', 'tsc'), ['-p', join(source, spec ? 'tsconfig.schematics.spec.json' : 'tsconfig.schematics.json')], {
    stdio: 'inherit',
    shell: process.platform === 'win32'
})

const schematics = join(source, 'schematics')
for (const entry of readdirSync(schematics, { recursive: true, withFileTypes: true })) {
    const file = join(entry.parentPath, entry.name)
    const path = relative(schematics, file).split(sep).join('/')
    if (entry.isFile() && (path.endsWith('.json') || path.includes('/files/'))) {
        const target = join(out, 'schematics', path)
        mkdirSync(dirname(target), { recursive: true })
        copyFileSync(file, target)
    }
}

for (const file of ['README.md', 'LICENSE.txt']) {
    copyFileSync(join(source, file), join(out, file))
}
const manifest = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8')) as Record<string, unknown>
delete manifest['scripts']
writeFileSync(join(out, 'package.json'), `${JSON.stringify(manifest, undefined, 4)}\n`)

interface Manifest {
    name?: string
    version?: string
    private?: boolean
    peerDependencies?: Record<string, string>
}
const versions: Record<string, string> = {}
let corePeers: Record<string, string> = {}
for (const dir of readdirSync('packages')) {
    const file = join('packages', dir, 'package.json')
    if (!existsSync(file)) {
        continue
    }
    const { name, version, private: isPrivate, peerDependencies } = JSON.parse(readFileSync(file, 'utf8')) as Manifest
    if (name?.startsWith('@liquid-js/lyr-') && version && !isPrivate) {
        versions[name] = version
    }
    if (name === '@liquid-js/lyr-core') {
        corePeers = peerDependencies ?? {}
    }
}
writeFileSync(join(out, 'schematics', 'lyra-packages.json'), `${JSON.stringify(versions, undefined, 4)}\n`)
writeFileSync(join(out, 'schematics', 'core-peer-dependencies.json'), `${JSON.stringify(corePeers, undefined, 4)}\n`)
