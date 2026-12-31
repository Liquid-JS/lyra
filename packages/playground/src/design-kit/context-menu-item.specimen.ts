import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbContextMenuComponent, NbMenuItem } from '@liquid-js/lyr-core'

import { combinations, kit } from './specimen'

const ROUTE = '/design-kit/context-menu-item'
// The last item has no divider below it.
const ITEMS = combinations({ content: ['text', 'icon'] as const, status: ['basic', 'danger'] as const, state: ['default', 'hover', 'selected'] as const, place: ['middle', 'last'] as const })

/**
 * A context menu's items, as its menu shows them, with a title alone or an icon, plain or danger, at rest, hovered or
 * selected (the page's link), and the last, without a divider below it: the item each menu shows them on is tagged once
 * it's shown. Each has a shortcut, which the kit draws hidden for a design to show; and a divider between two groups.
 */
@Component({
    template: `
        <div class="specimens">
            @for (menu of menus; track $index) {
            <nb-context-menu [attr.data-item]="json(menu.inputs)"
                [context]="{ items: menu.items }" />
            }
            <nb-context-menu data-divider
                [context]="{ items: divided }" />
        </div>
    `,
    imports: [NbContextMenuComponent]
})
export class ContextMenuItemSpecimenComponent {
    readonly menus = ITEMS.map((inputs) => ({ inputs, items: itemsOf(inputs) }))

    readonly divided: NbMenuItem[] = [{ title: 'Edit', shortcut: 'Ctrl+E' }, NbMenuItem.divider(), { title: 'Delete', shortcut: 'Del' }]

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
            // The divider's room above and below, its margin in code, inside its box, where the kit draws it.
            const divider = host.querySelector<HTMLElement>('[data-divider] li.menu-divider')
            if (divider) {
                divider.style.margin = '0'
                divider.style.padding = 'var(--menu-divider-margin)'
                divider.setAttribute('data-kit', kit('context-menu-item', { content: 'divider', status: 'basic', state: '', place: 'middle' }))
            }
        })
    }
}

/** A menu whose first item, or last, shows the inputs: the page's link selects it, its status colours it. */
function itemsOf({ content, status, state, place }: (typeof ITEMS)[number]): NbMenuItem[] {
    const titles = [
        { title: 'Edit', icon: 'edit-outline', shortcut: 'Ctrl+E' },
        { title: 'Duplicate', icon: 'copy-outline', shortcut: 'Ctrl+D' },
        { title: 'Delete', icon: 'trash-2-outline', shortcut: 'Del' }
    ]
    const shown = place === 'last' ? titles.length - 1 : 0
    return titles.map(({ title, icon, shortcut }, index) => ({
        title,
        // On the item shown alone, so the menu keeps its least width, as without one.
        shortcut: index === shown ? shortcut : undefined,
        icon: content === 'icon' ? icon : undefined,
        status: index === shown && status === 'danger' ? status : undefined,
        link: index === shown && state === 'selected' ? ROUTE : `${ROUTE}/${title.toLowerCase()}`
    }))
}
