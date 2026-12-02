import { Component, inject } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { NbStepComponent, NbStepperComponent } from '@liquid-js/lyr-core'

import { combinations, kit } from './specimen'

/**
 * Four steps, the first completed and the second current, across and down; with `device=phone`, across in a phone's
 * window, where a horizontal stepper shows the current step's label alone.
 */
@Component({
    template: `
        <div class="specimens">
            @for (stepper of steppers; track $index) {
            <nb-stepper [attr.data-kit]="kit('stepper', stepper)"
                [orientation]="stepper.orientation"
                [selectedIndex]="1"
                [linear]="false"
                [style.width]="device === 'phone' ? '21.375rem' : '36rem'">
                <nb-step label="Account"
                    [completed]="true">Account details</nb-step>
                <nb-step label="Profile">Profile details</nb-step>
                <nb-step label="Payment">Payment details</nb-step>
                <nb-step label="Confirm">Confirm details</nb-step>
            </nb-stepper>
            }
        </div>
    `,
    imports: [NbStepperComponent, NbStepComponent]
})
export class StepperSpecimenComponent {
    readonly kit = kit
    readonly device = inject(ActivatedRoute).snapshot.queryParamMap.get('device') ?? 'laptop'
    readonly steppers =
        this.device === 'phone'
            ? [{ orientation: 'horizontal' as const, device: 'phone' }]
            : combinations({ orientation: ['horizontal', 'vertical'] as const, device: ['laptop'] })
}
