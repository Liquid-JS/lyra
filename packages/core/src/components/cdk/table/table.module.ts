import {
    NgModule,
    Component,
    EmbeddedViewRef,
    Provider,
    InjectionToken,
    ChangeDetectionStrategy
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { CdkTable, CdkTableModule } from '@angular/cdk/table'
import { _DisposeViewRepeaterStrategy } from '@angular/cdk/collections'

import { NbBidiModule } from '@liquid-js/lyr-core/base'
import {
    NbTableRowContext,
    NbCellDefDirective,
    NbCellDirective,
    NbColumnDefDirective,
    NbFooterCellDefDirective,
    NbFooterCellDirective,
    NbHeaderCellDefDirective,
    NbHeaderCellDirective
} from './cell'
import {
    NbCellOutletDirective,
    NbDataRowOutletDirective,
    NbFooterRowOutletDirective,
    NbHeaderRowOutletDirective,
    NbFooterRowComponent,
    NbFooterRowDefDirective,
    NbHeaderRowComponent,
    NbHeaderRowDefDirective,
    NbRowComponent,
    NbRowDefDirective,
    NbNoDataRowOutletDirective
} from './row'

/**
 * The rows of a table, in a `<table>` in its header, body and footer, as the browser puts a table's rows: a page
 * rendered on the server then has the rows where the browser keeps them, which hydration needs. The content that isn't
 * a row, e.g. the column definitions or an `nb-select-column`, is kept in the server's markup too, in a hidden caption,
 * where the browser leaves an element as it is rather than move it out of the table; it's gone once the page runs.
 */
export const NB_TABLE_TEMPLATE = `
  <ng-content select="caption" />
  <ng-content select="colgroup, col" />
  @if (_isServer) {
    <caption hidden><ng-content /></caption>
  }
  @if (_isNativeHtmlTable) {
    <thead role="rowgroup">
      <ng-container nbHeaderRowOutlet />
    </thead>
    <tbody role="rowgroup">
      <ng-container nbRowOutlet />
      <ng-container nbNoDataRowOutlet />
    </tbody>
    <tfoot role="rowgroup">
      <ng-container nbFooterRowOutlet />
    </tfoot>
  } @else {
    <ng-container nbHeaderRowOutlet />
    <ng-container nbRowOutlet />
    <ng-container nbNoDataRowOutlet />
    <ng-container nbFooterRowOutlet />
  }
`

export const NB_VIEW_REPEATER_STRATEGY = new InjectionToken('NB_VIEW_REPEATER_STRATEGY')

export const NB_TABLE_PROVIDERS: Provider[] = [
    { provide: NB_VIEW_REPEATER_STRATEGY, useClass: _DisposeViewRepeaterStrategy }
]

@Component({
    selector: 'nb-table-not-implemented',
    template: '',
    providers: NB_TABLE_PROVIDERS,
    // As in the CDK table, rows and the cells rendered into them are checked on every change detection.
    changeDetection: ChangeDetectionStrategy.Eager
})

// Named as the CDK's `CdkTable`, which it extends.
// eslint-disable-next-line @angular-eslint/component-class-suffix
export class NbTable<T> extends CdkTable<T> {
    constructor() {
        super()
        // With detail rows, the CDK gives a row and its cells the data's index as `dataIndex` only: it's their `index`
        // too, so a template's `let i = index` is a number with them as without.
        this.contentChanged.pipe(takeUntilDestroyed()).subscribe(() => {
            if (!this.multiTemplateDataRows) {
                return
            }
            const rows = this._rowOutlet.viewContainer
            for (let at = 0; at < rows.length; at++) {
                const context = (rows.get(at) as EmbeddedViewRef<NbTableRowContext<T>> | null)?.context
                if (context) {
                    context.index = context.dataIndex ?? at
                }
            }
        })
    }
}

const COMPONENTS = [
    NbTable,

    // Template defs
    NbHeaderCellDefDirective,
    NbHeaderRowDefDirective,
    NbColumnDefDirective,
    NbCellDefDirective,
    NbRowDefDirective,
    NbFooterCellDefDirective,
    NbFooterRowDefDirective,

    // Outlets
    NbDataRowOutletDirective,
    NbHeaderRowOutletDirective,
    NbFooterRowOutletDirective,
    NbNoDataRowOutletDirective,
    NbCellOutletDirective,

    // Cell directives
    NbHeaderCellDirective,
    NbCellDirective,
    NbFooterCellDirective,

    // Row directives
    NbHeaderRowComponent,
    NbRowComponent,
    NbFooterRowComponent
]

@NgModule({
    imports: [NbBidiModule, ...COMPONENTS],
    exports: [...COMPONENTS]
})
export class NbTableModule extends CdkTableModule {}
