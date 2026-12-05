import { Component, inject } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { NbStepComponent, NbStepperComponent } from '@liquid-js/lyr-core'

import { combinations, kit } from './specimen'

/**
 * Four steps, each in turn the current one with those before it completed, across and down; with `device=phone`, across
 * in a phone's window, where a horizontal stepper shows the current step's label alone.
 */
@Component({
    template: `
        <div class="specimens">
            @for (stepper of steppers; track $index) {
            <nb-stepper [attr.data-kit]="kit('stepper', stepper)"
                [orientation]="stepper.orientation"
                [selectedIndex]="stepper.current - 1"
                [linear]="false"
                [style.width]="device === 'phone' ? '21.375rem' : '36rem'">
                <nb-step label="Account"
                    [completed]="stepper.current > 1">Account details</nb-step>
                <nb-step label="Profile"
                    [completed]="stepper.current > 2">Profile details</nb-step>
                <nb-step label="Payment"
                    [completed]="stepper.current > 3">Payment details</nb-step>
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
            ? combinations({ orientation: ['horizontal'] as const, device: ['phone'], current: [1, 2, 3, 4] })
            : combinations({ orientation: ['horizontal', 'vertical'] as const, device: ['laptop'], current: [1, 2, 3, 4] })
}
