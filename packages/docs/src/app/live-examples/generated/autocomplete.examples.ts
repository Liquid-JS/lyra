// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { AutocompleteShowcaseComponent } from '../../../../../playground/src/playground/with-layout/autocomplete/autocomplete-showcase.component'
import { AutocompleteFormComponent } from '../../../../../playground/src/playground/with-layout/autocomplete/autocomplete-form.component'
import { AutocompleteGroupComponent } from '../../../../../playground/src/playground/with-layout/autocomplete/autocomplete-group.component'
import { AutocompleteCustomDisplayComponent } from '../../../../../playground/src/playground/with-layout/autocomplete/autocomplete-custom-display.component'
import { AutocompleteActiveFirstComponent } from '../../../../../playground/src/playground/with-layout/autocomplete/autocomplete-active-first.component'
import { AutocompleteDisabledComponent } from '../../../../../playground/src/playground/with-layout/autocomplete/autocomplete-disabled.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The autocomplete examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-autocomplete-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('autocomplete/autocomplete-showcase.component') {
          <nb-autocomplete-showcase />
        }
        @case ('autocomplete/autocomplete-form.component') {
          <nb-autocomplete-form />
        }
        @case ('autocomplete/autocomplete-group.component') {
          <nb-autocomplete-group />
        }
        @case ('autocomplete/autocomplete-custom-display.component') {
          <nb-autocomplete-custom-display />
        }
        @case ('autocomplete/autocomplete-active-first.component') {
          <nb-autocomplete-active-first />
        }
        @case ('autocomplete/autocomplete-disabled.component') {
          <nb-autocomplete-disabled />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        AutocompleteShowcaseComponent,
        AutocompleteFormComponent,
        AutocompleteGroupComponent,
        AutocompleteCustomDisplayComponent,
        AutocompleteActiveFirstComponent,
        AutocompleteDisabledComponent
    ]
})
export class NgdAutocompleteExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
