import { ChangeDetectionStrategy, Component, forwardRef, input } from '@angular/core'

import { NbMenuItem } from '../menu/menu.service'
import { NbMenuComponent } from '../menu/menu.component'
import { NbPositionedContainerComponent, NbRenderableContainer } from '../cdk/overlay/overlay-container'
import { NbOverlayAnimationDirective } from '../cdk/overlay/overlay-animation'
import { NB_MENU_PARENT, NbMenuParent } from '../menu-parent'
import { NB_BASE_MENU_CONFIG, nbContextMenuBaseConfig } from '../menu/menu-config'
import { NB_MENU_KEYS_ELSEWHERE } from '../menu/menu-keys'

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
 * overlay-enter-animation-duration:
 * overlay-enter-animation-timing-function:
 * overlay-leave-animation-duration:
 * overlay-leave-animation-timing-function:
 * overlay-hidden-transform:
 * */
@Component({
    selector: 'nb-context-menu',
    hostDirectives: [NbOverlayAnimationDirective],
    // A menu of actions and choices, which the keyboard moves through as a menu.
    template: '<nb-menu class="context-menu" mode="menu" [items]="context().items" [tag]="context().tag" />',
    // The menu inside reads items that apps change in place.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NbMenuComponent],
    providers: [
        { provide: NB_MENU_PARENT, useExisting: forwardRef(() => NbContextMenuComponent) },
        // The menu takes the base defaults for context menus, e.g. a look's submenus that drill in.
        { provide: NB_BASE_MENU_CONFIG, useFactory: nbContextMenuBaseConfig },
        // The directive runs the items' shortcuts, while the menu is closed too.
        { provide: NB_MENU_KEYS_ELSEWHERE, useValue: true }
    ]
})
export class NbContextMenuComponent extends NbPositionedContainerComponent implements NbRenderableContainer, NbMenuParent {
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
    readonly context = input<{ items: NbMenuItem[], tag?: string, close?: () => void }>({ items: [] })

    /**
     * Nothing to do: change detection renders the menu from `context`.
     */
    renderContent() {}

    /** @docs-private Submenus open and close as the menu says. */
    submenuToggle(): boolean {
        return true
    }

    /** @docs-private Tab leaves the menu, which closes. */
    closeMenu() {
        this.context().close?.()
    }
}
