import { Component, computed, contentChild, DestroyRef, Directive, inject, Injectable, Signal, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'

/** What a page puts at the start of its header, e.g. a back button: `*nbPageHeaderStart`. */
@Directive({ selector: '[nbPageHeaderStart]' })
export class NbPageHeaderStartDirective {
    readonly template = inject(TemplateRef)
}

/** A page's title in its header, e.g. `<h1 *nbPageHeaderTitle>Projects</h1>`. */
@Directive({ selector: '[nbPageHeaderTitle]' })
export class NbPageHeaderTitleDirective {
    readonly template = inject(TemplateRef)
}

/** What a page puts at the end of its header, e.g. its actions: `*nbPageHeaderEnd`. */
@Directive({ selector: '[nbPageHeaderEnd]' })
export class NbPageHeaderEndDirective {
    readonly template = inject(TemplateRef)
}

/** A page header's parts, as templates of the page's. */
export interface NbPageHeaderParts {
    readonly start: Signal<NbPageHeaderStartDirective | undefined>
    readonly title: Signal<NbPageHeaderTitleDirective | undefined>
    readonly end: Signal<NbPageHeaderEndDirective | undefined>
}

/**
 * The page headers on the page, and the outlets in the layout's header that show them.
 *
 * @docs-private
 */
@Injectable({ providedIn: 'root' })
export class NbPageHeaders {
    private readonly headers = signal<ReadonlyArray<NbPageHeaderParts>>([])
    private readonly outlets = signal<ReadonlyArray<object>>([])

    /** The page header the outlet shows: the last to come, e.g. a child route's over its parent's. */
    readonly current = computed(() => this.headers().at(-1))

    /** The outlet that shows it: the last to come. */
    readonly outlet = computed(() => this.outlets().at(-1))

    /** Adds a page header until it goes. */
    addHeader(header: NbPageHeaderParts, destroyRef: DestroyRef) {
        this.headers.update((headers) => [...headers, header])
        destroyRef.onDestroy(() => this.headers.update((headers) => headers.filter((other) => other !== header)))
    }

    /** Adds an outlet until it goes. */
    addOutlet(outlet: object, destroyRef: DestroyRef) {
        this.outlets.update((outlets) => [...outlets, outlet])
        destroyRef.onDestroy(() => this.outlets.update((outlets) => outlets.filter((other) => other !== outlet)))
    }
}

/**
 * A routed page's header: a bar with what goes at its start, e.g. a back button, its title, and what goes at its end,
 * e.g. the page's actions, each a template of the page's:
 *
 * ```html
 * <nb-page-header>
 *   <button nbButton ghost *nbPageHeaderStart routerLink=".." aria-label="Back">
 *     <nb-icon icon="arrow-back-outline" />
 *   </button>
 *   <h1 *nbPageHeaderTitle>Edit project</h1>
 *   <ng-container *nbPageHeaderEnd>
 *     <button nbButton ghost routerLink="..">Cancel</button>
 *     <button nbButton status="primary" type="submit" form="project">Save</button>
 *   </ng-container>
 * </nb-page-header>
 * ```
 *
 * Where the layout's header has an `nb-page-header-outlet`, the page's header shows there, e.g. as a desktop app's
 * toolbar or a phone's navigation bar, and nothing shows in the page; without one, it's a bar at the top of the page,
 * padded below by `page-header-padding`. Its content keeps the page's bindings, and renders on the server as in the
 * browser.
 *
 * A child route's page header takes the outlet over from its parent's, which shows again once the child's goes.
 *
 * `page-header-title-text-align: center` centres the title on the bar, in the outlet and in the page alike, with the
 * start and the end the same room either side of it.
 *
 * @stacked-example(Page Header, layout/layout-page-header.component)
 * @styles
 *
 * page-header-gap:
 * page-header-padding:
 * page-header-title-text-align:
 * page-header-title-text-font-family:
 * page-header-title-text-font-size:
 * page-header-title-text-font-weight:
 * page-header-title-text-line-height:
 */
@Component({
    selector: 'nb-page-header',
    // The bar, in place where the layout's header has no outlet: the start, the title and the end, the page's templates.
    template: `
        @if (!headers.outlet()) {
            <div class="page-header-start"><ng-container [ngTemplateOutlet]="start()?.template ?? null" /></div>
            <div class="page-header-title"><ng-container [ngTemplateOutlet]="title()?.template ?? null" /></div>
            <div class="page-header-end"><ng-container [ngTemplateOutlet]="end()?.template ?? null" /></div>
        }
    `,
    imports: [NgTemplateOutlet],
    host: {
        '[class.in-outlet]': '!!headers.outlet()'
    }
})
export class NbPageHeaderComponent implements NbPageHeaderParts {
    protected readonly headers = inject(NbPageHeaders)

    /** What goes at the header's start. */
    readonly start = contentChild(NbPageHeaderStartDirective)

    /** The page's title. */
    readonly title = contentChild(NbPageHeaderTitleDirective)

    /** What goes at the header's end. */
    readonly end = contentChild(NbPageHeaderEndDirective)

    constructor() {
        this.headers.addHeader(this, inject(DestroyRef))
    }
}

/**
 * Where the routed page's `nb-page-header` shows, in the layout's header: the page's start, title and end, in a bar
 * that takes the room the header leaves it, e.g. beside the app's brand. A subheader beside a sidebar that runs to the
 * top makes it a desktop app's toolbar:
 *
 * ```html
 * <nb-layout-header subheader>
 *   <nb-page-header-outlet />
 * </nb-layout-header>
 * ```
 *
 * The bar shows the page's title at its start, by `page-header-title-text-align`; `center` centres it on the bar, as a
 * phone's navigation bar does, also with something at only one end, e.g. a back button: the start and the end take as
 * much room either side, unless the title leaves them too little, when it's cut short between them.
 */
@Component({
    selector: 'nb-page-header-outlet',
    // The bar: the start, the title and the end, the current page header's templates.
    template: `
        <div class="page-header-start"><ng-container [ngTemplateOutlet]="parts?.start()?.template ?? null" /></div>
        <div class="page-header-title"><ng-container [ngTemplateOutlet]="parts?.title()?.template ?? null" /></div>
        <div class="page-header-end"><ng-container [ngTemplateOutlet]="parts?.end()?.template ?? null" /></div>
    `,
    imports: [NgTemplateOutlet]
})
export class NbPageHeaderOutletComponent {
    protected readonly headers = inject(NbPageHeaders)

    /** The parts the bar shows: the current page header's. */
    protected get parts(): NbPageHeaderParts | undefined {
        return this.headers.outlet() === this ? this.headers.current() : undefined
    }

    constructor() {
        this.headers.addOutlet(this, inject(DestroyRef))
    }
}
