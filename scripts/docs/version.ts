import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

/** Lyra's version, the release's, in lerna.json: the docs are for it, and its GitHub release has its design kit. */
export const LYRA_VERSION = (JSON.parse(readFileSync(join(resolve(import.meta.dirname, '..', '..'), 'lerna.json'), 'utf8')) as { version: string }).version

/** An article's text with `{{version}}` as Lyra's version, e.g. in a link to its release's design kit. */
export const withVersion = (text: string): string => text.replaceAll('{{version}}', LYRA_VERSION)
