import {
    afterNextRender,
    AfterContentInit,
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    ElementRef,
    EmbeddedViewRef,
    inject,
    Injector,
    input,
    linkedSignal,
    OnChanges,
    OnDestroy,
    QueryList,
    SimpleChanges,
    ViewContainerRef
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { CDK_TABLE } from '@angular/cdk/table'
import { fromEvent, merge } from 'rxjs'
import { debounceTime } from 'rxjs/operators'
import { NbTable, NB_TABLE_PROVIDERS } from '../cdk/table/table'
import { NbRowContext } from '../cdk/table/type-mappings'
import { NbHeaderRowOutletDirective, NbDataRowOutletDirective, NbNoDataRowOutletDirective, NbFooterRowOutletDirective } from '../cdk/table/row'
import { NbSpinnerComponent } from '../spinner/spinner.component'
import { injectNbDefaults, NbContainerAppearance } from '../component-defaults'
import { NB_WINDOW } from '../../theme.options'
import { NbPlatform } from '../cdk/platform/platform-service'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbTreeGridDataSource, NbTreeGridDataSourceBuilder } from './data-source/tree-grid-data-source'
import { NB_DEFAULT_ROW_LEVEL, NbTreeGridPresentationNode } from './data-source/tree-grid.model'
import { NbToggleOptions } from './data-source/tree-grid.service'
import { NB_TREE_GRID } from './tree-grid-injection-tokens'
import { NbTreeGridRowComponent } from './tree-grid-row.component'
import { NbTreeGridCellDirective } from './tree-grid-cell.component'
import { NbTreeGridColumnDefDirective } from './tree-grid-column-def.directive'
import {
    NbTreeGridFooterRowDefDirective,
    NbTreeGridHeaderRowDefDirective,
    NbTreeGridRowDefDirective
} from './tree-grid-def.component'
import { NbColumnsService } from './tree-grid-columns.service'

/**
 * A table of nested rows, which open and close, with sorting and filtering.
 *
 * @stacked-example(Showcase, tree-grid/tree-grid-showcase.component)
 *
 * ### Installation
 *
 * Import the parts your template uses into your standalone component, e.g. for a grid with a header row:
 * ```ts
 * @Component({
 *   imports: [
 *     NbTreeGridComponent,
 *     NbTreeGridHeaderRowDefDirective,
 *     NbTreeGridHeaderRowComponent,
 *     NbTreeGridRowDefDirective,
 *     NbTreeGridRowComponent,
 *     NbTreeGridColumnDefDirective,
 *     NbTreeGridHeaderCellDefDirective,
 *     NbTreeGridHeaderCellDirective,
 *     NbTreeGridCellDefDirective,
 *     NbTreeGridCellDirective,
 *   ],
 * })
 * export class PageComponent { }
 * ```
 * Sorting and filtering add `NbSortDirective` and `NbSortHeaderComponent`, and `NbFilterInputDirective`.
 *
 * ### Usage
 *
 * At the least, define the row with [nbTreeGridRowDef](components/data/tree-grid/api#nbtreegridrowdefdirective),
 * which lists the columns to show, and a
 * [nbTreeGridColumnDef](components/data/tree-grid/api#nbtreegridcolumndefdirective) for each of those columns, with
 * its cell definitions.
 * @stacked-example(Basic, tree-grid/tree-grid-basic.component)
 *
 * The `source` input and `NbTreeGridDataSourceBuilder.create` take an array of nodes with `data`, `children` and
 * `expanded` properties. For nodes of another shape, pass `NbTreeGridDataSourceBuilder.create` a getter for each of
 * the three.
 * @stacked-example(Custom node structure, tree-grid/tree-grid-custom-node-structure.component)
 *
 * To sort, put the `nbSort` directive on the table and `nbSortHeader` on the header cells. A click on a header
 * emits `sort` with the column's name and the next direction, and sorts the data source when `nbSort` is given one.
 * The data source sorts every level: the top-level rows, and each row's children among themselves, so a child stays
 * under its parent. Values compare as JavaScript compares them, so a column to sort by holds numbers or dates rather
 * than their text.
 * @stacked-example(Sortable, tree-grid/tree-grid-sortable.component)
 *
 * `NbTreeGridDataSourceBuilder` creates an `NbTreeGridDataSource`, whose `toggle`, `sort` and `filter` methods
 * change the grid from code. The `nbSort` and `nbFilterInput` directives take the data source directly and call
 * them themselves.
 * @stacked-example(Data Source Builder, tree-grid/tree-grid-showcase.component)
 *
 * The data source's `filter(query)` shows only the rows that match, e.g. as the user types in a field:
 * @stacked-example(Filter, tree-grid/tree-grid-filterable.component)
 *
 * The `hideOn` and `showOn` inputs of
 * [nbTreeGridColumnDef](components/data/tree-grid/api#nbtreegridcolumndefdirective) hide or show a column by the
 * window's width, which the grid follows as the window is resized.
 * @stacked-example(Responsive columns, tree-grid/tree-grid-responsive.component)
 *
 * To customise the sort or row toggle icons, use the `nbSortHeaderIcon` and `nbTreeGridRowToggle` directives.
 * `nbSortHeaderIcon` is a structural directive whose implicit context is the current direction; the context also
 * has `isAscending`, `isDescending` and `isNone`.
 * @stacked-example(Custom icons, tree-grid/tree-grid-custom-icons.component)
 *
 * By default, a click anywhere in a row toggles it, and a double click toggles it with all its descendants.
 * `[clickToToggle]="false"` on `nbTreeGridRow` turns both off.
 * @stacked-example(Disable click toggle, tree-grid/tree-grid-disable-click-toggle.component)
 *
 * A grid with no rows to show, e.g. no data or none that matches a filter, shows its `nbTreeGridNoDataRowDef` row.
 * Its `nbTreeGridNoDataCell` spans the columns the grid shows.
 *
 * ```html
 * <tr *nbTreeGridNoDataRowDef>
 *   <td nbTreeGridNoDataCell>No files match</td>
 * </tr>
 * ```
 *
 * An `nb-empty-state` alone in the cell, e.g. for an empty folder, pads itself in place of the cell's
 * `tree-grid-no-data-padding`: `<td nbTreeGridNoDataCell><nb-empty-state icon="folder-outline">…</nb-empty-state></td>`.
 * @stacked-example(No data, tree-grid/tree-grid-no-data.component)
 *
 * `compact` takes less padding in the cells, and `striped` gives every other row a background. A grid placed directly
 * in `nb-card` lines up with the card's header and footer, and the card's border takes the place of its own.
 * @stacked-example(Compact and striped in a card, tree-grid/tree-grid-variants.component)
 * @playground
 * ```html
 * @let files = [
 *   { data: { name: 'Projects', kind: 'Folder', size: '1.8 MB' }, expanded: true, children: [
 *     { data: { name: 'proposal.doc', kind: 'Document', size: '240 KB' } },
 *     { data: { name: 'budget.xlsx', kind: 'Spreadsheet', size: '290 KB' } },
 *     { data: { name: 'Designs', kind: 'Folder', size: '1.3 MB' }, children: [
 *       { data: { name: 'home.png', kind: 'Image', size: '820 KB' } },
 *       { data: { name: 'settings.png', kind: 'Image', size: '480 KB' } }
 *     ] }
 *   ] },
 *   { data: { name: 'Reports', kind: 'Folder', size: '400 KB' }, children: [
 *     { data: { name: 'q1-report.pdf', kind: 'PDF', size: '180 KB' } },
 *     { data: { name: 'q2-report.pdf', kind: 'PDF', size: '220 KB' } }
 *   ] },
 *   { data: { name: 'notes.txt', kind: 'Text', size: '10 KB' } }
 * ];
 * @let columns = ['name', 'kind', 'size'];
 * <table [nbTreeGrid]="files">
 *   <tr nbTreeGridHeaderRow *nbTreeGridHeaderRowDef="columns"></tr>
 *   <tr nbTreeGridRow *nbTreeGridRowDef="let row; columns: columns"></tr>
 *   <ng-container nbTreeGridColumnDef="name">
 *     <th nbTreeGridHeaderCell *nbTreeGridHeaderCellDef>Name</th>
 *     <td nbTreeGridCell *nbTreeGridCellDef="let row">
 *       @if (row.hasChildren()) {
 *         <nb-tree-grid-row-toggle [expanded]="row.expanded" />
 *       }
 *       {{ row.data.name }}
 *     </td>
 *   </ng-container>
 *   <ng-container nbTreeGridColumnDef="kind">
 *     <th nbTreeGridHeaderCell *nbTreeGridHeaderCellDef>Kind</th>
 *     <td nbTreeGridCell *nbTreeGridCellDef="let row">{{ row.data.kind }}</td>
 *   </ng-container>
 *   <ng-container nbTreeGridColumnDef="size">
 *     <th nbTreeGridHeaderCell *nbTreeGridHeaderCellDef>Size</th>
 *     <td nbTreeGridCell *nbTreeGridCellDef="let row">{{ row.data.size }}</td>
 *   </ng-container>
 * </table>
 * ```
 * @styles
 *
 * tree-grid-cell-border-width:
 * tree-grid-cell-border-style:
 * tree-grid-cell-border-color:
 * tree-grid-row-min-height:
 * tree-grid-cell-padding:
 * tree-grid-compact-cell-padding:
 * tree-grid-card-edge-padding:
 * tree-grid-edge-padding:
 * tree-grid-floating-shadow:
 * tree-grid-header-background-color:
 * tree-grid-header-text-color:
 * tree-grid-header-text-font-family:
 * tree-grid-header-text-font-size:
 * tree-grid-header-text-font-weight:
 * tree-grid-header-text-line-height:
 * tree-grid-footer-background-color:
 * tree-grid-footer-text-color:
 * tree-grid-footer-text-font-family:
 * tree-grid-footer-text-font-size:
 * tree-grid-footer-text-font-weight:
 * tree-grid-footer-text-line-height:
 * tree-grid-row-background-color:
 * tree-grid-row-even-background-color:
 * tree-grid-row-hover-background-color:
 * tree-grid-row-text-color:
 * tree-grid-row-text-font-family:
 * tree-grid-row-text-font-size:
 * tree-grid-row-text-font-weight:
 * tree-grid-row-text-line-height:
 * tree-grid-striped-row-background-color:
 * tree-grid-no-data-text-color:
 * tree-grid-no-data-padding:
 * tree-grid-sort-header-button-background-color:
 * tree-grid-sort-header-button-border:
 * tree-grid-sort-header-button-padding:
 * tree-grid-button-outline-width:
 * tree-grid-button-outline-color:
 * tree-grid-button-outline-border-radius:
 */
@Component({
    selector: 'table[nbTreeGrid]',
    // The CDK table's for a native table, with a spinner row after the rows while more load.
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
    @if (loading()) {
      <tr class="nb-tree-grid-loading-row" role="row">
        <td class="nb-tree-grid-cell nb-tree-grid-loading-cell" role="gridcell" [attr.colspan]="getColumnsCount()">
          <nb-spinner size="small" />
        </td>
      </tr>
    }
  </tbody>
  <tfoot role="rowgroup">
    <ng-container nbFooterRowOutlet />
  </tfoot>
`,
    styleUrls: ['./tree-grid.component.scss'],
    providers: [
        { provide: NB_TREE_GRID, useExisting: NbTreeGridComponent },
        { provide: CDK_TABLE, useExisting: NbTreeGridComponent },
        NbColumnsService,
        ...NB_TABLE_PROVIDERS
    ],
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
        'class': 'nb-tree-grid',
        '[attr.aria-busy]': 'loading() || null',
        '[class.nb-tree-grid-compact]': 'compact()',
        '[class.nb-tree-grid-striped]': 'striped()',
        '[class]': '"appearance-" + appearance()'
    }
})
export class NbTreeGridComponent<T>
    extends NbTable<NbTreeGridPresentationNode<T>>
    implements OnChanges, AfterContentInit, AfterViewInit, OnDestroy {
    protected readonly destroyRef = inject(DestroyRef)
    private readonly dataSourceBuilder = inject<NbTreeGridDataSourceBuilder<T>>(NbTreeGridDataSourceBuilder)
    private readonly window = inject(NB_WINDOW)
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)
    private readonly platform = inject(NbPlatform)
    private readonly injector = inject(Injector)
    private readonly changeDetectorRef = inject(ChangeDetectorRef)

    private _source?: NbTreeGridDataSource<T>

    constructor() {
        super()
        // The rows are presentation nodes made anew on every change; the row of a data item stays the same row, so
        // opening or closing one keeps the others, and their toggles turn in place.
        this.trackBy = (_index, node) => node.data
    }

    /**
     * The rows: an array of nodes (`{ data, children, expanded }`), or a data source built from one.
     */
    readonly source = input<T[] | NbTreeGridDataSource<T>>(undefined, { alias: 'nbTreeGrid' })

    /**
     * The indent of each nesting level, e.g. `1rem`, applied to a nested row's first cell as its start padding. By
     * default the cell's own padding, once per level.
     */
    readonly levelPadding = input<string>('')

    /**
     * Gives every shown column the same width.
     */
    readonly equalColumnsWidth = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    // The app's defaults for tree grids, which the appearance starts from.
    protected readonly nbDefaults = injectNbDefaults('treeGrid')

    /**
     * Appearance on its own: `outline`, its cells' borders, or `floating`, a shadow in place of its outer borders, over
     * the page. In a card, it has the card's.
     */
    readonly appearanceInput = input<NbContainerAppearance | undefined>(undefined, { alias: 'appearance' })
    /** The appearance in use: the input's, the app's default, or 'outline'. */
    readonly appearance = linkedSignal<NbContainerAppearance>(
        () => this.appearanceInput() ?? this.nbDefaults().appearance ?? 'outline'
    )

    /**
     * Less padding in the cells, for dense data.
     */
    readonly compact = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * A background on every other row.
     */
    readonly striped = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Shows a spinner row after the rows, e.g. while more rows load as the grid is scrolled to its end with
     * `nbInfiniteList`.
     */
    readonly loading = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    // Applied in ngOnChanges, as the setter did, so the CDK table has the data source before it renders rows.
    ngOnChanges({ source }: SimpleChanges) {
        const data = this.source()
        if (!source || !data) {
            return
        }

        this._source = data instanceof NbTreeGridDataSource ? data : this.dataSourceBuilder.create(data)
        this.dataSource = this._source
    }

    override ngAfterContentInit() {
        super.ngAfterContentInit()
        // Before the table first renders, so it starts with the columns that fit the window.
        if (this.platform.isBrowser) {
            this.updateVisibleColumns()
        }
    }

    ngAfterViewInit() {
        this.checkDefsCount()
        const rowsChange$ = merge(
            this._contentRowDefs.changes,
            this._contentHeaderRowDefs.changes,
            this._contentFooterRowDefs.changes
        )
        rowsChange$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.checkDefsCount())

        if (this.platform.isBrowser && this.window) {
            const windowResize$ = fromEvent(this.window, 'resize').pipe(debounceTime(50))
            merge(rowsChange$, this._contentColumnDefs.changes, windowResize$)
                .pipe(takeUntilDestroyed(this.destroyRef))
                .subscribe(() => this.updateVisibleColumns())
        }
    }

    override ngOnDestroy() {
        this.stop()
        super.ngOnDestroy()
    }

    /**
     * Whether the rows rendered now are shown or hidden by a toggle, so they fade in or out, unlike those a sort, a
     * filter or new data renders.
     *
     * @internal
     */
    toggling = false

    /** The toggle's motions still running, which the next one takes over from where they are. */
    private readonly motions = new Set<Animation>()

    /** The motion of what's under the grid, and the grid's own bottom margin. */
    private resizing?: Animation
    private margin = 0

    /** The rows fading in, which a toggle that hides them fades out from where they are. */
    private readonly fades = new WeakMap<HTMLElement, Animation>()

    /** Ends the slides over the hidden rows as they go. */
    private removal?: MutationObserver

    /** The element the grid scrolls in, whose overflow is hidden while the grid moves, and its own overflow. */
    private held?: { element: HTMLElement, overflow: string }

    toggleRow(row: NbTreeGridRowComponent, options?: NbToggleOptions) {
        this.animateToggle(() => this._source?.toggle(this.getRowNode(row).data, options))
    }

    toggleCellRow(cell: NbTreeGridCellDirective) {
        this.animateToggle(() => this._source?.toggle(this.getCellNode(cell).data))
    }

    /**
     * Toggles, with the rows it shows fading in and those it hides fading out, while the rows under them slide to their
     * new places, as a menu's items do when a submenu opens: down, uncovering the shown rows, or up, over the hidden
     * ones. The rows render as the toggle happens, not with the next change detection, which a frame would show
     * empty first. What's under the grid moves with its last row. A toggle while one is moving starts from where the
     * rows are drawn, rather than where they'd be.
     */
    private animateToggle(toggle: () => void) {
        const before = this.rowTops()
        const height = this.drawnHeight()
        this.settle()
        this.toggling = true
        toggle()
        this.changeDetectorRef.detectChanges()
        // Shown rows are in place now, and fade in as the rows under them slide down; hidden ones fade out from the next
        // render, which takes their animation from `toggling`.
        this.fadeIn(this.shownRows().filter((row) => !before.has(row)))
        this.slideRows(before)
        const offset = height - this.height()
        if (Math.abs(offset) > 0.5) {
            this.resize(offset, 0, 'ease-out')
        }
        afterNextRender(
            () => {
                this.toggling = false
                const leaving = this.shownRows(true).filter((row) => row.classList.contains('nb-tree-grid-row-leave'))
                // A row still fading in fades out from where it is, by its own fade out alone, which ends it.
                for (const row of leaving) {
                    const fade = this.fades.get(row)
                    if (fade?.playState === 'running') {
                        fade.commitStyles()
                        fade.cancel()
                    }
                }
                if (leaving.length) {
                    this.slideOver(leaving)
                }
            },
            { injector: this.injector }
        )
    }

    /** The grid's rows, as rendered, and those fading out unless `leaving` is false. */
    private shownRows(leaving = false): HTMLElement[] {
        return Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('tr.nb-tree-grid-row'))
            .filter((row) => row.style.display !== 'none' && (leaving || !row.classList.contains('nb-tree-grid-row-leave')))
    }

    /** Where each row is drawn, from the top of the window. */
    private rowTops(): Map<HTMLElement, number> {
        return new Map(this.platform.isBrowser ? this.shownRows(true).map((row) => [row, row.getBoundingClientRect().top]) : [])
    }

    /** How tall the grid is, in a browser. */
    private height(): number {
        return this.platform.isBrowser ? this.host.nativeElement.getBoundingClientRect().height : 0
    }

    /** How tall the grid is drawn, while what's under it moves. */
    private drawnHeight(): number {
        return this.height() + this.marginOffset()
    }

    /** How far what's under the grid is from where its margin puts it. */
    private marginOffset(): number {
        const resizing = this.resizing
        if (!resizing || !this.motions.has(resizing)) {
            return 0
        }
        return (parseFloat(getComputedStyle(this.host.nativeElement).marginBottom) || 0) - this.margin
    }

    /** How far a row is drawn from its place. */
    private rowOffset(row: HTMLElement): number {
        const transform = getComputedStyle(row).transform
        return transform && transform !== 'none' ? new DOMMatrixReadOnly(transform).m42 : 0
    }

    /**
     * Keeps a motion until it ends, or until it's cancelled with `untilCancelled`, for one that holds its end. While
     * there are any, the element the grid scrolls in doesn't scroll, unless it did: the grid's rows run past what's
     * under it as it moves, which would show its scrollbar.
     */
    private track(motion: Animation, untilCancelled = false) {
        if (!this.motions.size) {
            this.hold()
        }
        this.motions.add(motion)
        const end = () => {
            if (this.motions.delete(motion) && !this.motions.size) {
                this.release()
            }
        }
        motion.addEventListener('cancel', end)
        if (!untilCancelled) {
            motion.addEventListener('finish', end)
        }
    }

    /** Stops the motions where they are. */
    private stop() {
        this.removal?.disconnect()
        this.removal = undefined
        const motions = [...this.motions]
        this.motions.clear()
        motions.forEach((motion) => motion.cancel())
        this.release()
    }

    /** Stops the motions of the toggle before, and takes the rows it hid out of the grid, where they'd still be fading. */
    private settle() {
        this.stop()
        for (const row of this.shownRows(true).filter((candidate) => candidate.classList.contains('nb-tree-grid-row-leave'))) {
            row.style.display = 'none'
        }
    }

    private hold() {
        if (this.held) {
            return
        }
        for (let element = this.host.nativeElement.parentElement; element; element = element.parentElement) {
            if (getComputedStyle(element).overflowY === 'auto') {
                if (element.scrollHeight <= element.clientHeight) {
                    this.held = { element, overflow: element.style.overflowY }
                    element.style.overflowY = 'hidden'
                }
                return
            }
        }
    }

    private release() {
        if (this.held) {
            this.held.element.style.overflowY = this.held.overflow
            this.held = undefined
        }
    }

    /**
     * Moves what's under the grid as its rows move, by its bottom margin, from `from` to `to` pixels more than its own:
     * from its old height to its new one as rows show, and to its new one before the hidden rows go. The grid ends there
     * too, so rows that fade in or out past it don't show outside it.
     */
    private resize(from: number, to: number, easing: string, untilCancelled = false) {
        const host = this.host.nativeElement
        if (!this.moves || typeof host.animate !== 'function') {
            return
        }
        this.margin = parseFloat(getComputedStyle(host).marginBottom) || 0
        this.resizing = host.animate(
            [
                { marginBottom: `${this.margin + from}px`, clipPath: `inset(0 0 ${-from}px 0)` },
                { marginBottom: `${this.margin + to}px`, clipPath: `inset(0 0 ${-to}px 0)` }
            ],
            { duration: 150, easing, fill: untilCancelled ? 'forwards' : 'none' }
        )
        this.track(this.resizing, untilCancelled)
    }

    /** Whether rows move, i.e. in a browser without reduced motion. */
    private get moves(): boolean {
        return !!this.window && !this.window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    }

    /** Fades the rows in as they settle into place. */
    private fadeIn(rows: HTMLElement[]) {
        if (!this.moves) {
            return
        }
        for (const row of rows.filter((candidate) => typeof candidate.animate === 'function')) {
            this.fades.set(row, row.animate(
                [{ opacity: 0, transform: 'translateY(-0.25rem)' }, { opacity: 1, transform: 'none' }],
                { duration: 150, easing: 'ease-out' }
            ))
        }
    }

    /** Moves the rows that moved from where they were drawn to where they are. */
    private slideRows(before: Map<HTMLElement, number>) {
        if (!this.moves) {
            return
        }
        for (const row of this.shownRows()) {
            const top = before.get(row)
            const moved = top === undefined ? 0 : top - row.getBoundingClientRect().top
            if (Math.abs(moved) > 0.5 && typeof row.animate === 'function') {
                this.track(row.animate([{ transform: `translateY(${moved}px)` }, { transform: 'none' }], { duration: 150, easing: 'ease-out' }))
            }
        }
    }

    /**
     * Slides the rows under the hidden ones up over them as they fade out, from where they're drawn to where they'll be
     * once they're gone; they stay there, and their slide ends in the frame the hidden rows go.
     */
    private slideOver(leaving: HTMLElement[]) {
        if (!this.moves) {
            return
        }
        const last = leaving[leaving.length - 1]
        const height = leaving.reduce((sum, row) => sum + row.getBoundingClientRect().height, 0)
        const below = this.shownRows()
            .filter((row) => !leaving.includes(row) && !!(last.compareDocumentPosition(row) & Node.DOCUMENT_POSITION_FOLLOWING))
            .filter((row) => typeof row.animate === 'function')
        const offsets = below.map((row) => this.rowOffset(row))
        const margin = this.marginOffset()
        this.stop()
        below.forEach((row, index) => this.track(
            row.animate(
                [{ transform: `translateY(${offsets[index]}px)` }, { transform: `translateY(${-height}px)` }],
                { duration: 150, easing: 'ease-in-out', fill: 'forwards' }
            ),
            true
        ))
        this.resize(margin, -height, 'ease-in-out', true)
        // Ended as the hidden rows go, before the browser draws the rows where they are without them.
        const parent = last.parentElement
        if (!parent || typeof MutationObserver === 'undefined') {
            return
        }
        const removal = new MutationObserver(() => {
            if (!leaving.some((row) => row.isConnected)) {
                this.stop()
            }
        })
        removal.observe(parent, { childList: true })
        this.removal = removal
    }

    getColumnWidth(): string {
        if (this.equalColumnsWidth()) {
            return `${100 / this.getColumnsCount()}%`
        }
        return ''
    }

    getCellLevel(cell: NbTreeGridCellDirective, columnName: string): number {
        if (this.isFirstColumn(columnName)) {
            return this.getCellNode(cell).level
        }
        return NB_DEFAULT_ROW_LEVEL
    }

    // Rows and cells are rendered by the grid, so their row views are in the row outlet.
    private getRowNode(row: NbTreeGridRowComponent): NbTreeGridPresentationNode<T> {
        return this.getNodeByRowEl(row.elementRef.nativeElement)
    }

    private getCellNode(cell: NbTreeGridCellDirective): NbTreeGridPresentationNode<T> {
        return this.getNodeByRowEl(cell.elementRef.nativeElement.parentElement)
    }

    private getNodeByRowEl(rowEl: HTMLElement | null): NbTreeGridPresentationNode<T> {
        const node = rowEl ? this.getContextByRowEl(rowEl)?.$implicit : undefined
        if (!node) {
            throw new Error('NbTreeGridComponent: the row is not rendered by the tree grid.')
        }
        return node
    }

    private getContextByRowEl(rowEl: HTMLElement): NbRowContext<NbTreeGridPresentationNode<T>> | undefined {
        const rowsContainer: ViewContainerRef = this._rowOutlet.viewContainer

        for (let i = 0; i < rowsContainer.length; i++) {
            const rowViewRef = rowsContainer.get(i) as EmbeddedViewRef<NbRowContext<NbTreeGridPresentationNode<T>>>

            if (rowViewRef.rootNodes.includes(rowEl)) {
                return rowViewRef.context
            }
        }

        return undefined
    }

    private getColumns(): string[] {
        let rowDef: NbTreeGridHeaderRowDefDirective | NbTreeGridRowDefDirective<unknown>

        if (this._contentHeaderRowDefs.length) {
            rowDef = this._contentHeaderRowDefs.first as NbTreeGridHeaderRowDefDirective
        } else {
            rowDef = this._contentRowDefs.first as NbTreeGridRowDefDirective<unknown>
        }

        return Array.from(rowDef.getVisibleColumns() || [])
    }

    /**
     * How many columns the grid shows, which can change with the window's width.
     */
    getColumnsCount(): number {
        return this.getColumns().length
    }

    private isFirstColumn(columnName: string): boolean {
        return this.getColumns()[0] === columnName
    }

    private checkDefsCount() {
        if (this._contentRowDefs.length > 1) {
            throw new Error('Found multiple row definitions')
        }
        if (this._contentHeaderRowDefs.length > 1) {
            throw new Error('Found multiple header row definitions')
        }
        if (this._contentFooterRowDefs.length > 1) {
            throw new Error('Found multiple footer row definitions')
        }
    }

    private updateVisibleColumns() {
        if (!this.window) {
            return
        }
        const width = this.window.innerWidth
        const columnDefs = this._contentColumnDefs as QueryList<NbTreeGridColumnDefDirective>

        const columnsToHide: string[] = columnDefs
            .filter((col: NbTreeGridColumnDefDirective) => col.shouldHide(width))
            .map((col) => col.name)

        const columnsToShow: string[] = columnDefs
            .filter((col: NbTreeGridColumnDefDirective) => col.shouldShow(width))
            .map((col) => col.name)

        if (!columnsToHide.length && !columnsToShow.length) {
            return
        }

        const rowDefs = [
            this._contentHeaderRowDefs.first as NbTreeGridHeaderRowDefDirective,
            this._contentRowDefs.first as NbTreeGridRowDefDirective<unknown>,
            this._contentFooterRowDefs.first as NbTreeGridFooterRowDefDirective
        ].filter((d) => !!d)

        for (const rowDef of rowDefs) {
            for (const column of columnsToHide) {
                rowDef.hideColumn(column)
            }

            for (const column of columnsToShow) {
                rowDef.showColumn(column)
            }
        }
        // The table renders changed columns when it's next checked, which a window resize doesn't schedule.
        this._changeDetectorRef.markForCheck()
    }
}
