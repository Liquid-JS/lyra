// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TreeGridShowcaseComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-showcase.component'
import { TreeGridSortableComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-sortable.component'
import { TreeGridFilterableComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-filterable.component'
import { TreeGridBasicComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-basic.component'
import { TreeGridResponsiveComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-responsive.component'
import { TreeGridCustomIconsComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-custom-icons.component'
import { TreeGridDisableClickToggleComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-disable-click-toggle.component'
import { TreeGridCustomNodeStructureComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-custom-node-structure.component'
import { TreeGridNoDataComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-no-data.component'
import { TreeGridVariantsComponent } from '../../../../../playground/src/playground/with-layout/tree-grid/tree-grid-variants.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The tree-grid examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-tree-grid-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('tree-grid/tree-grid-showcase.component') {
          <nb-tree-grid-showcase />
        }
        @case ('tree-grid/tree-grid-sortable.component') {
          <nb-tree-grid-sortable />
        }
        @case ('tree-grid/tree-grid-filterable.component') {
          <nb-tree-grid-filterable />
        }
        @case ('tree-grid/tree-grid-basic.component') {
          <nb-tree-grid-basic />
        }
        @case ('tree-grid/tree-grid-responsive.component') {
          <nb-tree-grid-responsive />
        }
        @case ('tree-grid/tree-grid-custom-icons.component') {
          <nb-tree-grid-custom-icons />
        }
        @case ('tree-grid/tree-grid-disable-click-toggle.component') {
          <nb-tree-grid-disable-click-toggle />
        }
        @case ('tree-grid/tree-grid-custom-node-structure.component') {
          <nb-tree-grid-custom-node-structure />
        }
        @case ('tree-grid/tree-grid-no-data.component') {
          <nb-tree-grid-no-data />
        }
        @case ('tree-grid/tree-grid-variants.component') {
          <nb-tree-grid-variants />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TreeGridShowcaseComponent,
        TreeGridSortableComponent,
        TreeGridFilterableComponent,
        TreeGridBasicComponent,
        TreeGridResponsiveComponent,
        TreeGridCustomIconsComponent,
        TreeGridDisableClickToggleComponent,
        TreeGridCustomNodeStructureComponent,
        TreeGridNoDataComponent,
        TreeGridVariantsComponent
    ]
})
export class NgdTreeGridExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
