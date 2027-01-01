import {
    AfterContentChecked,
    AfterContentInit,
    ChangeDetectionStrategy,
    Component,
    computed,
    contentChildren,
    Directive,
    effect,
    inject,
    input,
    linkedSignal,
    OnDestroy,
    OnInit,
    signal,
    untracked,
    ViewChild
} from '@angular/core'
import { CDK_TABLE, CdkNoDataRow, CdkRowDef, CdkTableDataSourceInput } from '@angular/cdk/table'
import { injectNbDefaults, NbContainerAppearance } from '../component-defaults'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbCheckboxComponent } from '../checkbox/checkbox.component'
import { NbSpinnerComponent } from '../spinner/spinner.component'
import { NbCellDefDirective, NbCellDirective, NbColumnDefDirective, NbHeaderCellDefDirective, NbHeaderCellDirective, NbTableRowContext } from '../cdk/table/cell'
import { NbCellOutletDirective, NbDataRowOutletDirective, NbFooterRowOutletDirective, NbHeaderRowOutletDirective, NbNoDataRowOutletDirective } from '../cdk/table/row'
import { NB_TABLE_PROVIDERS, NbTable } from '../cdk/table/table'
import { NbTableDataSource } from './table-data-source'

/** @internal */
declare const $localize: NbLocalize

/** @internal */
function injectNbTableTexts() {
    return injectNbTexts('table', () => ({
        selectAll: $localize`:@@nb.table.selectAll:Select all rows`,
        selectRow: $localize`:@@nb.table.selectRow:Select row`
    }))
}

/**
 * A row of details under a row of a `nbTable`, shown while the row is expanded, e.g. by a button with `nbExpandRow`.
 * Put it on a `tr nbDetailRow`; its content spans the columns:
 *
 * ```html
 * <tr nbDetailRow *nbDetailRowDef="let user; of: source">{{ user.bio }}</tr>
 * ```
 */
@Directive({
    selector: '[nbDetailRowDef]',
    providers: [{ provide: CdkRowDef, useExisting: NbDetailRowDefDirective }]
})
export class NbDetailRowDefDirective<T> extends CdkRowDef<T> {
    /** The table's data source, which knows the expanded rows, and gives the row its type. */
    readonly of = input.required<NbTableDataSource<T, unknown>>({ alias: 'nbDetailRowDefOf' })

    constructor() {
        super()
        // A detail row has no cells of the columns: its content spans them.
        this.columns = []
        this._columnsDiffer = this._differs.find([]).create()
        this._columnsDiffer.diff([])
        this.when = (_index, row) => this.of().isExpanded(row)
    }

    static ngTemplateContextGuard<T>(
        _directive: NbDetailRowDefDirective<T>,
        _context: unknown
    ): _context is NbTableRowContext<T> {
        return true
    }
}

/**
 * The row a `nbTable` shows while it has no rows to show, e.g. no data, or none that matches the filters. Put it on a
 * `tr` with an `nbNoDataCell`, which spans the columns:
 *
 * ```html
 * <tr *nbNoDataRow><td nbNoDataCell>No users match</td></tr>
 * ```
 *
 * An `nb-empty-state` alone in the cell, e.g. for a table with no data yet, pads itself in place of the cell's
 * `table-no-data-padding`:
 *
 * ```html
 * <tr *nbNoDataRow>
 *   <td nbNoDataCell>
 *     <nb-empty-state icon="people-outline">
 *       <nb-empty-state-title>No users yet</nb-empty-state-title>
 *       <nb-empty-state-actions><button nbButton status="primary">Invite users</button></nb-empty-state-actions>
 *     </nb-empty-state>
 *   </td>
 * </tr>
 * ```
 */
@Directive({
    selector: 'ng-template[nbNoDataRow]',
    providers: [{ provide: CdkNoDataRow, useExisting: NbNoDataRowDirective }]
})
export class NbNoDataRowDirective extends CdkNoDataRow {
    // The table adds these to the row and its cells as it renders them.
    override _contentClassNames = ['nb-row', 'nb-no-data-row']
    override _cellClassNames = ['nb-cell', 'nb-no-data-cell']
}

/**
 * A table of rows from a data source, typically `nbTableDataSource()`, in columns described with templates:
 *
 * ```html
 * <table nbTable [dataSource]="source" [nbSort]="source">
 *   <ng-container nbColumnDef="name">
 *     <th nbHeaderCell *nbHeaderCellDef nbSortHeader>Name</th>
 *     <td nbCell *nbCellDef="let user; of: source">{{ user.name }}</td>
 *   </ng-container>
 *   <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
 *   <tr nbRow *nbRowDef="let user; of: source; columns: columns"></tr>
 * </table>
 * <nb-pagination [for]="source" />
 * ```
 *
 * @stacked-example(Showcase, table/table-showcase.component)
 *
 * `of: source` gives the row its type in the cell and row templates, so `user.name` is checked; without it, a row is
 * `unknown` in a strict template. A few rows that don't change can be an array, as `dataSource` and `of:` alike,
 * e.g. `[dataSource]="steps"` and `*nbCellDef="let step; of: steps"`. The data source sorts
 * (`nbSort` with `nbSortHeader`), filters (`source.filters`) and pages (`nb-pagination [for]`) rows in the browser,
 * from `data`, or asks a server for a page with `load`, given its `params`, e.g. a customer's id. New filters, a new
 * order or new params go back to the first page. Rows in the browser are all shown until a pagination pages them, by
 * its `pageSize`, or the source's own; a server's come 10 at a time. Create the source once, as a field: rows that
 * change are a signal given as `data`, not a new source in a `computed`. It can start in an order, and sort a column by
 * a value of its own:
 * ```ts
 * readonly source = nbTableDataSource({
 *   data: this.swims,
 *   pageSize: 6,
 *   sort: { column: 'date', direction: 'desc' },
 *   sortValue: (swim, column) => (column === 'date' ? swim.date.getTime() : swim[column]),
 * });
 * ```
 *
 * `source.loading()` is true while a page loads. Keep the rows shown meanwhile, with an `indeterminate` progress bar
 * along the table's top, so the page doesn't jump:
 * @stacked-example(Rows from a server, table/table-server.component)
 *
 * With `infinite`, the data source shows more rows after the ones shown, in place of a pagination: `loadMore()` loads
 * the next page, e.g. as `nbInfiniteList` on what scrolls the table reaches its end, and the table shows a spinner row
 * while it does. It's the same for rows in the browser, with a `pageSize`.
 * @stacked-example(Infinite scrolling, table/table-infinite.component)
 *
 * `nb-select-column` adds a column of checkboxes, with one in the header for all the rows of the page; the data
 * source's `selection()` has the selected rows, which a new page, order or filters clear. A detail row
 * (`*nbDetailRowDef`) shows under a row while it's expanded, e.g. by a button with `[nbExpandRow]="user"`:
 * @stacked-example(Selection and details, table/table-selection.component)
 *
 * `compact` takes less padding in the cells, `striped` gives every other row a background, and `rules="rows"` draws
 * lines only between the rows, not between the columns. Like the tree grid, a table placed directly in `nb-card`
 * lines up with the card, with lines between its rows. Its rows have a card's background wherever it is: for a table
 * straight on the page that shows the page under it, set `--table-header-background-color`,
 * `--table-row-background-color`, `--table-row-even-background-color` and `--table-row-hover-background-color` to
 * `transparent`, e.g. with `rules="rows"`. A `*nbNoDataRow` shows while there are no rows.
 *
 * Each cell has its column's class, `nb-column-<name>` from its `nbColumnDef`, e.g. `nb-column-name`, for a column's
 * own CSS, e.g. its width or alignment: `.nb-column-price { width: 8rem; text-align: end }`.
 * @playground
 * ```html
 * @let users = [
 *   { name: 'Alex Smith', email: 'alex.smith@example.com', role: 'Admin', joined: '12 Mar 2024' },
 *   { name: 'Sam Taylor', email: 'sam.taylor@example.com', role: 'Editor', joined: '2 Jun 2024' },
 *   { name: 'Jordan Lee', email: 'jordan.lee@example.com', role: 'Viewer', joined: '19 Aug 2024' },
 *   { name: 'Casey Brown', email: 'casey.brown@example.com', role: 'Editor', joined: '7 Jan 2025' },
 *   { name: 'Morgan Davis', email: 'morgan.davis@example.com', role: 'Viewer', joined: '23 Apr 2025' }
 * ];
 * @let columns = ['name', 'email', 'role', 'joined'];
 * <table nbTable [dataSource]="users">
 *   <ng-container nbColumnDef="name">
 *     <th nbHeaderCell *nbHeaderCellDef>Name</th>
 *     <td nbCell *nbCellDef="let user; of: users">{{ user.name }}</td>
 *   </ng-container>
 *   <ng-container nbColumnDef="email">
 *     <th nbHeaderCell *nbHeaderCellDef>Email</th>
 *     <td nbCell *nbCellDef="let user; of: users">{{ user.email }}</td>
 *   </ng-container>
 *   <ng-container nbColumnDef="role">
 *     <th nbHeaderCell *nbHeaderCellDef>Role</th>
 *     <td nbCell *nbCellDef="let user; of: users">{{ user.role }}</td>
 *   </ng-container>
 *   <ng-container nbColumnDef="joined">
 *     <th nbHeaderCell *nbHeaderCellDef>Joined</th>
 *     <td nbCell *nbCellDef="let user; of: users">{{ user.joined }}</td>
 *   </ng-container>
 *   <tr nbHeaderRow *nbHeaderRowDef="columns"></tr>
 *   <tr nbRow *nbRowDef="let user; of: users; columns: columns"></tr>
 * </table>
 * ```
 * @playground Infinite scrolling
 * ```ts
 * import { delay, of } from 'rxjs'
 * import { nbTableDataSource } from '@liquid-js/lyr-core'
 *
 * readonly users = nbTableDataSource({
 *   load: ({ page, pageSize }) => {
 *     const rows = Array.from({ length: pageSize }, (_, index) => page * pageSize + index + 1)
 *       .map((n) => ({ name: `User ${n}`, email: `user${n}@example.com` }))
 *     return of({ rows, total: 40 }).pipe(delay(800))
 *   },
 *   infinite: true
 * })
 * ```
 * ```html
 * <div nbInfiniteList [threshold]="100" (bottomThreshold)="users.loadMore()" style="max-block-size: 20rem; overflow: auto">
 *   <table nbTable [dataSource]="users">
 *     <ng-container nbColumnDef="name">
 *       <th nbHeaderCell *nbHeaderCellDef>Name</th>
 *       <td nbCell *nbCellDef="let user; of: users">{{ user.name }}</td>
 *     </ng-container>
 *     <ng-container nbColumnDef="email">
 *       <th nbHeaderCell *nbHeaderCellDef>Email</th>
 *       <td nbCell *nbCellDef="let user; of: users">{{ user.email }}</td>
 *     </ng-container>
 *     <tr nbHeaderRow *nbHeaderRowDef="['name', 'email']"></tr>
 *     <tr nbRow *nbRowDef="let user; of: users; columns: ['name', 'email']"></tr>
 *   </table>
 * </div>
 * ```
 * @styles
 *
 * table-cell-border-width:
 * table-cell-border-style:
 * table-cell-border-color:
 * table-row-min-height:
 * table-cell-padding:
 * table-compact-cell-padding:
 * table-card-edge-padding:
 * table-edge-padding:
 * table-floating-shadow:
 * table-header-background-color:
 * table-header-text-color:
 * table-header-text-font-family:
 * table-header-text-font-size:
 * table-header-text-font-weight:
 * table-header-text-line-height:
 * table-footer-background-color:
 * table-footer-text-color:
 * table-footer-text-font-family:
 * table-footer-text-font-size:
 * table-footer-text-font-weight:
 * table-footer-text-line-height:
 * table-row-background-color:
 * table-row-even-background-color:
 * table-row-hover-background-color:
 * table-row-selected-background-color:
 * table-row-text-color:
 * table-row-text-font-family:
 * table-row-text-font-size:
 * table-row-text-font-weight:
 * table-row-text-line-height:
 * table-striped-row-background-color:
 * table-detail-row-background-color:
 * table-no-data-text-color:
 * table-no-data-padding:
 */
@Component({
    selector: 'table[nbTable]',
    // The CDK table's for a native table, with a spinner row after the rows while an infinite table loads more.
    template: `
  <ng-content select="caption" />
  <ng-content select="colgroup, col" />
  @if (_isServer) {
    <caption hidden><ng-content /></caption>
  }
  <thead role="rowgroup">
    <ng-container nbHeaderRowOutlet />
  </thead>
  <tbody role="rowgroup">
    <ng-container nbRowOutlet />
    <ng-container nbNoDataRowOutlet />
    @if (loadingMore()) {
      <tr class="nb-table-loading-row" role="row">
        <td class="nb-cell nb-table-loading-cell" role="cell" [attr.colspan]="columnCount()"><nb-spinner size="small" /></td>
      </tr>
    }
  </tbody>
  <tfoot role="rowgroup">
    <ng-container nbFooterRowOutlet />
  </tfoot>
`,
    styleUrls: ['./table.component.scss'],
    providers: [{ provide: CDK_TABLE, useExisting: NbTableComponent }, ...NB_TABLE_PROVIDERS],
    // As in the CDK table, rows and the cells rendered into them are checked on every change detection.
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        NbHeaderRowOutletDirective,
        NbDataRowOutletDirective,
        NbNoDataRowOutletDirective,
        NbFooterRowOutletDirective,
        NbSpinnerComponent
    ],
    host: {
        'class': 'nb-table',
        '[attr.aria-busy]': 'loadingMore() || null',
        '[class.nb-table-compact]': 'compact()',
        '[class.nb-table-striped]': 'striped()',
        '[class.nb-table-rules-rows]': 'rules() === \'rows\'',
        '[class]': '"appearance-" + appearance()'
    }
})
export class NbTableComponent<T> extends NbTable<T> implements AfterContentInit, AfterContentChecked {
    // The app's defaults for data tables, which the appearance starts from.
    protected readonly nbDefaults = injectNbDefaults('table')

    /**
     * Appearance on its own: `outline`, its cells' borders, or `floating`, a shadow in place of its outer borders, over
     * the page. In a card, it has the card's.
     */
    readonly appearanceInput = input<NbContainerAppearance | undefined>(undefined, { alias: 'appearance' })
    /** The appearance in use: the input's, the app's default, or 'outline'. */
    readonly appearance = linkedSignal<NbContainerAppearance>(
        () => this.appearanceInput() ?? this.nbDefaults().appearance ?? 'outline'
    )

    /** Less padding in the cells. */
    readonly compact = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** A background on every other row. */
    readonly striped = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * The lines between its cells, as HTML's `rules` names them: `all`, the default, around every cell, or `rows`, only
     * between the rows, e.g. a track list's.
     */
    readonly rules = input<'all' | 'rows'>('all')

    protected readonly detailRowDefs = contentChildren(NbDetailRowDefDirective, { descendants: true })

    /** How many columns the rows show, which detail and no-data cells span. */
    readonly columnCount = signal(1)

    protected readonly currentSource = signal<CdkTableDataSourceInput<T> | undefined>(undefined)

    /** Whether an infinite table's data source loads more rows, after the ones it shows. */
    protected readonly loadingMore = computed(() => {
        const source = this.currentSource()
        return source instanceof NbTableDataSource && source.infinite && source.loading() && source.rows().length > 0
    })

    override get dataSource(): CdkTableDataSourceInput<T> {
        return super.dataSource
    }

    override set dataSource(dataSource: CdkTableDataSourceInput<T>) {
        super.dataSource = dataSource
        this.currentSource.set(dataSource)
    }

    constructor() {
        super()
        // Each row can have its detail row after it.
        effect(() => {
            this.multiTemplateDataRows = this.detailRowDefs().length > 0
        })
        // The table shows detail rows as it renders the data, which expanding a row doesn't change.
        effect(() => {
            const source = this.currentSource()
            if (source instanceof NbTableDataSource) {
                source.expanded()
                untracked(() => this._data && this.renderRows())
            }
        })
    }

    override ngAfterContentInit() {
        this.multiTemplateDataRows = this.detailRowDefs().length > 0
        super.ngAfterContentInit()
    }

    override ngAfterContentChecked() {
        super.ngAfterContentChecked()
        const rowDef = this._contentRowDefs?.find((def) => !(def instanceof NbDetailRowDefDirective))
        this.columnCount.set(Math.max(1, rowDef ? [...rowDef.columns].length : 1))
    }

    /** The table's data source, when it's an `NbTableDataSource`. */
    get source(): NbTableDataSource<T, unknown> | undefined {
        const source = this.dataSource
        return source instanceof NbTableDataSource ? source : undefined
    }
}

/**
 * The row of a detail row definition (`*nbDetailRowDef`), with its content in one cell across the columns.
 */
@Component({
    selector: 'tr[nbDetailRow]',
    template: `
    <td class="nb-cell nb-detail-cell" [attr.colspan]="table.columnCount()"><ng-content /></td>
    <ng-container nbCellOutlet />
  `,
    host: {
        class: 'nb-row nb-detail-row',
        role: 'row'
    },
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [NbCellOutletDirective]
})
export class NbDetailRowComponent {
    protected readonly table = inject(NbTableComponent)
}

/**
 * The cell of a table's no-data row (`*nbNoDataRow`), across the columns it shows.
 */
@Directive({
    selector: 'td[nbNoDataCell]',
    host: {
        '[attr.colspan]': 'table.columnCount()'
    }
})
export class NbNoDataCellDirective {
    protected readonly table = inject(NbTableComponent)
}

/**
 * Expands or collapses a row's details (`*nbDetailRowDef`): put it on a button in the row, with the row.
 *
 * ```html
 * <button nbButton ghost [nbExpandRow]="user">Details</button>
 * ```
 */
@Directive({
    selector: '[nbExpandRow]',
    host: {
        '[attr.aria-expanded]': 'expanded()',
        '(click)': 'toggle()'
    }
})
export class NbExpandRowDirective<T> {
    protected readonly table = inject<NbTableComponent<T>>(NbTableComponent)

    /** The row whose details it expands. */
    readonly row = input.required<T>({ alias: 'nbExpandRow' })

    expanded() {
        return !!this.table.source?.isExpanded(this.row())
    }

    toggle() {
        this.table.source?.expand(this.row())
    }
}

/**
 * A column of checkboxes that select rows of the page, with one in the header for all of them. The table's data
 * source keeps the selection: `source.selection()`.
 *
 * ```html
 * <nb-select-column />
 * <tr nbHeaderRow *nbHeaderRowDef="['select', 'name']"></tr>
 * ```
 */
@Component({
    selector: 'nb-select-column',
    template: `
    <ng-container nbColumnDef>
      <th nbHeaderCell *nbHeaderCellDef class="nb-select-cell">
        <nb-checkbox
          [checked]="!!table.source?.allSelected()"
          [indeterminate]="!!table.source?.someSelected()"
          (checkedChange)="table.source?.selectAll($event)"
          ><span class="visually-hidden">{{ texts().selectAll }}</span></nb-checkbox
        >
      </th>
      <td nbCell *nbCellDef="let row; of: table.source" class="nb-select-cell">
        <nb-checkbox [checked]="!!table.source?.isSelected(row)" (checkedChange)="table.source?.select(row, $event)"
          ><span class="visually-hidden">{{ texts().selectRow }}</span></nb-checkbox
        >
      </td>
    </ng-container>
  `,
    imports: [
        NbColumnDefDirective,
        NbHeaderCellDefDirective,
        NbHeaderCellDirective,
        NbCellDefDirective,
        NbCellDirective,
        NbCheckboxComponent
    ]
})
export class NbSelectColumnComponent<T> implements OnInit, OnDestroy {
    protected readonly table = inject<NbTableComponent<T>>(NbTableComponent)
    protected readonly texts = injectNbTableTexts()

    /** The column's name, for the row definitions' columns. */
    readonly name = input('select')

    // Read in ngOnInit, to add the column to the table before it renders.
    @ViewChild(NbColumnDefDirective, { static: true }) protected columnDef?: NbColumnDefDirective
    @ViewChild(NbHeaderCellDefDirective, { static: true }) protected headerCellDef?: NbHeaderCellDefDirective
    @ViewChild(NbCellDefDirective, { static: true }) protected cellDef?: NbCellDefDirective

    ngOnInit() {
    // The static queries are set by now, as the template always has them.
        const { columnDef, headerCellDef, cellDef } = this
        if (!columnDef || !headerCellDef || !cellDef) {
            return
        }
        columnDef.name = this.name()
        // The column finds its cells once its view is checked, after the table renders: it gets them now.
        columnDef.headerCell = headerCellDef
        columnDef.cell = cellDef
        this.table.addColumnDef(columnDef)
    }

    ngOnDestroy() {
        if (this.columnDef) {
            this.table.removeColumnDef(this.columnDef)
        }
    }
}
