import { Directive, Provider, Service, TemplateRef, inject, signal } from '@angular/core'
import { Observable, of } from 'rxjs'

import { NgdCodeLoaderService } from '../@theme/services/code-loader.service'

/** What a page's examples template is given: the example's id, e.g. `button/button-colors.component`, and its element. */
export interface NgdExampleContext {
    $implicit: string
    host: HTMLElement
}

/**
 * A docs page's examples (see scripts/docs/pages.ts): a template showing any of them by id, with their folders' code
 * bundled with the page's, and their files' sources, for their code tabs.
 */
@Service({ autoProvided: false })
export class NgdPageExamples {
    readonly template = signal<TemplateRef<NgdExampleContext> | undefined>(undefined)
    sources: Readonly<Record<string, string>> = {}
}

/** A page's examples, with their files' sources, which its blocks show. */
export function providePageExamples(sources: Readonly<Record<string, string>>): Provider {
    return {
        provide: NgdPageExamples,
        useFactory: () => {
            const examples = new NgdPageExamples()
            examples.sources = sources
            return examples
        }
    }
}

/**
 * The template that shows the page's examples, which it hands its blocks:
 *
 * ```html
 * <ng-template ngdPageExamples let-id let-host="host"><ngd-button-examples [id]="id" [host]="host" /></ng-template>
 * ```
 */
@Directive({ selector: 'ng-template[ngdPageExamples]' })
export class NgdPageExamplesDirective {
    constructor() {
        inject(NgdPageExamples).template.set(inject<TemplateRef<NgdExampleContext>>(TemplateRef))
    }

    static ngTemplateContextGuard(_dir: NgdPageExamplesDirective, _ctx: unknown): _ctx is NgdExampleContext {
        return true
    }
}

/** Loads an example's file: from the page, which has its examples', or else from the docs' assets. */
export function injectExampleCode(): (path: string) => Observable<string> {
    const examples = inject(NgdPageExamples, { optional: true })
    const loader = inject(NgdCodeLoaderService)
    return (path) => {
        const source = examples?.sources[path]
        return source === undefined ? loader.load(path) : of(source)
    }
}
