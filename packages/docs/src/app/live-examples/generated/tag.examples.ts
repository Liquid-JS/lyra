// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TagShowcaseComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-showcase.component'
import { TagAppearanceComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-appearance.component'
import { TagInputComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-input.component'
import { TagListSizesComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-list-sizes.component'
import { TagInputWithAutocompleteComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-input-with-autocomplete.component'
import { TagStatusComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-status.component'
import { TagRemovableComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-removable.component'
import { TagFormComponent } from '../../../../../playground/src/playground/with-layout/tag/tag-form.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The tag examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-tag-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('tag/tag-showcase.component') {
          <nb-tag-showcase />
        }
        @case ('tag/tag-appearance.component') {
          <nb-tag-appearance />
        }
        @case ('tag/tag-input.component') {
          <nb-tag-input />
        }
        @case ('tag/tag-list-sizes.component') {
          <nb-tag-list-sizes />
        }
        @case ('tag/tag-input-with-autocomplete.component') {
          <nb-tag-input-with-autocomplete />
        }
        @case ('tag/tag-status.component') {
          <nb-tag-status />
        }
        @case ('tag/tag-removable.component') {
          <nb-tag-removable />
        }
        @case ('tag/tag-form.component') {
          <nb-tag-form />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        TagShowcaseComponent,
        TagAppearanceComponent,
        TagInputComponent,
        TagListSizesComponent,
        TagInputWithAutocompleteComponent,
        TagStatusComponent,
        TagRemovableComponent,
        TagFormComponent
    ]
})
export class NgdTagExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
