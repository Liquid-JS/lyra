import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbBreadcrumbComponent, NbBreadcrumbsComponent } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/**
 * A breadcrumb, first in its trail or after a separator, holding a link or the current page: a trail of two links and
 * the current page, and a trail of the current page alone. Each kind of crumb is tagged once, after the trails draw
 * their separators.
 */
@Component({
    template: `
        <div class="specimens">
            <nb-breadcrumbs>
                <nb-breadcrumb><a href="#">Home</a></nb-breadcrumb>
                <nb-breadcrumb><a href="#">Projects</a></nb-breadcrumb>
                <nb-breadcrumb>Design kit</nb-breadcrumb>
            </nb-breadcrumbs>
            <nb-breadcrumbs>
                <nb-breadcrumb>Projects</nb-breadcrumb>
            </nb-breadcrumbs>
        </div>
    `,
    imports: [NbBreadcrumbsComponent, NbBreadcrumbComponent]
})
export class BreadcrumbSpecimenComponent {
    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => {
            const tagged = new Set<string>()
            for (const crumb of Array.from(host.querySelectorAll<HTMLElement>('nb-breadcrumb'))) {
                const inputs = {
                    place: crumb.querySelector(':scope > .separator') ? 'next' : 'first',
                    content: crumb.querySelector(':scope > a') ? 'link' : 'current'
                }
                // One crumb of each kind.
                const key = JSON.stringify(inputs)
                if (!tagged.has(key)) {
                    tagged.add(key)
                    crumb.setAttribute('data-kit', kit('breadcrumb', inputs))
                }
            }
        })
    }
}
