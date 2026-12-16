import { join, resolve } from 'node:path'

/** The repository's root. */
export const ROOT = resolve(import.meta.dirname, '..', '..', '..')

/** What the kit's scripts write: the capture, the model, Sketch's scripts, the manifest and the bundle. */
export const KIT_DIR = join(ROOT, 'dist', 'design-kit')

/**
 * The kit's Sketch file, which its builds update, git ignores: each release has it, so a lost one comes from the
 * latest release's download.
 */
export const KIT_FILE = join(ROOT, 'packages', 'design-kit', 'kit', 'Lyra design kit.sketch')

/** Sketch's command-line tool, which runs a plugin's command in Sketch. */
export const SKETCHTOOL = '/Applications/Sketch.app/Contents/MacOS/sketchtool'
