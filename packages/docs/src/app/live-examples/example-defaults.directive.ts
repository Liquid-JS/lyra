import { Directive, inject, input } from '@angular/core'
import { NB_COMPONENT_DEFAULTS, NbComponentDefaults } from '@liquid-js/lyr-core'

/**
 * Gives the components of the example inside it a theme's component defaults, e.g. a custom theme's round buttons,
 * which they follow as the theme changes; not the components around it, such as the example block's own.
 *
 * ```html
 * <div [ngdExampleDefaults]="defaults()">…</div>
 * ```
 */
@Directive({
    selector: '[ngdExampleDefaults]',
    providers: [{ provide: NB_COMPONENT_DEFAULTS, useFactory: () => inject(NgdExampleDefaultsDirective).defaults }]
})
export class NgdExampleDefaultsDirective {
    readonly defaults = input<NbComponentDefaults>({}, { alias: 'ngdExampleDefaults' })
}
