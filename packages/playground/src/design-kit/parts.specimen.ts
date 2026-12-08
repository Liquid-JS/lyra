import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbCardMediaDirective,
    NbDataTableModule,
    NbListComponent,
    NbListItemActionsComponent,
    NbListItemComponent,
    NbListItemDescriptionComponent,
    NbListItemTitleComponent,
    NbMenuComponent,
    NbTabComponent,
    NbTabsetComponent,
    NbTagComponent,
    NbUserComponent,
    nbTableDataSource,
    type NbMenuItem,
    type NbTablePage
} from '@liquid-js/lyr-core'
import { NEVER, Observable, of } from 'rxjs'

import { TableShowcaseComponent } from '../playground/with-layout/table/table-showcase.component'
import { combinations, kit, STATUSES } from './specimen'

const MENU_STATES = ['default', 'hover', 'selected'] as const

/** A menu's items of every kind, by title: the kind each is as a part. */
const MENU_KINDS: Record<string, string> = {
    Dashboard: 'icon',
    Reports: 'collapsed',
    Projects: 'expanded',
    Website: 'child',
    Messages: 'badge',
    Settings: 'group'
}

/**
 * The parts larger components are made of, for designs to compose their own: menu items of every kind, tabs, a table's
 * header cells in each sort and its cells, list items on their own, in a card and in its body, with something before the title or not,
 * and a card's media, header in every status, body and footer. Each
 * part is tagged where its component renders it, after the components render.
 */
@Component({
    template: `
        <div class="specimens">
            @for (state of menuStates; track state) {
            <nb-menu class="kit-menu"
                [attr.data-state]="state"
                style="width: 16rem"
                [items]="menuItems(state)" />
            }
            @for (tab of tabs; track $index) {
            <nb-tabset class="kit-tabset"
                [attr.data-tab]="json(tab)"
                style="width: 24rem">
                <nb-tab tabTitle="Overview"
                    [active]="tab.state !== 'active'">Overview content</nb-tab>
                <nb-tab tabTitle="Activity"
                    [active]="tab.state === 'active'"
                    [disabled]="tab.state === 'disabled'"
                    [badgeText]="tab.content === 'badge' ? '3' : ''"
                    badgeStatus="danger"
                    [tabIcon]="tab.content === 'icon' ? 'activity-outline' : ''">Activity content</nb-tab>
            </nb-tabset>
            }
            <!-- A cell of text, in a table of text alone: as tall as its text and padding. -->
            <nb-card style="width: 20rem">
                <table nbTable [dataSource]="plainRows">
                    <ng-container nbColumnDef="name">
                        <th nbHeaderCell *nbHeaderCellDef>Name</th>
                        <td nbCell *nbCellDef="let row; of: plainRows" [attr.data-kit]="row.first ? kit('table-cell', { content: 'text' }) : null">{{ row.name }}</td>
                    </ng-container>
                    <tr nbHeaderRow *nbHeaderRowDef="['name']"></tr>
                    <tr nbRow *nbRowDef="let row; of: plainRows; columns: ['name']"></tr>
                </table>
            </nb-card>
            @for (sort of sorts; track sort) {
            <div class="kit-table"
                [attr.data-sort]="sort"
                style="width: 48rem">
                <nb-table-showcase />
            </div>
            }
            <nb-list style="width: 20rem">
                <!-- A title over its description, as the list's docs write an item. -->
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'none', end: 'none', content: 'title' })">
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                </nb-list-item>
                <!-- With what's at its end, e.g. a status: a tag, which a design swaps for another component. -->
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'none', end: 'actions', content: 'title' })">
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                    <nb-list-item-actions>
                        <nb-tag text="Tag"
                            size="small"
                            status="primary" />
                    </nb-list-item-actions>
                </nb-list-item>
            </nb-list>
            <!-- In a card's body, its items and dividers line up with the body's text. -->
            <nb-card style="width: 20rem">
                <nb-card-body>
                    <nb-list>
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: 'none', end: 'none', content: 'title' })">
                            <nb-list-item-title>
                                Jane Doe
                                <nb-list-item-description>Designer</nb-list-item-description>
                            </nb-list-item-title>
                        </nb-list-item>
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: 'none', end: 'actions', content: 'title' })">
                            <nb-list-item-title>
                                Jane Doe
                                <nb-list-item-description>Designer</nb-list-item-description>
                            </nb-list-item-title>
                            <nb-list-item-actions>
                                <nb-tag text="Tag"
                                    size="small"
                                    status="primary" />
                            </nb-list-item-actions>
                        </nb-list-item>
                    </nb-list>
                </nb-card-body>
            </nb-card>
            <!-- With what comes before the title, e.g. a picture, which a design swaps for another symbol, in each place. -->
            <nb-list style="width: 20rem">
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'start', end: 'none', content: 'title' })">
                    <nb-user name="Jane Doe"
                        onlyPicture />
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                </nb-list-item>
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'start', end: 'actions', content: 'title' })">
                    <nb-user name="Jane Doe"
                        onlyPicture />
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                    <nb-list-item-actions>
                        <nb-tag text="Tag"
                            size="small"
                            status="primary" />
                    </nb-list-item-actions>
                </nb-list-item>
            </nb-list>
            <nb-card style="width: 20rem">
                <nb-list>
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: 'start', end: 'none', content: 'title' })">
                        <nb-user name="Jane Doe"
                            onlyPicture />
                        <nb-list-item-title>
                            Jane Doe
                            <nb-list-item-description>Designer</nb-list-item-description>
                        </nb-list-item-title>
                    </nb-list-item>
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: 'start', end: 'actions', content: 'title' })">
                        <nb-user name="Jane Doe"
                            onlyPicture />
                        <nb-list-item-title>
                            Jane Doe
                            <nb-list-item-description>Designer</nb-list-item-description>
                        </nb-list-item-title>
                        <nb-list-item-actions>
                            <nb-tag text="Tag"
                                size="small"
                                status="primary" />
                        </nb-list-item-actions>
                    </nb-list-item>
                </nb-list>
            </nb-card>
            <nb-card style="width: 20rem">
                <nb-card-body>
                    <nb-list>
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: 'start', end: 'none', content: 'title' })">
                            <nb-user name="Jane Doe"
                                onlyPicture />
                            <nb-list-item-title>
                                Jane Doe
                                <nb-list-item-description>Designer</nb-list-item-description>
                            </nb-list-item-title>
                        </nb-list-item>
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: 'start', end: 'actions', content: 'title' })">
                            <nb-user name="Jane Doe"
                                onlyPicture />
                            <nb-list-item-title>
                                Jane Doe
                                <nb-list-item-description>Designer</nb-list-item-description>
                            </nb-list-item-title>
                            <nb-list-item-actions>
                                <nb-tag text="Tag"
                                    size="small"
                                    status="primary" />
                            </nb-list-item-actions>
                        </nb-list-item>
                    </nb-list>
                </nb-card-body>
            </nb-card>
            <!-- In a card, its items line up with the card's header. -->
            <nb-card style="width: 20rem">
                <nb-list>
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: 'none', end: 'none', content: 'title' })">
                        <nb-list-item-title>
                            Jane Doe
                            <nb-list-item-description>Designer</nb-list-item-description>
                        </nb-list-item-title>
                    </nb-list-item>
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: 'none', end: 'actions', content: 'title' })">
                        <nb-list-item-title>
                            Jane Doe
                            <nb-list-item-description>Designer</nb-list-item-description>
                        </nb-list-item-title>
                        <nb-list-item-actions>
                            <nb-tag text="Tag"
                                size="small"
                                status="primary" />
                        </nb-list-item-actions>
                    </nb-list-item>
                </nb-list>
            </nb-card>
            <!-- The item a list shows while more items load, in each place; tagged once rendered. -->
            <nb-list class="kit-loading"
                data-place="list"
                [loading]="true"
                style="width: 20rem" />
            <nb-card style="width: 20rem">
                <nb-list class="kit-loading"
                    data-place="card"
                    [loading]="true" />
            </nb-card>
            <nb-card style="width: 20rem">
                <nb-card-body>
                    <nb-list class="kit-loading"
                        data-place="body"
                        [loading]="true" />
                </nb-card-body>
            </nb-card>
            <!-- The row an infinite table shows after its rows while more load: one cell across the columns. -->
            <nb-card style="width: 20rem">
                <table nbTable
                    class="kit-table-loading"
                    [dataSource]="loadingRows">
                    <ng-container nbColumnDef="name">
                        <th nbHeaderCell *nbHeaderCellDef>Name</th>
                        <td nbCell *nbCellDef="let row; of: loadingRows">{{ row.name }}</td>
                    </ng-container>
                    <tr nbHeaderRow *nbHeaderRowDef="['name']"></tr>
                    <tr nbRow *nbRowDef="let row; of: loadingRows; columns: ['name']"></tr>
                </table>
            </nb-card>
            <nb-card style="width: 20rem">
                <img nbCardMedia
                    [attr.data-kit]="kit('card-media', {})"
                    src="assets/design-kit/card-media.png"
                    alt=""
                    style="aspect-ratio: 16 / 9" />
                <nb-card-body>Body</nb-card-body>
            </nb-card>
            @for (status of cardStatuses; track status; let first = $first) {
            <nb-card [status]="status"
                style="width: 20rem">
                <nb-card-header [attr.data-kit]="kit('card-header', { status: status || 'none' })">Header</nb-card-header>
                <nb-card-body [attr.data-kit]="first ? kit('card-body', {}) : null">Body</nb-card-body>
                <nb-card-footer [attr.data-kit]="first ? kit('card-footer', {}) : null">Footer</nb-card-footer>
            </nb-card>
            }
        </div>
    `,
    imports: [
        NbMenuComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemActionsComponent,
        NbListItemTitleComponent,
        NbListItemDescriptionComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbCardMediaDirective,
        NbTagComponent,
        NbUserComponent,
        NbDataTableModule,
        TableShowcaseComponent
    ]
})
export class PartsSpecimenComponent {
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)

    readonly kit = kit
    readonly json = JSON.stringify
    readonly menuStates = MENU_STATES
    readonly tabs = combinations({ content: ['text', 'icon', 'badge'] as const, state: ['default', 'hover', 'active', 'disabled'] as const })
    readonly sorts = ['none', 'asc', 'desc'] as const
    readonly cardStatuses = ['', ...STATUSES]
    readonly plainRows = nbTableDataSource({ data: [{ name: 'Jane Doe', first: true }, { name: 'John Smith', first: false }] })
    // Its first page at once, and the next never, so it shows its loading row once asked for more.
    readonly loadingRows = nbTableDataSource({
        load: ({ page }): Observable<NbTablePage<{ name: string }>> =>
            (page === 0 ? of({ rows: [{ name: 'Jane Doe' }, { name: 'John Smith' }], total: 10 }) : NEVER),
        pageSize: 2,
        infinite: true
    })

    constructor() {
        afterNextRender(() => {
            // A table's header sorted ascending, then descending, by its first column's button.
            for (const table of Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('.kit-table'))) {
                const clicks = { none: 0, asc: 1, desc: 2 }[table.dataset['sort'] as 'none' | 'asc' | 'desc']
                for (let click = 0; click < clicks; click++) {
                    table.querySelector<HTMLElement>('th button')?.click()
                }
            }
            this.loadingRows.loadMore()
            // Tagged once the clicks have rendered.
            setTimeout(() => this.tag(), 100)
        })
    }

    /** The items of a menu in a state: every kind, selected in the selected state; the group only at rest. */
    menuItems(state: (typeof MENU_STATES)[number]): NbMenuItem[] {
        const selected = state === 'selected'
        return [
            { title: 'Dashboard', icon: 'home-outline', selected },
            { title: 'Reports', icon: 'file-text-outline', expanded: false, children: [{ title: 'Monthly' }], selected },
            { title: 'Projects', icon: 'folder-outline', expanded: true, children: [{ title: 'Website', selected }] },
            { title: 'Messages', icon: 'email-outline', badge: { text: '3', status: 'danger' }, selected },
            ...(state === 'default' ? [{ title: 'Settings', group: true }] : []),
            // Last, untagged: the last item has no divider below it, which the others have.
            { title: 'Account', icon: 'person-outline' }
        ]
    }

    private tag() {
        const root = this.host.nativeElement
        for (const menu of Array.from(root.querySelectorAll<HTMLElement>('nb-menu.kit-menu'))) {
            const state = menu.dataset['state'] ?? 'default'
            for (const item of Array.from(menu.querySelectorAll<HTMLElement>('li.menu-item'))) {
                const title = item.querySelector(':scope > a .menu-title, :scope > span')?.textContent?.trim() ?? ''
                const kind = MENU_KINDS[title]
                if (!kind || (kind === 'group' && state !== 'default')) {
                    continue
                }
                // An expanded item's row is its link, as its children follow it; the others are the whole item.
                const part = kind === 'expanded' ? item.querySelector<HTMLElement>(':scope > a') : item
                if (!part) {
                    continue
                }
                part.setAttribute('data-kit', kit('menu-item', { kind, state }))
                if (state === 'hover') {
                    part.setAttribute('data-kit-state', 'hover')
                    if (part !== item.querySelector(':scope > a')) {
                        part.setAttribute('data-kit-target', ':scope > a')
                    }
                }
            }
        }
        for (const tabset of Array.from(root.querySelectorAll<HTMLElement>('nb-tabset.kit-tabset'))) {
            const inputs = JSON.parse(tabset.dataset['tab'] ?? '{}') as { content: string, state: string }
            const tab = tabset.querySelectorAll<HTMLElement>('li.tab')[1]
            tab.setAttribute('data-kit', kit('tab', inputs))
            if (inputs.state === 'hover') {
                tab.setAttribute('data-kit-state', 'hover')
            }
        }
        for (const list of Array.from(root.querySelectorAll<HTMLElement>('nb-list.kit-loading'))) {
            const place = list.dataset['place'] ?? 'list'
            list.querySelector('.nb-list-loading')
                ?.setAttribute('data-kit', kit('list-item', { place, start: 'none', end: 'none', content: 'loading' }))
        }
        root.querySelector('.kit-table-loading .nb-table-loading-cell')
            ?.setAttribute('data-kit', kit('table-cell', { content: 'loading' }))
        for (const table of Array.from(root.querySelectorAll<HTMLElement>('.kit-table'))) {
            const sort = table.dataset['sort'] ?? 'none'
            table.querySelector('th')?.setAttribute('data-kit', kit('table-header-cell', { sort }))
            // A cell that holds a tag, e.g. a status: as tall as the tag and the cell's padding.
            if (sort === 'none') {
                table.querySelector('td:has(nb-tag)')?.setAttribute('data-kit', kit('table-cell', { content: 'tag' }))
            }
        }
    }
}
