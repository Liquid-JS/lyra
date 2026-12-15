import { InjectionToken } from '@angular/core'
import { NgdAreaEntry, NgdDocs } from './docs.model'
import type { NgdPlaygroundData } from './playground/playground-data'

export const STRUCTURE = new InjectionToken<NgdAreaEntry[]>('Docs Structure')
export const DOCS = new InjectionToken<NgdDocs>('Docs Structure')
/** What the playground lists and builds its stories from: its part of the API data. */
export const PLAYGROUND_DATA = new InjectionToken<NgdPlaygroundData>('Playground data')
/** The path of the docs area a page is in, e.g. `components`, which its route provides. */
export const NGD_AREA = new InjectionToken<string>('Docs area')
