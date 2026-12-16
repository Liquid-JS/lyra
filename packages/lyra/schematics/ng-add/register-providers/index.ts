import { chain, Rule } from '@angular-devkit/schematics'
import { addRootProvider } from '@schematics/angular/utility'

import { Schema } from '../schema.js'
import { getProject, hasRootProvider } from '../../util/index.js'

/**
 * Adds the Lyra providers, and the router `NbLayoutComponent` needs if the app has none, to the app's root providers:
 * a standalone app's config or `bootstrapApplication` call, or the providers of an app's root NgModule.
 */
export function registerProviders(options: Schema): Rule {
    if (!options.theme) {
        options.theme = 'default'
    }

    return async (tree) => {
        const project = await getProject(tree, options.project)
        const rules = new Array<Rule>()

        if (!hasRootProvider(tree, project, ['provideNbTheme'])) {
            rules.push(addRootProvider(options.project, ({ code, external }) =>
                code`${external('provideNbTheme', '@liquid-js/lyr-core')}({ name: '${options.theme}' })`))
        }
        if (!hasRootProvider(tree, project, ['provideNbIcons', 'provideNbIconSet'])) {
            rules.push(addRootProvider(options.project, ({ code, external }) =>
                code`${external('provideNbIcons', '@liquid-js/lyr-icons/all')}()`))
        }
        if (!hasRootProvider(tree, project, ['provideRouter', 'RouterModule', 'AppRoutingModule'])) {
            rules.push(addRootProvider(options.project, ({ code, external }) =>
                code`${external('provideRouter', '@angular/router')}([])`))
        }

        return chain(rules)
    }
}
