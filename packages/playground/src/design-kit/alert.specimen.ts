import { Component } from '@angular/core'
import { NbAlertActionsComponent, NbAlertComponent, NbAlertTitleComponent, NbButtonComponent, NbComponentSize, type NbComponentStatus } from '@liquid-js/lyr-core'

import { combinations, kit, SIZES, STATUSES } from './specimen'

/**
 * Alerts with their icon, title and actions, which the kit draws hidden for a design to show: a ghost action in the
 * alert's colour, or the light one on a filled alert's colour.
 */
@Component({
    template: `
        <div class="specimens">
            @for (alert of alerts; track $index) {
            <nb-alert [attr.data-kit]="kit('alert', alert)"
                [size]="alert.size"
                [status]="alert.status"
                [appearance]="alert.appearance"
                [closable]="alert.closable"
                icon="info-outline"
                style="width: 20rem">
                <nb-alert-title>Title</nb-alert-title>
                Message
                <nb-alert-actions>
                    <button nbButton
                        ghost
                        size="small"
                        [status]="actionStatus(alert)">Action</button>
                </nb-alert-actions>
            </nb-alert>
            }
        </div>
    `,
    imports: [NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent, NbButtonComponent]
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

    /** The action's status: light on a filled alert's colour, else the alert's own, and basic on a control one. */
    actionStatus({ appearance, status }: { appearance: string, status: NbComponentStatus }): NbComponentStatus {
        if (status === 'control') {
            return 'basic'
        }
        return appearance === 'filled' && status !== 'basic' ? 'control' : status
    }
}
