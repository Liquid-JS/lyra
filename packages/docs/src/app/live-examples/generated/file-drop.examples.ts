// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { FileDropMultipleComponent } from '../../../../../playground/src/playground/with-layout/file-drop/file-drop-multiple.component'
import { FileDropPreviewComponent } from '../../../../../playground/src/playground/with-layout/file-drop/file-drop-preview.component'
import { FileDropShowcaseComponent } from '../../../../../playground/src/playground/with-layout/file-drop/file-drop-showcase.component'
import { FileDropSizesComponent } from '../../../../../playground/src/playground/with-layout/file-drop/file-drop-sizes.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The file-drop examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-file-drop-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('file-drop/file-drop-multiple.component') {
          <nb-file-drop-multiple />
        }
        @case ('file-drop/file-drop-preview.component') {
          <nb-file-drop-preview />
        }
        @case ('file-drop/file-drop-showcase.component') {
          <nb-file-drop-showcase />
        }
        @case ('file-drop/file-drop-sizes.component') {
          <nb-file-drop-sizes />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        FileDropMultipleComponent,
        FileDropPreviewComponent,
        FileDropShowcaseComponent,
        FileDropSizesComponent
    ]
})
export class NgdFileDropExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
