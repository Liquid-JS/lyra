import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbCardMediaDirective,
    NbIconComponent,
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
    type NbTablePage,
    NbHeaderCellDefDirective,
    NbHeaderRowDefDirective,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbHeaderCellDirective,
    NbCellDirective,
    NbHeaderRowComponent,
    NbRowComponent,
    NbTableComponent,
    NbSortDirective,
    NbSortHeaderComponent
} from '@liquid-js/lyr-core'
import { NEVER, Observable, of } from 'rxjs'

import { combinations, kit, STATUSES } from './specimen'

const MENU_STATES = ['default', 'hover', 'selected'] as const

/** A cell's place in its row, which pads it: the first and the last at the table's edge. */
const CELL_PLACES = ['first', 'middle', 'last'] as const
type CellPlace = (typeof CELL_PLACES)[number]

/** A menu's items of every kind, by title: the kind each is as a part. */
const MENU_KINDS: Record<string, string> = {
    Dashboard: 'icon',
    Reports: 'collapsed',
    Projects: 'expanded',
    Website: 'child',
    Messages: 'badge',
    Settings: 'group',
    // A menu without icons, e.g. a site's docs: an item, and parents closed and open.
    Overview: 'text',
    Guides: 'text-collapsed',
    Library: 'text-expanded',
    // In the danger status, e.g. an item that deletes.
    Delete: 'icon',
    Discard: 'text'
}

/**
 * The parts larger components are made of, for designs to compose their own: menu items of every kind, tabs, a table's
 * header cells in each sort and place in a row and its cells in each place, list items on their own, in a card and in its body, with something before the title or not,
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
            <nb-menu class="kit-menu"
                [attr.data-state]="state"
                style="width: 16rem"
                [items]="textMenuItems(state)" />
            }
            @for (tab of tabs; track $index) {
            <nb-tabset class="kit-tabset"
                [attr.data-tab]="json(tab)"
                style="width: 24rem">
                <nb-tab tabTitle="Overview"
                    [selected]="tab.state !== 'selected'">Overview content</nb-tab>
                <nb-tab tabTitle="Activity"
                    [selected]="tab.state === 'selected'"
                    [disabled]="tab.state === 'disabled'"
                    [badgeText]="tab.content === 'badge' ? '3' : ''"
                    badgeStatus="danger"
                    [tabIcon]="tab.content === 'icon' ? 'activity-outline' : ''">Activity content</nb-tab>
            </nb-tabset>
            }
            <!--
                Cells and header cells in each place in a row, in a card: the first and the last pad their outer side
                as the card's edge, the others by the cells' padding. A row of text and a row of tags, each as tall as
                its content and padding; a header sorted by each column in turn, ascending, then descending.
            -->
            @for (table of cellTables; track $index) {
            <nb-card class="kit-cells"
                [attr.data-sort]="table.sort"
                [attr.data-place]="table.place"
                style="width: 30rem">
                <table nbTable
                    [dataSource]="table.rows"
                    [nbSort]="table.rows">
                    @for (column of cellColumns; track column) {
                    <ng-container [nbColumnDef]="column">
                        <th nbHeaderCell
                            *nbHeaderCellDef
                            nbSortHeader>{{ cellTitles[column] }}</th>
                        <td nbCell
                            *nbCellDef="let row; of: table.rows">
                            @if (row.tag) {
                            <nb-tag size="small"
                                appearance="outline"
                                status="success"
                                [text]="row[column]" />
                            } @else {
                            {{ row[column] }}
                            }
                        </td>
                    </ng-container>
                    }
                    <tr nbHeaderRow *nbHeaderRowDef="cellColumns"></tr>
                    <tr nbRow *nbRowDef="let row; of: table.rows; columns: cellColumns"></tr>
                </table>
            </nb-card>
            }
            <nb-list style="width: 20rem">
                <!-- A title over its description, as the list's docs write an item. -->
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'none', end: 'none', content: 'title' })">
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                </nb-list-item>
                <!--
                    With what's at its end, e.g. a status: a tag, which a design swaps for another component; or an icon,
                    e.g. a chevron on a link's row, whose glyph a design swaps.
                -->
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
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'none', end: 'icon', content: 'title' })">
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                    <nb-list-item-actions>
                        <nb-icon icon="chevron-right-outline" />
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
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: 'none', end: 'icon', content: 'title' })">
                            <nb-list-item-title>
                                Jane Doe
                                <nb-list-item-description>Designer</nb-list-item-description>
                            </nb-list-item-title>
                            <nb-list-item-actions>
                                <nb-icon icon="chevron-right-outline" />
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
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: 'start', end: 'icon', content: 'title' })">
                    <nb-user name="Jane Doe"
                        onlyPicture />
                    <nb-list-item-title>
                        Jane Doe
                        <nb-list-item-description>Designer</nb-list-item-description>
                    </nb-list-item-title>
                    <nb-list-item-actions>
                        <nb-icon icon="chevron-right-outline" />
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
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: 'start', end: 'icon', content: 'title' })">
                        <nb-user name="Jane Doe"
                            onlyPicture />
                        <nb-list-item-title>
                            Jane Doe
                            <nb-list-item-description>Designer</nb-list-item-description>
                        </nb-list-item-title>
                        <nb-list-item-actions>
                            <nb-icon icon="chevron-right-outline" />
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
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: 'start', end: 'icon', content: 'title' })">
                            <nb-user name="Jane Doe"
                                onlyPicture />
                            <nb-list-item-title>
                                Jane Doe
                                <nb-list-item-description>Designer</nb-list-item-description>
                            </nb-list-item-title>
                            <nb-list-item-actions>
                                <nb-icon icon="chevron-right-outline" />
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
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: 'none', end: 'icon', content: 'title' })">
                        <nb-list-item-title>
                            Jane Doe
                            <nb-list-item-description>Designer</nb-list-item-description>
                        </nb-list-item-title>
                        <nb-list-item-actions>
                            <nb-icon icon="chevron-right-outline" />
                        </nb-list-item-actions>
                    </nb-list-item>
                </nb-list>
            </nb-card>
            <!-- A title alone, without a description, a row of one line: in each place, with and without what's before and after it. -->
            <nb-list style="width: 20rem">
                @for (row of titleOnlyRows; track $index) {
                <nb-list-item [attr.data-kit]="kit('list-item', { place: 'list', start: row.start, end: row.end, content: 'title-only' })">
                    @if (row.start === 'start') {
                    <nb-user name="Jane Doe"
                        onlyPicture />
                    }
                    <nb-list-item-title>Jane Doe</nb-list-item-title>
                    @if (row.end === 'actions') {
                    <nb-list-item-actions>
                        <nb-tag text="Tag"
                            size="small"
                            status="primary" />
                    </nb-list-item-actions>
                    } @else if (row.end === 'icon') {
                    <nb-list-item-actions>
                        <nb-icon icon="chevron-right-outline" />
                    </nb-list-item-actions>
                    }
                </nb-list-item>
                }
            </nb-list>
            <nb-card style="width: 20rem">
                <nb-list>
                    @for (row of titleOnlyRows; track $index) {
                    <nb-list-item [attr.data-kit]="kit('list-item', { place: 'card', start: row.start, end: row.end, content: 'title-only' })">
                        @if (row.start === 'start') {
                        <nb-user name="Jane Doe"
                            onlyPicture />
                        }
                        <nb-list-item-title>Jane Doe</nb-list-item-title>
                        @if (row.end === 'actions') {
                        <nb-list-item-actions>
                            <nb-tag text="Tag"
                                size="small"
                                status="primary" />
                        </nb-list-item-actions>
                        } @else if (row.end === 'icon') {
                        <nb-list-item-actions>
                            <nb-icon icon="chevron-right-outline" />
                        </nb-list-item-actions>
                        }
                    </nb-list-item>
                    }
                </nb-list>
            </nb-card>
            <nb-card style="width: 20rem">
                <nb-card-body>
                    <nb-list>
                        @for (row of titleOnlyRows; track $index) {
                        <nb-list-item [attr.data-kit]="kit('list-item', { place: 'body', start: row.start, end: row.end, content: 'title-only' })">
                            @if (row.start === 'start') {
                            <nb-user name="Jane Doe"
                                onlyPicture />
                            }
                            <nb-list-item-title>Jane Doe</nb-list-item-title>
                            @if (row.end === 'actions') {
                            <nb-list-item-actions>
                                <nb-tag text="Tag"
                                    size="small"
                                    status="primary" />
                            </nb-list-item-actions>
                            } @else if (row.end === 'icon') {
                            <nb-list-item-actions>
                                <nb-icon icon="chevron-right-outline" />
                            </nb-list-item-actions>
                            }
                        </nb-list-item>
                        }
                    </nb-list>
                </nb-card-body>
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
        NbIconComponent,
        NbUserComponent,
        NbHeaderCellDefDirective,
        NbHeaderRowDefDirective,
        NbColumnDefDirective,
        NbCellDefDirective,
        NbRowDefDirective,
        NbHeaderCellDirective,
        NbCellDirective,
        NbHeaderRowComponent,
        NbRowComponent,
        NbTableComponent,
        NbSortDirective,
        NbSortHeaderComponent
    ]
})
export class PartsSpecimenComponent {
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)

    readonly kit = kit
    readonly json = JSON.stringify
    readonly menuStates = MENU_STATES
    // A title alone, with and without what's before and after it.
    readonly titleOnlyRows = combinations({ start: ['none', 'start'] as const, end: ['none', 'actions', 'icon'] as const })
    readonly tabs = combinations({ content: ['text', 'icon', 'badge'] as const, state: ['default', 'hover', 'selected', 'disabled'] as const })
    readonly cellColumns = ['name', 'role', 'status'] as const
    readonly cellTitles = { name: 'Name', role: 'Role', status: 'Status' }
    // One table unsorted, and one sorted by each column, ascending and descending: each with its own rows to sort.
    readonly cellTables = [
        { sort: 'none', place: 'first' },
        ...(['asc', 'desc'] as const).flatMap((sort) => CELL_PLACES.map((place) => ({ sort, place })))
    ].map((table) => ({
        ...table,
        rows: nbTableDataSource({
            data: [
                { name: 'Jane Doe', role: 'Designer', status: 'Active', tag: false },
                { name: 'Invited', role: 'Editor', status: 'Active', tag: true }
            ]
        })
    }))
    readonly cardStatuses = ['', ...STATUSES]
    // Its first page at once, and the next never, so it shows its loading row once asked for more.
    readonly loadingRows = nbTableDataSource({
        load: ({ page }): Observable<NbTablePage<{ name: string }>> =>
            (page === 0 ? of({ rows: [{ name: 'Jane Doe' }, { name: 'John Smith' }], total: 10 }) : NEVER),
        pageSize: 2,
        infinite: true
    })

    constructor() {
        afterNextRender(() => this.whenMenusRender(() => this.prepare()))
    }

    /**
     * Runs once every menu shows its items, which can come a moment after the page, e.g. on a machine busy with a
     * capture: tagged before, a menu's items would never be, as the capture reads the page once something is tagged.
     */
    private whenMenusRender(then: () => void, tries = 100) {
        const menus = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('nb-menu.kit-menu'))
        const shown = menus.every((menu) =>
            Array.from(menu.querySelectorAll<HTMLElement>('li.menu-item')).some((item) => !!MENU_KINDS[item.querySelector(':scope > a .menu-title, :scope > span')?.textContent?.trim() ?? '']))
        if (shown || !tries) {
            then()
            return
        }
        setTimeout(() => this.whenMenusRender(then, tries - 1), 50)
    }

    /** Sorts the tables' headers, asks for more loading rows and tags the parts once that has rendered. */
    private prepare() {
        // A table's header sorted ascending, then descending, by its column's button.
        for (const table of Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('.kit-cells'))) {
            const clicks = { none: 0, asc: 1, desc: 2 }[table.dataset['sort'] as 'none' | 'asc' | 'desc']
            const header = table.querySelectorAll<HTMLElement>('th')[CELL_PLACES.indexOf(table.dataset['place'] as CellPlace)]
            for (let click = 0; click < clicks; click++) {
                header?.querySelector<HTMLElement>('button')?.click()
            }
        }
        this.loadingRows.loadMore()
        // Tagged once the clicks have rendered.
        setTimeout(() => this.tag(), 100)
    }

    /** The items of a menu in a state: every kind, and one in the danger status, selected in the selected state; the group only at rest. */
    menuItems(state: (typeof MENU_STATES)[number]): NbMenuItem[] {
        const selected = state === 'selected'
        return [
            { title: 'Dashboard', icon: 'home-outline', selected },
            { title: 'Reports', icon: 'file-text-outline', expanded: false, children: [{ title: 'Monthly' }], selected },
            { title: 'Projects', icon: 'folder-outline', expanded: true, children: [{ title: 'Website', selected }] },
            { title: 'Messages', icon: 'email-outline', badge: { text: '3', status: 'danger' }, selected },
            { title: 'Delete', icon: 'trash-2-outline', status: 'danger', selected },
            ...(state === 'default' ? [{ title: 'Settings', group: true }] : []),
            // Last, untagged: the last item has no divider below it, which the others have.
            { title: 'Account', icon: 'person-outline' }
        ]
    }

    /** The items of a menu without icons in a state: an item, a danger one and parents closed and open, selected in the selected state. */
    textMenuItems(state: (typeof MENU_STATES)[number]): NbMenuItem[] {
        const selected = state === 'selected'
        return [
            { title: 'Overview', selected },
            { title: 'Guides', expanded: false, children: [{ title: 'Install' }], selected },
            { title: 'Library', expanded: true, children: [{ title: 'Usage', selected }] },
            { title: 'Discard', status: 'danger', selected },
            // Last, untagged, as in the menu with icons.
            { title: 'Help' }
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
                const part = kind === 'expanded' || kind === 'text-expanded' ? item.querySelector<HTMLElement>(':scope > a') : item
                if (!part) {
                    continue
                }
                const status = item.classList.contains('status-danger') ? 'danger' : 'basic'
                part.setAttribute('data-kit', kit('menu-item', { kind, status, state }))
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
        for (const table of Array.from(root.querySelectorAll<HTMLElement>('.kit-cells'))) {
            const sort = table.dataset['sort'] ?? 'none'
            const headers = Array.from(table.querySelectorAll<HTMLElement>('th'))
            if (sort !== 'none') {
                const place = table.dataset['place'] as CellPlace
                headers[CELL_PLACES.indexOf(place)]?.setAttribute('data-kit', kit('table-header-cell', { sort, place }))
                continue
            }
            headers.forEach((header, index) => header.setAttribute('data-kit', kit('table-header-cell', { sort, place: CELL_PLACES[index] })))
            // A cell of text, and one that holds a tag, e.g. a status: as tall as the tag and the cell's padding.
            for (const row of Array.from(table.querySelectorAll<HTMLElement>('tbody tr'))) {
                Array.from(row.querySelectorAll<HTMLElement>('td')).forEach((cell, index) =>
                    cell.setAttribute('data-kit', kit('table-cell', { content: cell.querySelector('nb-tag') ? 'tag' : 'text', place: CELL_PLACES[index] })))
            }
        }
    }
}
