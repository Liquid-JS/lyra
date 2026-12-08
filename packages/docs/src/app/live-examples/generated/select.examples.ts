// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { SelectCleanComponent } from '../../../../../playground/src/playground/with-layout/select/select-clean.component'
import { SelectDisabledComponent } from '../../../../../playground/src/playground/with-layout/select/select-disabled.component'
import { SelectFormComponent } from '../../../../../playground/src/playground/with-layout/select/select-form.component'
import { SelectGroupsComponent } from '../../../../../playground/src/playground/with-layout/select/select-groups.component'
import { SelectHeroComponent } from '../../../../../playground/src/playground/with-layout/select/select-hero.component'
import { SelectLabelShowcaseComponent } from '../../../../../playground/src/playground/with-layout/select/select-label.component'
import { SelectMultipleComponent } from '../../../../../playground/src/playground/with-layout/select/select-multiple.component'
import { SelectFilledComponent } from '../../../../../playground/src/playground/with-layout/select/select-filled.component'
import { SelectPlaceholderComponent } from '../../../../../playground/src/playground/with-layout/select/select-placeholder.component'
import { SelectShapeComponent } from '../../../../../playground/src/playground/with-layout/select/select-shapes.component'
import { SelectShowcaseComponent } from '../../../../../playground/src/playground/with-layout/select/select-showcase.component'
import { SelectSizesComponent } from '../../../../../playground/src/playground/with-layout/select/select-sizes.component'
import { SelectStatusComponent } from '../../../../../playground/src/playground/with-layout/select/select-status.component'
import { SelectInteractiveComponent } from '../../../../../playground/src/playground/with-layout/select/select-interactive.component'
import { SelectTestComponent } from '../../../../../playground/src/playground/with-layout/select/select-test.component'
import { SelectCompareWithComponent } from '../../../../../playground/src/playground/with-layout/select/select-compare-with.component'
import { SelectIconComponent } from '../../../../../playground/src/playground/with-layout/select/select-icon.component'
import { SelectNullableComponent } from '../../../../../playground/src/playground/with-layout/select/select-nullable.component'
import { SelectChipsComponent } from '../../../../../playground/src/playground/with-layout/select/select-chips.component'
import { SelectSearchComponent } from '../../../../../playground/src/playground/with-layout/select/select-search.component'
import { SelectAllComponent } from '../../../../../playground/src/playground/with-layout/select/select-all.component'
import { SelectNestedComponent } from '../../../../../playground/src/playground/with-layout/select/select-nested.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The select examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-select-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('select/select-clean.component') {
          <nb-select-clean />
        }
        @case ('select/select-disabled.component') {
          <nb-select-disabled />
        }
        @case ('select/select-form.component') {
          <nb-select-form />
        }
        @case ('select/select-groups.component') {
          <nb-select-groups />
        }
        @case ('select/select-hero.component') {
          <nb-select-hero />
        }
        @case ('select/select-label.component') {
          <nb-select-label-showcase />
        }
        @case ('select/select-multiple.component') {
          <nb-select-multiple />
        }
        @case ('select/select-filled.component') {
          <nb-select-filled />
        }
        @case ('select/select-placeholder.component') {
          <nb-select-placeholder />
        }
        @case ('select/select-shapes.component') {
          <nb-select-shapes />
        }
        @case ('select/select-showcase.component') {
          <nb-select-showcase />
        }
        @case ('select/select-sizes.component') {
          <nb-select-sizes />
        }
        @case ('select/select-status.component') {
          <nb-select-status />
        }
        @case ('select/select-interactive.component') {
          <nb-select-interactive />
        }
        @case ('select/select-test.component') {
          <nb-select-test />
        }
        @case ('select/select-compare-with.component') {
          <nb-select-compare-with />
        }
        @case ('select/select-icon.component') {
          <nb-select-icon />
        }
        @case ('select/select-nullable.component') {
          <nb-select-nullable />
        }
        @case ('select/select-chips.component') {
          <nb-select-chips />
        }
        @case ('select/select-search.component') {
          <nb-select-search />
        }
        @case ('select/select-all.component') {
          <nb-select-all />
        }
        @case ('select/select-nested.component') {
          <nb-select-nested />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        SelectCleanComponent,
        SelectDisabledComponent,
        SelectFormComponent,
        SelectGroupsComponent,
        SelectHeroComponent,
        SelectLabelShowcaseComponent,
        SelectMultipleComponent,
        SelectFilledComponent,
        SelectPlaceholderComponent,
        SelectShapeComponent,
        SelectShowcaseComponent,
        SelectSizesComponent,
        SelectStatusComponent,
        SelectInteractiveComponent,
        SelectTestComponent,
        SelectCompareWithComponent,
        SelectIconComponent,
        SelectNullableComponent,
        SelectChipsComponent,
        SelectSearchComponent,
        SelectAllComponent,
        SelectNestedComponent
    ]
})
export class NgdSelectExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
