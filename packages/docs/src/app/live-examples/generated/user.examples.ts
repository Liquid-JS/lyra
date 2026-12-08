// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { UserShowcaseComponent } from '../../../../../playground/src/playground/with-layout/user/user-showcase.component'
import { UserSizesComponent } from '../../../../../playground/src/playground/with-layout/user/user-sizes.component'
import { UserAvatarSettingsComponent } from '../../../../../playground/src/playground/with-layout/user/user-avatar-settings.component'
import { UserHideCaptionsComponent } from '../../../../../playground/src/playground/with-layout/user/user-hide-captions.component'
import { NbUserShapeComponent } from '../../../../../playground/src/playground/with-layout/user/user-shape.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The user examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-user-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('user/user-showcase.component') {
          <nb-user-showcase />
        }
        @case ('user/user-sizes.component') {
          <nb-user-sizes />
        }
        @case ('user/user-avatar-settings.component') {
          <nb-user-avatar-settings />
        }
        @case ('user/user-hide-captions.component') {
          <nb-user-hide-captions />
        }
        @case ('user/user-shape.component') {
          <nb-user-shape />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        UserShowcaseComponent,
        UserSizesComponent,
        UserAvatarSettingsComponent,
        UserHideCaptionsComponent,
        NbUserShapeComponent
    ]
})
export class NgdUserExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
