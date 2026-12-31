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

/**
 * A second line under a page's title in its header, e.g. a count or a status:
 * `<p *nbPageHeaderSubtitle>12 unread</p>`.
 */
@Directive({ selector: '[nbPageHeaderSubtitle]' })
export class NbPageHeaderSubtitleDirective {
    readonly template = inject(TemplateRef)
}

/**
 * What a page puts in the middle of its header, e.g. a view switcher: `*nbPageHeaderCenter`. It's centred on the bar,
 * as a desktop toolbar's centred items are; where the look centres the title, it takes the title's place.
 */
@Directive({ selector: '[nbPageHeaderCenter]' })
export class NbPageHeaderCenterDirective {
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
    readonly subtitle: Signal<NbPageHeaderSubtitleDirective | undefined>
    readonly center: Signal<NbPageHeaderCenterDirective | undefined>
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
 * A heading or paragraph as the title takes the `page-header-title-text-*` type, without its margins. Those variables
 * set on the heading change that page's title alone, e.g. a larger one on a section's first page:
 *
 * ```html
 * <h1 *nbPageHeaderTitle style="--page-header-title-text-font-size: 2rem">Projects</h1>
 * ```
 *
 * A `*nbPageHeaderSubtitle` is a second line under the title, e.g. a count or a status, as a desktop app's toolbar
 * or a phone's navigation bar shows one: aligned as the title is, in the caption's type and the hint's colour by the
 * `page-header-subtitle-text-*` variables, and, like the title, cut short on one line.
 *
 * ```html
 * <h1 *nbPageHeaderTitle>Inbox</h1>
 * <p *nbPageHeaderSubtitle>12 unread</p>
 * ```
 *
 * A `*nbPageHeaderCenter` goes in the middle of the bar, e.g. a view switcher, as macOS's toolbar and the title bar of
 * a Windows app centre one. It's centred on the bar, the title's side and the end as wide either side of it unless the
 * end needs more room; with too little room, the title is cut short first. A start, e.g. a back button, puts it half
 * the start's width off the middle, so it suits a section's first page best. Where the look centres the title,
 * `page-header-title-text-align: center`, e.g. a phone's navigation bar or GNOME's header bar, it takes the title's
 * place, as their title view and view switcher do: the title, hidden from sight, stays the page's heading for
 * assistive technologies.
 *
 * ```html
 * <h1 *nbPageHeaderTitle>Album</h1>
 * <nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" [(value)]="view">
 *   <button nbButtonToggle value="photos">Photos</button>
 *   <button nbButtonToggle value="albums">Albums</button>
 * </nb-button-group>
 * ```
 *
 * @stacked-example(Page Header, layout/layout-page-header.component)
 * @stacked-example(Centre of a Page Header, layout/layout-page-header-center.component)
 * @playground Page header with a centre
 * ```html
 * <nb-layout>
 *   <nb-layout-header><nb-page-header-outlet /></nb-layout-header>
 *   <nb-layout-column>
 *     <nb-page-header>
 *       <h1 *nbPageHeaderTitle>Album</h1>
 *       <p *nbPageHeaderSubtitle>48 photos</p>
 *       <nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" value="photos">
 *         <button nbButtonToggle value="photos">Photos</button>
 *         <button nbButtonToggle value="albums">Albums</button>
 *       </nb-button-group>
 *       <button *nbPageHeaderEnd nbButton ghost aria-label="Search"><nb-icon icon="search-outline" /></button>
 *     </nb-page-header>
 *     The page's content.
 *   </nb-layout-column>
 * </nb-layout>
 * ```
 * @styles
 *
 * page-header-gap:
 * page-header-padding:
 * page-header-title-text-align:
 * page-header-title-text-font-family:
 * page-header-title-text-font-size:
 * page-header-title-text-font-weight:
 * page-header-title-text-line-height:
 * page-header-subtitle-text-color:
 * page-header-subtitle-text-font-family:
 * page-header-subtitle-text-font-size:
 * page-header-subtitle-text-font-weight:
 * page-header-subtitle-text-line-height:
 */
@Component({
    selector: 'nb-page-header',
    // The bar, in place where the layout's header has no outlet: the start, the title, the centre and the end, the page's
    // templates.
    template: `
        @if (!headers.outlet()) {
            <div class="page-header-start"><ng-container [ngTemplateOutlet]="start()?.template ?? null" /></div>
            <div class="page-header-title">
                <ng-container [ngTemplateOutlet]="title()?.template ?? null" />
                @if (subtitle(); as subtitle) {
                    <div class="page-header-subtitle"><ng-container [ngTemplateOutlet]="subtitle.template" /></div>
                }
            </div>
            @if (center(); as center) {
                <div class="page-header-center"><ng-container [ngTemplateOutlet]="center.template" /></div>
            }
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

    /** The line under the title. */
    readonly subtitle = contentChild(NbPageHeaderSubtitleDirective)

    /** What goes in the middle of the header. */
    readonly center = contentChild(NbPageHeaderCenterDirective)

    /** What goes at the header's end. */
    readonly end = contentChild(NbPageHeaderEndDirective)

    constructor() {
        this.headers.addHeader(this, inject(DestroyRef))
    }
}

/**
 * Where the routed page's `nb-page-header` shows, in the layout's header: the page's start, title, subtitle, centre
 * and end, in a bar that takes the room the header leaves it, e.g. beside the app's brand. In a `fixed` header it's a
 * toolbar that stays as the page scrolls, as a desktop app's, which the macOS look lays beside a sidebar that runs to
 * the top; in a `subheader`, beside the sidebar, it scrolls with the page, unless a look keeps it at the top:
 *
 * ```html
 * <nb-layout-header fixed>
 *   <nb-page-header-outlet />
 * </nb-layout-header>
 * ```
 *
 * The bar shows the page's title at its start, by `page-header-title-text-align`; `center` centres it on the bar, as a
 * phone's navigation bar does, also with something at only one end, e.g. a back button: the start and the end take as
 * much room either side, unless the title leaves them too little, when it's cut short between them.
 *
 * On a page without an `nb-page-header`, the outlet is empty; a header that holds nothing else then draws no bar, only
 * a phone's notch above it.
 */
@Component({
    selector: 'nb-page-header-outlet',
    // The bar: the start, the title, the centre and the end, the current page header's templates; nothing without one,
    // so the layout's header can leave its bar out.
    template: `
        @if (parts; as parts) {
            <div class="page-header-start"><ng-container [ngTemplateOutlet]="parts.start()?.template ?? null" /></div>
            <div class="page-header-title">
                <ng-container [ngTemplateOutlet]="parts.title()?.template ?? null" />
                @if (parts.subtitle(); as subtitle) {
                    <div class="page-header-subtitle"><ng-container [ngTemplateOutlet]="subtitle.template" /></div>
                }
            </div>
            @if (parts.center(); as center) {
                <div class="page-header-center"><ng-container [ngTemplateOutlet]="center.template" /></div>
            }
            <div class="page-header-end"><ng-container [ngTemplateOutlet]="parts.end()?.template ?? null" /></div>
        }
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
