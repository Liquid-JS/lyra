import { chain, noop } from '@angular-devkit/schematics'

import { Schema } from './schema.js'
import { registerViewportFit } from './cover-viewport/index.js'
import { raiseStyleBudget } from './raise-budget/index.js'
import { registerProviders } from './register-providers/index.js'
import { registerCustomizableTheme, registerPrebuiltTheme } from './register-theme/index.js'
import { wrapRootComponentInLayout } from './wrap-in-layout/index.js'

/**
 * Sets the project up: registers the providers, adds the theme (customisable SCSS or prebuilt CSS), raises
 * the initial bundle's budget for the theme's CSS, lets the page reach under a phone's notch (`viewport-fit=cover`), and
 * wraps the root component in `nb-layout` when asked.
 */
export function setup(options: Schema) {
    return chain([
        registerProviders(options),
        options.customization ? registerCustomizableTheme(options) : registerPrebuiltTheme(options),
        raiseStyleBudget(options),
        registerViewportFit(options),
        options.layout ? wrapRootComponentInLayout(options) : noop()
    ])
}
