import { Component, inject, output } from '@angular/core'

import { injectNbCalendarTexts } from '../../calendar-texts'
import { NbLayoutDirectionService } from '../../../../services/direction.service'
import { NbButtonComponent } from '../../../button/button.component'
import { NbIconComponent } from '../../../icon/icon.component'

/**
 * A calendar's previous and next buttons, which follow the page's direction.
 */
@Component({
    selector: 'nb-calendar-pageable-navigation',
    styleUrls: ['./calendar-pageable-navigation.component.scss'],
    templateUrl: './calendar-pageable-navigation.component.html',
    imports: [NbButtonComponent, NbIconComponent]
})
export class NbCalendarPageableNavigationComponent {
    protected readonly texts = injectNbCalendarTexts()

    private readonly directionService = inject(NbLayoutDirectionService)

    readonly next = output<void>()
    readonly prev = output<void>()

    get isLtr(): boolean {
        return this.directionService.isLtr()
    }
}
