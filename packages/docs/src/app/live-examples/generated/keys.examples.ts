// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { KEYS_ROUTES } from '../../../../../playground/src/playground/with-layout/keys/keys.routes'
import { KeysSearchComponent } from '../../../../../playground/src/playground/with-layout/keys/keys-search.component'
import { KeysMenuComponent } from '../../../../../playground/src/playground/with-layout/keys/keys-menu.component'
import { KeysScopesComponent } from '../../../../../playground/src/playground/with-layout/keys/keys-scopes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The keys examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-keys-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('keys/keys-search.component') {
          <nb-keys-search />
        }
        @case ('keys/keys-menu.component') {
          <nb-keys-menu />
        }
        @case ('keys/keys-scopes.component') {
          <nb-keys-scopes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        KeysSearchComponent,
        KeysMenuComponent,
        KeysScopesComponent
    ]
})
export class NgdKeysExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = KEYS_ROUTES[0].providers ?? []
}
