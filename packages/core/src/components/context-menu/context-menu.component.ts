import { ChangeDetectionStrategy, Component, input } from '@angular/core'

import { NbMenuItem } from '../menu/menu.service'
import { NbMenuComponent } from '../menu/menu.component'
import { NbPositionedContainerComponent, NbRenderableContainer } from '../cdk/overlay/overlay-container'

/**
 * The overlay `NbContextMenuDirective` opens: an `nb-menu` of its items.
 *
 * @styles
 *
 * context-menu-background-color:
 * context-menu-border-color:
 * context-menu-border-style:
 * context-menu-border-width:
 * context-menu-border-radius:
 * context-menu-text-align:
 * context-menu-min-width:
 * context-menu-max-width:
 * context-menu-shadow:
 * */
@Component({
    selector: 'nb-context-menu',
    template: '<nb-menu class="context-menu" [items]="context().items" [tag]="context().tag" />',
    // The menu inside reads items that apps change in place.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NbMenuComponent],
    host: {
        'animate.enter': 'nb-overlay-enter',
        'animate.leave': 'nb-overlay-leave'
    }
})
export class NbContextMenuComponent extends NbPositionedContainerComponent implements NbRenderableContainer {
    /**
     * Unused: the menu shows `context`'s items.
     *
     * @docs-private
     */
    readonly items = input<NbMenuItem[]>([])
    /**
     * Unused: the menu takes `context`'s tag.
     *
     * @docs-private
     */
    readonly tag = input<string>()

    /**
     * The items and the tag of the menu inside, from `NbContextMenuDirective`.
     *
     * @docs-private
     */
    readonly context = input<{ items: NbMenuItem[], tag?: string }>({ items: [] })

    /**
     * Nothing to do: change detection renders the menu from `context`.
     */
    renderContent() {}
}
