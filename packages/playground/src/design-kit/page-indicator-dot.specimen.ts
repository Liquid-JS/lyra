import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbPageIndicatorComponent } from '@liquid-js/lyr-core'

import { kit, STATUSES } from './specimen'

/** A page indicator's dot, current and not, in each status, tagged once the indicator draws its dots. */
@Component({
    template: `
        <div class="specimens">
            @for (status of statuses; track status) {
            <nb-page-indicator [attr.data-status]="status"
                [status]="status"
                [count]="3"
                [page]="1" />
            }
        </div>
    `,
    imports: [NbPageIndicatorComponent]
})
export class PageIndicatorDotSpecimenComponent {
    readonly statuses = STATUSES

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => {
            for (const indicator of Array.from(host.querySelectorAll<HTMLElement>('nb-page-indicator'))) {
                const status = indicator.dataset['status']
                const [dot, current] = Array.from(indicator.querySelectorAll<HTMLElement>('.page-dot'))
                dot?.setAttribute('data-kit', kit('page-indicator-dot', { status, state: 'default' }))
                current?.setAttribute('data-kit', kit('page-indicator-dot', { status, state: 'current' }))
            }
        })
    }
}
