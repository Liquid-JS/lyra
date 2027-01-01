import { Component } from '@angular/core'
import { NbButtonComponent, NbKeysDirective, NbPopoverDirective, NbTooltipDirective } from '@liquid-js/lyr-core'

import { combinations, kit, STATUSES } from './specimen'

/**
 * Tooltips in each status and a popover, open, as the capture opens them, without what opens them. Each tooltip ends with
 * its host's shortcut, which the kit draws hidden for a design to show.
 */
@Component({
    template: `
        <div class="specimens"
            style="gap: 6rem; padding: 4rem">
            @for (tooltip of tooltips; track $index) {
            <div [attr.data-kit]="kit('tooltip', tooltip)"
                data-kit-open="button"
                data-kit-overlay-only>
                <button nbButton
                    size="small"
                    nbTooltip="A short hint"
                    nbTooltipKeys="Mod+B"
                    [nbTooltipStatus]="tooltip.status">Hover</button>
            </div>
            }
            <div [attr.data-kit]="kit('popover', {})"
                data-kit-open="button"
                data-kit-overlay-only>
                <button nbButton
                    size="small"
                    nbPopover="More about this, in a few words.">Open</button>
            </div>
        </div>
    `,
    imports: [NbButtonComponent, NbTooltipDirective, NbKeysDirective, NbPopoverDirective]
})
export class TooltipSpecimenComponent {
    readonly kit = kit
    readonly tooltips = combinations({ status: ['', ...STATUSES] as const })
}
