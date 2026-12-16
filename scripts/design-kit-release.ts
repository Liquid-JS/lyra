import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const kitDir = join(root, 'dist', 'design-kit')
const shell = process.platform === 'win32'

/** The files each release has the design kit in: the download, and its map to code and tokens on their own. */
const ASSETS = ['Lyra-design-kit.zip', 'lyra-kit.json', 'tokens.json'].map((file) => join(kitDir, file))

/** The release's version, which its tag is named by, e.g. `v22.0.0`. */
export const releaseVersion = (): string => (JSON.parse(readFileSync(join(root, 'lerna.json'), 'utf8')) as { version: string }).version

/**
 * The GitHub repository the releases are on, `owner/name` from origin's URL: gh needs it named where it can't tell,
 * e.g. in a clone without a default repository.
 */
const repository = () => {
    const url = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: root, encoding: 'utf8' }).trim()
    const name = /github\.com[:/](.+?)(?:\.git)?$/.exec(url)?.[1]
    if (!name) {
        throw new Error(`origin, ${url}, isn't a GitHub repository`)
    }
    return name
}

const inZip = (file: string) => execFileSync('unzip', ['-p', join(kitDir, 'Lyra-design-kit.zip'), `Lyra design kit/${file}`], { maxBuffer: 1 << 28 })

/**
 * The reasons the design kit's files can't go on this version's release, none when they can: the download must be
 * bundled for this version, `yarn design-kit:bundle`, and the JSON files beside it the ones in it.
 */
export function designKitProblems(version: string): string[] {
    const missing = ASSETS.filter((file) => !existsSync(file))
    if (missing.length) {
        return missing.map((file) => `${file} is missing`)
    }
    const readme = inZip('README.md').toString('utf8')
    const built = /built from Lyra (\S+) on/.exec(readme)?.[1]
    return [
        ...(built === version ? [] : [`Lyra-design-kit.zip is from Lyra ${built ?? 'an unknown version'}, not ${version}`]),
        ...['lyra-kit.json', 'tokens.json'].filter((file) => !inZip(file).equals(readFileSync(join(kitDir, file)))).map((file) => `${file} isn't the one in Lyra-design-kit.zip`)
    ]
}

/** Stops with what to do where the design kit's files can't go on this version's release. */
export function checkDesignKit(version: string): void {
    const problems = designKitProblems(version)
    if (problems.length) {
        console.error(`The design kit isn't ready for ${version}:\n${problems.map((problem) => `  ${problem}`).join('\n')}\nBundle the kit, saved after its last build, with yarn design-kit:bundle "<kit.sketch>".`)
        process.exit(1)
    }
}

/**
 * Puts the design kit's files on the version's GitHub release, replacing any it has, e.g. a kit rebuilt since. The
 * tag's workflow makes the release, so this waits for it, up to ten minutes.
 */
export async function uploadDesignKit(version: string): Promise<void> {
    const tag = `v${version}`
    const repo = ['--repo', repository()]
    for (let waited = 0; spawnSync('gh', ['release', 'view', tag, ...repo], { stdio: 'ignore', shell }).status !== 0; waited += 15) {
        if (waited >= 600) {
            throw new Error(`There's no release ${tag} on GitHub: push its tag, or wait for its workflow, then run yarn publish:design-kit`)
        }
        console.log(`Waiting for the release ${tag} on GitHub…`)
        await new Promise((done) => setTimeout(done, 15_000))
    }
    console.log(`Uploading the design kit to ${tag}`)
    execFileSync('gh', ['release', 'upload', tag, ...ASSETS, '--clobber', ...repo], { stdio: 'inherit', shell })
}

// Run on its own, it checks the kit and uploads it, e.g. a kit rebuilt after its release was published.
if (import.meta.filename === resolve(process.argv[1] ?? '')) {
    const version = releaseVersion()
    checkDesignKit(version)
    await uploadDesignKit(version)
}
