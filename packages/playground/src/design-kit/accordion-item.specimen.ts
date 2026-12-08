import { Component } from '@angular/core'
import { NbAccordionComponent, NbAccordionItemBodyComponent, NbAccordionItemHeaderComponent, NbAccordionItemComponent } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/**
 * An accordion's item open, closed and disabled, each between two closed ones, as an item a design stacks with others
 * looks: the accordion gives the first and last their corners.
 */
@Component({
    template: `
        <div class="specimens">
            @for (state of states; track state) {
            <nb-accordion multi
                style="width: 24rem">
                <nb-accordion-item>
                    <nb-accordion-item-header>Shipping</nb-accordion-item-header>
                    <nb-accordion-item-body>Orders ship within two working days.</nb-accordion-item-body>
                </nb-accordion-item>
                <nb-accordion-item [attr.data-kit]="kit('accordion-item', { state })"
                    [expanded]="state === 'open'"
                    [disabled]="state === 'disabled'">
                    <nb-accordion-item-header>Returns</nb-accordion-item-header>
                    <nb-accordion-item-body>Returns are free within 30 days.</nb-accordion-item-body>
                </nb-accordion-item>
                <nb-accordion-item>
                    <nb-accordion-item-header>Warranty</nb-accordion-item-header>
                    <nb-accordion-item-body>Two years on every product.</nb-accordion-item-body>
                </nb-accordion-item>
            </nb-accordion>
            }
        </div>
    `,
    imports: [NbAccordionComponent, NbAccordionItemComponent, NbAccordionItemHeaderComponent, NbAccordionItemBodyComponent]
})
export class AccordionItemSpecimenComponent {
    readonly kit = kit
    readonly states = ['open', 'closed', 'disabled'] as const
}
