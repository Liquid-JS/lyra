// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { QrCodeShowcaseComponent } from '../../../../../playground/src/playground/with-layout/qr-code/qr-code-showcase.component'
import { QrCodeDownloadComponent } from '../../../../../playground/src/playground/with-layout/qr-code/qr-code-download.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The qr-code examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-qr-code-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('qr-code/qr-code-showcase.component') {
          <nb-qr-code-showcase />
        }
        @case ('qr-code/qr-code-download.component') {
          <nb-qr-code-download />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        QrCodeShowcaseComponent,
        QrCodeDownloadComponent
    ]
})
export class NgdQrCodeExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
