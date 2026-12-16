import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { checkDesignKit, releaseVersion, uploadDesignKit } from './design-kit-release.ts'

interface Manifest {
    name?: string
    version?: string
    private?: boolean
}

const shell = process.platform === 'win32'

const readManifests = (root: string) =>
    readdirSync(root)
        .map((dir) => ({ dir: join(root, dir), file: join(root, dir, 'package.json') }))
        .filter(({ file }) => existsSync(file))
        .map(({ dir, file }) => ({ dir, ...(JSON.parse(readFileSync(file, 'utf8')) as Manifest) }))

// Whether the registry already has this version. Packages the release didn't change keep a version that's published.
const isPublished = (name: string, version: string) => {
    const result = spawnSync('npm', ['view', `${name}@${version}`, 'version'], { encoding: 'utf8', shell })
    if (result.status === 0) {
        return result.stdout.trim() === version
    }
    // A package that was never published.
    if (result.stderr.includes('E404')) {
        return false
    }
    throw new Error(`Couldn't check ${name}@${version} on the registry:\n${result.stderr}`)
}

/**
 * Publishes every built package under dist/ whose version isn't on the registry yet, so a release that changed only
 * some packages publishes those. Extra arguments are forwarded to `npm publish`, so `yarn publish -- --dry-run`
 * validates a release without uploading anything.
 *
 * A prerelease is tagged `prerelease`. A package that fails to publish doesn't stop the others: they're listed at the
 * end, and the script fails without uploading the design kit, so running it again publishes what's left, then the kit.
 *
 * Every build must have its package's current version, so a build from before the release isn't published.
 *
 * The release's GitHub release then gets the design kit, bundled for its version with `yarn design-kit:bundle`, which
 * is checked first, so a release isn't published without its kit.
 */
const sources = new Map(readManifests('packages').map((manifest) => [manifest.name, manifest.version]))
const builds = readManifests('dist').filter(({ name, private: isPrivate }) => !isPrivate && name?.startsWith('@liquid-js/'))

const stale = builds.filter(({ name, version }) => sources.get(name) !== version)
if (stale.length) {
    const list = stale.map(({ dir, name, version }) => `  ${dir}: ${name}@${version}, the package is at ${sources.get(name) ?? 'nothing'}`)
    console.error(`These builds don't match their packages; build them again before publishing:\n${list.join('\n')}`)
    process.exit(1)
}

const args = process.argv.slice(2)
const release = releaseVersion()
checkDesignKit(release)

const failed = new Array<string>()
for (const { dir, name, version } of builds) {
    if (!name || !version) {
        continue
    }
    if (isPublished(name, version)) {
        console.log(`Skipping ${name}@${version}, already published`)
        continue
    }
    const prerelease = version.includes('-')
    try {
        console.log(`Publishing ${name}@${version} from ${dir}`)
        execFileSync('npm', ['publish', '--access', 'public', ...(prerelease && !args.includes('--tag') ? ['--tag', 'prerelease'] : []), ...args], { cwd: dir, stdio: 'inherit', shell })
    } catch (err) {
        console.error(err)
        failed.push(`${name}@${version}`)
    }
}

if (failed.length) {
    console.error(`These packages didn't publish, so the design kit wasn't uploaded; run yarn publish again:\n${failed.map((pkg) => `  ${pkg}`).join('\n')}`)
    process.exit(1)
}

if (args.includes('--dry-run')) {
    console.log(`Would upload the design kit to v${release}`)
} else {
    await uploadDesignKit(release)
}
