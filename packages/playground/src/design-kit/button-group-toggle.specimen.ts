import { Component } from '@angular/core'
import { NbButtonGroupComponent, NbButtonToggleDirective } from '@liquid-js/lyr-core'

import { combinations, kit, SIZES, STATUSES } from './specimen'

const POSITIONS = ['first', 'middle', 'last'] as const
const LABELS = ['One', 'Two', 'Three']

/**
 * A button group's toggle, first, between two others and last, pressed and not, as a toggle a design sets side by side
 * with others looks: the group squares the corners between them. Every size and shape in the group's starter look, and
 * every look at medium; and in a full-width group, where they share its width, every size and shape in the starter's
 * look.
 */
@Component({
    template: `
        <div class="specimens">
            @for (group of groups; track $index) {
            <nb-button-group [size]="group.size"
                [shape]="group.shape"
                [appearance]="group.appearance"
                [status]="group.status"
                [disabled]="group.disabled"
                [fullWidth]="group.fullWidth"
                [style.width]="group.fullWidth ? '20rem' : null">
                @for (toggle of group.toggles; track toggle.label) {
                <button nbButtonToggle
                    [attr.data-kit]="toggle.kit"
                    [pressed]="toggle.pressed">{{ toggle.label }}</button>
                }
            </nb-button-group>
            }
        </div>
    `,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupToggleSpecimenComponent {
    // Each group presses another toggle, so each position is drawn pressed in one and not in the others.
    readonly groups = [
        ...combinations({
            size: SIZES,
            shape: ['rectangle', 'semi-round', 'round'] as const,
            fullWidth: [false, true],
            appearance: ['filled'] as const,
            status: ['primary'] as const,
            disabled: [false],
            pressed: [0, 1, 2]
        }),
        ...combinations({
            size: ['medium'] as const,
            shape: ['rectangle'] as const,
            fullWidth: [false],
            appearance: ['filled', 'outline', 'ghost'] as const,
            status: STATUSES,
            disabled: [false, true],
            pressed: [0, 1, 2]
        }).filter((group) => group.appearance !== 'filled' || group.status !== 'primary' || group.disabled)
    ].map(({ pressed, ...group }) => ({
        ...group,
        toggles: POSITIONS.map((position, index) => ({
            label: LABELS[index],
            pressed: pressed === index,
            kit: kit('button-group-toggle', { ...group, position, pressed: pressed === index })
        }))
    }))
}
