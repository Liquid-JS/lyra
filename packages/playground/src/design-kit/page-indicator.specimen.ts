import { Component } from '@angular/core'
import { NbPageIndicatorComponent } from '@liquid-js/lyr-core'

import { combinations, kit, STATUSES } from './specimen'

/** Five pages, on each of them, in each status. */
@Component({
    template: `
        <div class="specimens">
            @for (indicator of indicators; track $index) {
            <nb-page-indicator [attr.data-kit]="kit('page-indicator', indicator)"
                [status]="indicator.status"
                [count]="5"
                [page]="indicator.page" />
            }
        </div>
    `,
    imports: [NbPageIndicatorComponent]
})
export class PageIndicatorSpecimenComponent {
    readonly kit = kit
    readonly indicators = combinations({ page: [0, 1, 2, 3, 4], status: STATUSES })
}
