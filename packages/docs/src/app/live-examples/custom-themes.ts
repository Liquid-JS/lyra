import { computed, Injector, Signal } from '@angular/core'
import { NbComponentDefaults } from '@liquid-js/lyr-core'

import { NgdThemeDrafts } from '../blocks/components/theme-editor-block/theme-drafts.service'
import { googleFontsUrl, themeDefaults } from '../blocks/components/theme-editor-block/theme-export'
import { NgdThemeValuesService } from '../blocks/components/theme-editor-block/theme-values.service'
import { NgdExampleTheme } from './example-themes'

/** A theme of the Theme Editor's, as an example shows it: its base theme, and what it changes. */
export interface NgdCustomTheme {
    base: NgdExampleTheme
    /** Theme variables by name, without the leading `--`, as CSS values. */
    variables: Record<string, string>
    defaults: NbComponentDefaults
    /** Google Fonts family specs. */
    fonts: string[]
}

/**
 * A saved theme, by its id, as it is now: it follows the theme's edits once they're saved, and is none once it's
 * deleted. Loaded with the Theme Editor's code, so a page that shows no saved theme doesn't load it.
 */
export async function customTheme(injector: Injector, id: string): Promise<Signal<NgdCustomTheme | undefined>> {
    const drafts = injector.get(NgdThemeDrafts)
    const values = injector.get(NgdThemeValuesService)
    const base = drafts.drafts().find((draft) => draft.id === id)?.base
    if (base) {
        await values.loadThemes(base)
    }
    return computed(() => {
        const draft = drafts.drafts().find((item) => item.id === id)
        if (!draft || !values.has()(draft.base)) {
            return undefined
        }
        return {
            base: draft.base as NgdExampleTheme,
            variables: drafts.variablesOf(draft),
            defaults: themeDefaults(draft),
            fonts: draft.fonts ?? []
        }
    })
}

/** Links a theme's fonts from Google Fonts once, for every example that shows them. */
export function loadFonts(document: Document, fonts: string[]) {
    if (!fonts.length) {
        return
    }
    const href = googleFontsUrl(fonts)
    if ([...document.head.querySelectorAll<HTMLLinkElement>('link[data-ngd-example-fonts]')].some((linked) => linked.href === href)) {
        return
    }
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = href
    link.setAttribute('data-ngd-example-fonts', '')
    document.head.appendChild(link)
}
