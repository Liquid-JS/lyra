// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { VideoShowcaseComponent } from '../../../../../playground/src/playground/with-layout/media/video-showcase.component'
import { VideoStreamComponent } from '../../../../../playground/src/playground/with-layout/media/video-stream.component'
import { AudioShowcaseComponent } from '../../../../../playground/src/playground/with-layout/media/audio-showcase.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The media examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-media-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('media/video-showcase.component') {
          <nb-video-showcase />
        }
        @case ('media/video-stream.component') {
          <nb-video-stream />
        }
        @case ('media/audio-showcase.component') {
          <nb-audio-showcase />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        VideoShowcaseComponent,
        VideoStreamComponent,
        AudioShowcaseComponent
    ]
})
export class NgdMediaExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
