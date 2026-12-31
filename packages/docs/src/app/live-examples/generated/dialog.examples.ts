// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { DIALOG_ROUTES } from '../../../../../playground/src/playground/with-layout/dialog/dialog.routes'
import { DialogAutoFocusComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-auto-focus.component'
import { DialogBackdropClickComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-backdrop-click.component'
import { DialogEscComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-esc.component'
import { DialogHasBackdropComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-has-backdrop.component'
import { DialogResultComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-result.component'
import { DialogScrollComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-scroll.component'
import { DialogShowcaseComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-showcase.component'
import { DialogTemplateComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-template.component'
import { DialogConfirmComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-confirm.component'
import { DialogConfirmButtonsComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-confirm-buttons.component'
import { DialogAskComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-ask.component'
import { DialogAnchoredComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-anchored.component'
import { DialogPositionComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-position.component'
import { DialogAskIconsComponent } from '../../../../../playground/src/playground/with-layout/dialog/dialog-ask-icons.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The dialog examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-dialog-examples',
    host: { 'class': 'ngd-examples', '[class.ngd-examples-overlays]': 'overlays.has(id())' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('dialog/dialog-auto-focus.component') {
          <nb-dialog-auto-focus />
        }
        @case ('dialog/dialog-backdrop-click.component') {
          <nb-dialog-backdrop-click />
        }
        @case ('dialog/dialog-esc.component') {
          <nb-dialog-esc />
        }
        @case ('dialog/dialog-has-backdrop.component') {
          <nb-dialog-has-backdrop />
        }
        @case ('dialog/dialog-result.component') {
          <nb-dialog-result />
        }
        @case ('dialog/dialog-scroll.component') {
          <nb-dialog-scroll />
        }
        @case ('dialog/dialog-showcase.component') {
          <nb-dialog-showcase />
        }
        @case ('dialog/dialog-template.component') {
          <nb-dialog-template />
        }
        @case ('dialog/dialog-confirm.component') {
          <nb-dialog-confirm />
        }
        @case ('dialog/dialog-confirm-buttons.component') {
          <nb-dialog-confirm-buttons />
        }
        @case ('dialog/dialog-ask.component') {
          <nb-dialog-ask />
        }
        @case ('dialog/dialog-anchored.component') {
          <nb-dialog-anchored />
        }
        @case ('dialog/dialog-position.component') {
          <nb-dialog-position />
        }
        @case ('dialog/dialog-ask-icons.component') {
          <nb-dialog-ask-icons />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        DialogAutoFocusComponent,
        DialogBackdropClickComponent,
        DialogEscComponent,
        DialogHasBackdropComponent,
        DialogResultComponent,
        DialogScrollComponent,
        DialogShowcaseComponent,
        DialogTemplateComponent,
        DialogConfirmComponent,
        DialogConfirmButtonsComponent,
        DialogAskComponent,
        DialogAnchoredComponent,
        DialogPositionComponent,
        DialogAskIconsComponent
    ]
})
export class NgdDialogExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = DIALOG_ROUTES[0].providers ?? []
    /** The examples that open dialogs, windows or toasts, which have room for them. */
    protected readonly overlays: ReadonlySet<string> = new Set([
        'dialog/dialog-auto-focus.component',
        'dialog/dialog-backdrop-click.component',
        'dialog/dialog-esc.component',
        'dialog/dialog-has-backdrop.component',
        'dialog/dialog-result.component',
        'dialog/dialog-scroll.component',
        'dialog/dialog-showcase.component',
        'dialog/dialog-template.component',
        'dialog/dialog-confirm.component',
        'dialog/dialog-confirm-buttons.component',
        'dialog/dialog-ask.component',
        'dialog/dialog-anchored.component',
        'dialog/dialog-position.component',
        'dialog/dialog-ask-icons.component'
    ])
}
