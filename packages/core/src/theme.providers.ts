import { EnvironmentProviders, inject, makeEnvironmentProviders, PLATFORM_ID, provideEnvironmentInitializer } from '@angular/core'
import { DatePipe, isPlatformBrowser } from '@angular/common'

import { NB_DOCUMENT, NB_MEDIA_BREAKPOINTS, NbThemeOptions, NB_THEME_OPTIONS, NB_JS_THEMES, DEFAULT_MEDIA_BREAKPOINTS } from './theme.options'
import { NbJSThemeOptions } from './services/js-themes/theme.options'
import { NbMediaBreakpoint } from './services/breakpoints.service'
import { NbLayoutDirection, NB_LAYOUT_DIRECTION } from './services/direction.service'

export function windowFactory(platformId: Parameters<typeof isPlatformBrowser>[0]): Window | undefined {
    if (isPlatformBrowser(platformId)) {
        return window
    }

    // Outside the browser there's no window, so code that uses it checks for it; an app that has one on the server
    // can provide its own through `NB_WINDOW`.
    return undefined
}

// Safari on iOS and iPadOS shows an element's `:active` style on touch only while a touch listener is on it or around
// it; one that does nothing, on the document, shows the pressed states of buttons, list items and other controls as a
// finger touches them, as the platform's own controls do. It's passive, so it never holds up scrolling.
function showPressedOnTouch() {
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
        inject(NB_DOCUMENT).addEventListener('touchstart', pressedOnTouch, { passive: true })
    }
}

function pressedOnTouch() {}

/**
 * Provides the theme and the services every Lyra component relies on.
 *
 * @param nbThemeOptions the theme to start with, `default` if not set
 * @param nbJSThemes JS themes to add to the built-in ones; one with a built-in theme's name is merged over it
 * @param nbMediaBreakpoints media breakpoints, `DEFAULT_MEDIA_BREAKPOINTS` if not set
 * @param layoutDirection the layout direction, LTR if not set
 */
export function provideNbTheme(
    nbThemeOptions: NbThemeOptions = { name: 'default' },
    nbJSThemes?: NbJSThemeOptions[],
    nbMediaBreakpoints?: NbMediaBreakpoint[],
    layoutDirection?: NbLayoutDirection
): EnvironmentProviders {
    return makeEnvironmentProviders([
    // The theme services provide themselves; these set the values that differ from the token defaults.
        { provide: NB_THEME_OPTIONS, useValue: nbThemeOptions || {} },
        { provide: NB_JS_THEMES, useValue: nbJSThemes || [] },
        { provide: NB_MEDIA_BREAKPOINTS, useValue: nbMediaBreakpoints || DEFAULT_MEDIA_BREAKPOINTS },
        { provide: NB_LAYOUT_DIRECTION, useValue: layoutDirection || NbLayoutDirection.LTR },
        DatePipe,
        provideEnvironmentInitializer(showPressedOnTouch)
    ])
}
