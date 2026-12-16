// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { TOASTR_ROUTES } from '../../../../../playground/src/playground/with-layout/toastr/toastr.routes'
import { ToastrDestroyByClickComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-destroy-by-click.component'
import { ToastrDurationComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-duration.component'
import { ToastrIconComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-icon.component'
import { ToastrPositionsComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-positions.component'
import { ToastrPreventDuplicatesComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-prevent-duplicates.component'
import { ToastrPreventDuplicatesBehaviourComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-prevent-duplicates-behaviour.component'
import { ToastrShowcaseComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-showcase.component'
import { ToastrStatusesComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-statuses.component'
import { ToastrLimitComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-limit.component'
import { ToastrActionsComponent } from '../../../../../playground/src/playground/with-layout/toastr/toastr-actions.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The toastr examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-toastr-examples',
    host: { 'class': 'ngd-examples', '[class.ngd-examples-overlays]': 'overlays.has(id())' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('toastr/toastr-destroy-by-click.component') {
          <nb-toastr-destroy-by-click />
        }
        @case ('toastr/toastr-duration.component') {
          <nb-toastr-duration />
        }
        @case ('toastr/toastr-icon.component') {
          <nb-toastr-icon />
        }
        @case ('toastr/toastr-positions.component') {
          <nb-toastr-positions />
        }
        @case ('toastr/toastr-prevent-duplicates.component') {
          <nb-toastr-prevent-duplicates />
        }
        @case ('toastr/toastr-prevent-duplicates-behaviour.component') {
          <nb-toastr-prevent-duplicates-behaviour />
        }
        @case ('toastr/toastr-showcase.component') {
          <nb-toastr-showcase />
        }
        @case ('toastr/toastr-statuses.component') {
          <nb-toastr-statuses />
        }
        @case ('toastr/toastr-limit.component') {
          <nb-toastr-limit />
        }
        @case ('toastr/toastr-actions.component') {
          <nb-toastr-actions />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ToastrDestroyByClickComponent,
        ToastrDurationComponent,
        ToastrIconComponent,
        ToastrPositionsComponent,
        ToastrPreventDuplicatesComponent,
        ToastrPreventDuplicatesBehaviourComponent,
        ToastrShowcaseComponent,
        ToastrStatusesComponent,
        ToastrLimitComponent,
        ToastrActionsComponent
    ]
})
export class NgdToastrExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = TOASTR_ROUTES[0].providers ?? []
    /** The examples that open dialogs, windows or toasts, which have room for them. */
    protected readonly overlays: ReadonlySet<string> = new Set([
        'toastr/toastr-destroy-by-click.component',
        'toastr/toastr-duration.component',
        'toastr/toastr-icon.component',
        'toastr/toastr-positions.component',
        'toastr/toastr-prevent-duplicates.component',
        'toastr/toastr-prevent-duplicates-behaviour.component',
        'toastr/toastr-showcase.component',
        'toastr/toastr-statuses.component',
        'toastr/toastr-limit.component',
        'toastr/toastr-actions.component'
    ])
}
