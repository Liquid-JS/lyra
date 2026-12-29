import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbContextMenuComponent, type NbMenuItem } from '@liquid-js/lyr-core'

import { combinations, kit } from './specimen'

const ROUTE = '/design-kit/context-menu-item'
// The last item has no divider below it.
const ITEMS = combinations({ content: ['text', 'icon'] as const, status: ['basic', 'danger'] as const, state: ['default', 'hover', 'selected'] as const, place: ['middle', 'last'] as const })

/**
 * A context menu's items, as its menu shows them, with a title alone or an icon, plain or danger, at rest, hovered or
 * selected (the page's link), and the last, without a divider below it: the item each menu shows them on is tagged once it's shown.
 */
@Component({
    template: `
        <div class="specimens">
            @for (menu of menus; track $index) {
            <nb-context-menu [attr.data-item]="json(menu.inputs)"
                [context]="{ items: menu.items }" />
            }
        </div>
    `,
    imports: [NbContextMenuComponent]
})
export class ContextMenuItemSpecimenComponent {
    readonly menus = ITEMS.map((inputs) => ({ inputs, items: itemsOf(inputs) }))

    readonly json = JSON.stringify

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => {
            for (const menu of Array.from(host.querySelectorAll<HTMLElement>('[data-item]'))) {
                const inputs = JSON.parse(menu.dataset['item'] ?? '{}') as Record<string, string>
                const items = menu.querySelectorAll<HTMLElement>('li.menu-item')
                const item = inputs['place'] === 'last' ? items[items.length - 1] : items[0]
                item.setAttribute('data-kit', kit('context-menu-item', inputs))
                if (inputs['state'] === 'hover') {
                    item.setAttribute('data-kit-state', 'hover')
                    item.setAttribute('data-kit-target', ':scope > a')
                }
            }
        })
    }
}

/** A menu whose first item, or last, shows the inputs: the page's link selects it, its status colours it. */
function itemsOf({ content, status, state, place }: (typeof ITEMS)[number]): NbMenuItem[] {
    const titles = [
        { title: 'Edit', icon: 'edit-outline' },
        { title: 'Duplicate', icon: 'copy-outline' },
        { title: 'Delete', icon: 'trash-2-outline' }
    ]
    const shown = place === 'last' ? titles.length - 1 : 0
    return titles.map(({ title, icon }, index) => ({
        title,
        icon: content === 'icon' ? icon : undefined,
        status: index === shown && status === 'danger' ? status : undefined,
        link: index === shown && state === 'selected' ? ROUTE : `${ROUTE}/${title.toLowerCase()}`
    }))
}
