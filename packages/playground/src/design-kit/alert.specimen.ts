import { Component } from '@angular/core'
import { NbAlertComponent, NbComponentSize } from '@liquid-js/lyr-core'

import { combinations, kit, SIZES, STATUSES } from './specimen'

@Component({
    template: `
        <div class="specimens">
            @for (alert of alerts; track $index) {
            <nb-alert [attr.data-kit]="kit('alert', alert)"
                [size]="alert.size"
                [status]="alert.status"
                [appearance]="alert.appearance"
                [closable]="alert.closable"
                style="width: 20rem">Message</nb-alert>
            }
        </div>
    `,
    imports: [NbAlertComponent]
})
export class AlertSpecimenComponent {
    readonly kit = kit
    readonly alerts = [
        ...combinations({
            size: SIZES as ReadonlyArray<NbComponentSize | ''>,
            closable: [false, true],
            appearance: ['filled', 'outline', 'accent'] as const,
            status: STATUSES
        }),
        // Without a size, as tall as its text, which wraps at its width: code's default, so the starters' too.
        ...combinations({ size: [''] as const, closable: [false, true], appearance: ['filled', 'outline', 'accent'] as const, status: STATUSES })
    ]
}
