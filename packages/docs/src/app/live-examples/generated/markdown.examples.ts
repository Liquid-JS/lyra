// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { MarkdownEditorShowcaseComponent } from '../../../../../playground/src/playground/with-layout/markdown/markdown-editor-showcase.component'
import { MarkdownEditorStatusComponent } from '../../../../../playground/src/playground/with-layout/markdown/markdown-editor-status.component'
import { MarkdownViewerShowcaseComponent } from '../../../../../playground/src/playground/with-layout/markdown/markdown-viewer-showcase.component'
import { MarkdownViewerTemplatesComponent } from '../../../../../playground/src/playground/with-layout/markdown/markdown-viewer-templates.component'
import { MarkdownRendererComponent } from '../../../../../playground/src/playground/with-layout/markdown/markdown-renderer.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The markdown examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-markdown-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('markdown/markdown-editor-showcase.component') {
          <nb-markdown-editor-showcase />
        }
        @case ('markdown/markdown-editor-status.component') {
          <nb-markdown-editor-status />
        }
        @case ('markdown/markdown-viewer-showcase.component') {
          <nb-markdown-viewer-showcase />
        }
        @case ('markdown/markdown-viewer-templates.component') {
          <nb-markdown-viewer-templates />
        }
        @case ('markdown/markdown-renderer.component') {
          <nb-markdown-renderer-example />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        MarkdownEditorShowcaseComponent,
        MarkdownEditorStatusComponent,
        MarkdownViewerShowcaseComponent,
        MarkdownViewerTemplatesComponent,
        MarkdownRendererComponent
    ]
})
export class NgdMarkdownExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
}
