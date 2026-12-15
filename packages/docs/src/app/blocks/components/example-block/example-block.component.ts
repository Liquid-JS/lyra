import { Component, input } from '@angular/core'
import { toObservable, toSignal } from '@angular/core/rxjs-interop'
import { map, switchMap } from 'rxjs/operators'
import { injectExampleCode } from '../../../live-examples/page-examples'
import { NgdCodeBlockComponent } from '../code-block/code-block.component'
import { NgdExampleContent } from '../../../docs.model'

@Component({
    selector: 'ngd-example-block',
    templateUrl: './example-block.component.html',
    imports: [NgdCodeBlockComponent]
})
export class NgdExampleBlockComponent {
    // The page's example files, or the docs' assets'.
    private readonly loadCode = injectExampleCode()

    readonly content = input.required<NgdExampleContent>()

    readonly example = toSignal(toObservable(this.content).pipe(
        switchMap((content) => this.loadCode(content.files[0]).pipe(
            map((code: string) => ({
                code,
                firstLine: content.firstLine || 1,
                lastLine: content.lastLine || code.split('\n').length
            }))
        ))
    ))
}
