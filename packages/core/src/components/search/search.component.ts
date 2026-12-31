import { DOCUMENT } from '@angular/common'
import {
    afterNextRender,
    AfterViewInit,
    ApplicationRef,
    ChangeDetectorRef,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    EmbeddedViewRef,
    inject,
    Injector,
    input,
    OnChanges,
    OnDestroy,
    OnInit,
    output,
    signal,
    SimpleChanges,
    TemplateRef,
    viewChild,
    ViewContainerRef
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router } from '@angular/router'

import { of as observableOf } from 'rxjs'
import { filter, delay } from 'rxjs/operators'

import { FormsModule } from '@angular/forms'
import { DomPortalOutlet, TemplatePortal } from '@angular/cdk/portal'
import { injectNbDefaults } from '../component-defaults'
import { NbFormFieldComponent } from '../form-field/form-field.component'
import { NbPrefixDirective } from '../form-field/prefix.directive'
import { NbInputDirective } from '../input/input.directive'
import { NbThemeService } from '../../services/theme.service'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbOverlayService } from '../cdk/overlay/overlay-service'
import { NbOverlayRef, NbPortalDirective } from '../cdk/overlay/mapping'
import { NbButtonComponent } from '../button/button.component'
import { NbIconComponent } from '../icon/icon.component'
import { NbSearchService } from './search.service'
import { NbSearchType } from './search-type'

/** @internal */
declare const $localize: NbLocalize

let lastSearchHintId = 0

/**
 * The field `nb-search` opens over the page; not for use on its own.
 */
@Component({
    selector: 'nb-search-field',
    styleUrls: [
        'styles/search.component.modal-zoomin.scss',
        'styles/search.component.layout-rotate.scss',
        'styles/search.component.modal-move.scss',
        'styles/search.component.curtain.scss',
        'styles/search.component.column-curtain.scss',
        'styles/search.component.modal-drop.scss',
        'styles/search.component.modal-half.scss',
        'styles/search.component.reduced-motion.scss'
    ],
    templateUrl: './search-field.component.html',
    imports: [NbButtonComponent, NbIconComponent, FormsModule],
    host: {
        '[class]': 'typeClass()',
        '[class.show]': 'show()',
        // A type's styles hide the closed field, as they animate it; one without a type is hidden here.
        '[style.display]': "typeClass() || show() ? null : 'none'"
    }
})
export class NbSearchFieldComponent implements OnChanges, AfterViewInit {
    static readonly TYPE_MODAL_ZOOMIN = 'modal-zoomin'
    static readonly TYPE_ROTATE_LAYOUT = 'rotate-layout'
    static readonly TYPE_MODAL_MOVE = 'modal-move'
    static readonly TYPE_CURTAIN = 'curtain'
    static readonly TYPE_COLUMN_CURTAIN = 'column-curtain'
    static readonly TYPE_MODAL_DROP = 'modal-drop'
    static readonly TYPE_MODAL_HALF = 'modal-half'
    protected readonly texts = injectNbTexts('search', () => ({
        placeholder: $localize`:@@nb.search.placeholder:Search...`,
        hint: $localize`:@@nb.search.hint:Hit enter to search`,
        open: $localize`:@@nb.search.open:Search`,
        close: $localize`:@@nb.search.close:Close search`
    }))

    private readonly injector = inject(Injector)

    readonly type = input<string>()
    readonly placeholder = input<string>()
    readonly hint = input<string>()

    // The hint describes the field, as a field's errors do; the placeholder names it, with nothing else to.
    protected readonly hintId = `nb-search-hint-${lastSearchHintId++}`

    readonly show = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    readonly close = output<void>()
    readonly search = output<string>()
    readonly searchInput = output<string>()

    readonly inputElement = viewChild<ElementRef<HTMLInputElement>>('searchInput')

    protected readonly typeClass = computed(() => (searchTypes.includes(this.type() as NbSearchType) ? this.type() : ''))

    ngOnChanges({ show }: SimpleChanges) {
        const becameHidden = show && !show.isFirstChange() && show.currentValue === false
        const inputElement = this.inputElement()
        if (becameHidden && inputElement) {
            inputElement.nativeElement.value = ''
        }

        // Once it's rendered: a field without a type is hidden until then, and can't take the focus.
        afterNextRender(() => this.focusInput(), { injector: this.injector })
    }

    ngAfterViewInit() {
        this.focusInput()
    }

    emitClose() {
        this.close.emit()
    }

    /** Escape closes the search, on key down as the overlays close, and only the search. */
    protected onEscape(event: Event) {
        if (!event.defaultPrevented) {
            event.preventDefault()
            this.emitClose()
        }
    }

    submitSearch(term: string) {
        if (term) {
            this.search.emit(term)
        }
    }

    emitSearchInput(term: string) {
        this.searchInput.emit(term)
    }

    focusInput() {
        const inputElement = this.inputElement()
        if (this.show() && inputElement) {
            inputElement.nativeElement.focus()
        }
    }
}

const searchTypes: NbSearchType[] = [
    'modal-zoomin', 'rotate-layout', 'modal-move', 'curtain', 'column-curtain', 'modal-drop', 'modal-half'
]

/**
 * A search button that opens a search field over the whole page, with an animation of the chosen `type`.
 *
 * @stacked-example(Showcase, search/search-showcase.component)
 *
 * ```html
 * <nb-search type="rotate-layout" />
 * ```
 * ### Installation
 *
 * Import `NbSearchComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbSearchComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * The animations are `modal-zoomin`, `rotate-layout`, `modal-move`, `curtain`, `column-curtain`, `modal-drop` and
 * `modal-half`. The field takes the focus while it's open; Escape or the close button closes it, and so does a
 * navigation. Enter submits the term through `NbSearchService`, which also opens and closes the search:
 * @stacked-example(Search Event, search/search-event.component)
 *
 * `onSearchInput()` emits as the user types, e.g. to suggest results before they submit:
 * @stacked-example(Search Input Event, search/search-with-input-event.component)
 *
 * `type="field"` is a search field in place, always there, e.g. in a toolbar or at the bottom of a phone's screen;
 * what the search holds, e.g. a list of suggestions, shows under it while it's in use, and its back button leaves
 * it. `type="bar"` is a toggle button that opens a strip under the layout's header with the field, as GNOME's search
 * bar; Escape closes it. `findShortcut` opens either with Ctrl+F (⌘F on Apple's platforms), and `typeToSearch` opens
 * a bar as the user types anywhere on the page. A platform look may make either the default, through
 * `NbComponentDefaults.search`.
 *
 * A search opened from elsewhere, e.g. an action in `nb-actions` that folds into its menu on a phone, draws no button of
 * its own, `[button]="false"`, and opens with `NbSearchService.activateSearch(undefined, tag)`; closing it returns the
 * focus to what opened it.
 * @styles
 *
 * search-background-color:
 * search-divider-color:
 * search-divider-style:
 * search-divider-width:
 * search-extra-background-color:
 * search-text-color:
 * search-text-font-family:
 * search-text-font-size:
 * search-text-font-weight:
 * search-text-line-height:
 * search-placeholder-text-color:
 * search-info-text-color:
 * search-info-text-font-family:
 * search-info-text-font-size:
 * search-info-text-font-weight:
 * search-info-text-line-height:
 * search-bar-background-color:
 * search-bar-padding:
 * search-bar-max-width:
 * search-bar-divider-color:
 * search-bar-divider-width:
 * search-results-background-color:
 * search-results-shadow:
 * search-results-border-radius:
 */
@Component({
    selector: 'nb-search',
    styleUrls: ['styles/search.component.scss'],
    templateUrl: './search.component.html',
    imports: [NbButtonComponent, NbIconComponent, NbPortalDirective, NbSearchFieldComponent, NbFormFieldComponent, NbPrefixDirective, NbInputDirective],
    host: {
        '[class]': '"type-" + (typeValue() ?? "none")',
        '[class.active]': 'active()',
        '(document:keydown)': 'onDocumentKey($event)'
    }
})
export class NbSearchComponent implements OnInit, OnDestroy {
    protected readonly texts = injectNbTexts('search', () => ({
        placeholder: $localize`:@@nb.search.placeholder:Search...`,
        hint: $localize`:@@nb.search.hint:Hit enter to search`,
        open: $localize`:@@nb.search.open:Search`,
        close: $localize`:@@nb.search.close:Close search`
    }))

    protected readonly searchService = inject(NbSearchService)
    private readonly themeService = inject(NbThemeService)
    private readonly router = inject(Router)
    private readonly overlayService = inject(NbOverlayService)
    private readonly changeDetector = inject(ChangeDetectorRef)

    private readonly destroyRef = inject(DestroyRef)
    private overlayRef?: NbOverlayRef
    readonly showSearchField = signal(false)

    /**
     * Tells the searches apart in `NbSearchService` when a page has several: the service's events carry it, and a
     * call with a tag reaches only the search with that tag, or the searches without one.
     */
    readonly tag = input<string>()

    /** The field's placeholder; "Search..." by default, from the app's texts. */
    readonly placeholder = input<string>()

    /** A hint under the field; "Hit enter to search" by default, from the app's texts. */
    readonly hint = input<string>()

    /**
     * The animation the field opens with; without one, the field shows without an animation.
     *
     * @sample rotate-layout
     */
    readonly type = input<NbSearchType>()

    /** The type the search shows as: its own `type`, or the app's or the platform look's default. */
    protected readonly nbDefaults = injectNbDefaults('search')
    readonly typeValue = computed(() => this.type() ?? this.nbDefaults().type)

    /**
     * Ctrl+F, or ⌘F on Apple's platforms, opens the search and focuses its field, as on desktop apps; off unless set,
     * or a platform look's default.
     */
    readonly findShortcut = input<boolean | undefined, NbBooleanInput>(undefined, { transform: convertToBoolProperty })

    /**
     * Typing anywhere on the page, outside a field, opens a `bar` with what's typed, as GNOME's search bars do; off
     * unless set, or a platform look's default.
     */
    readonly typeToSearch = input<boolean | undefined, NbBooleanInput>(undefined, { transform: convertToBoolProperty })

    /** Whether a `field` is in use: focused, with what the search projects, e.g. suggestions, shown under it. */
    readonly active = signal(false)

    protected readonly barId = `nb-search-bar-${lastSearchHintId++}`
    protected readonly barTemplate = viewChild<TemplateRef<unknown>>('barTemplate')
    protected readonly barInput = viewChild<ElementRef<HTMLInputElement>>('barInput')
    protected readonly fieldInput = viewChild<ElementRef<HTMLInputElement>>('fieldInput')
    private readonly viewContainerRef = inject(ViewContainerRef)
    private readonly appRef = inject(ApplicationRef)
    private readonly injector = inject(Injector)
    private readonly host = inject(ElementRef<HTMLElement>)
    private barOutlet?: DomPortalOutlet
    private barView?: EmbeddedViewRef<unknown>
    private barObserver?: ResizeObserver

    /** Its own button, which opens it; without one, something else opens it, with `NbSearchService.activateSearch()`. */
    readonly button = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    readonly searchFieldPortal = viewChild.required(NbPortalDirective)
    readonly searchButton = viewChild('searchButton', { read: ElementRef<HTMLElement> })

    private readonly document = inject(DOCUMENT)
    // What had the focus as it opened, e.g. an action opening it, which takes it back as it closes.
    private opener?: HTMLElement

    ngOnInit() {
        this.router.events
            .pipe(
                filter((event) => event instanceof NavigationEnd),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.hideSearch())

        this.searchService.onSearchActivate()
            .pipe(
                filter((data) => !this.tag() || data.tag === this.tag()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.openSearch())

        this.searchService.onSearchDeactivate()
            .pipe(
                filter((data) => !this.tag() || data.tag === this.tag()),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(() => this.hideSearch())
    }

    ngOnDestroy() {
        this.barObserver?.disconnect()
        this.barOutlet?.dispose()
        this.layoutElement()?.style.removeProperty('--nb-search-bar-height')
        if (this.overlayRef && this.overlayRef.hasAttached()) {
            this.removeLayoutClasses()
            this.overlayRef.detach()
        }
    }

    openSearch() {
        if (this.typeValue() === 'field') {
            this.fieldInput()?.nativeElement.focus()
            return
        }
        if (this.typeValue() === 'bar') {
            this.openBar()
            return
        }
        this.opener = this.focused()
        if (!this.overlayRef) {
            this.overlayRef = this.overlayService.create()
            this.overlayRef.attach(this.searchFieldPortal())
        }

        const type = this.typeValue()
        if (type) {
            this.themeService.appendLayoutClass(type)
        }
        observableOf(null).pipe(delay(0)).subscribe(() => {
            // What has the focus as the field opens, e.g. a menu's button once the menu item that opened it has gone.
            this.opener = this.focused() ?? this.opener
            this.themeService.appendLayoutClass('with-search')
            this.showSearchField.set(true)
            this.changeDetector.detectChanges()
        })
    }

    hideSearch() {
        // A closed search, e.g. as the router shows another page, leaves the focus where it is.
        if (!this.showSearchField()) {
            return
        }
        if (this.typeValue() === 'bar') {
            this.closeBar()
            return
        }
        this.removeLayoutClasses()
        this.showSearchField.set(false)
        // Render now, so the search field is closed before the button, or what opened it, takes the focus back.
        this.changeDetector.detectChanges()
        const back = this.searchButton()?.nativeElement ?? (this.opener?.isConnected ? this.opener : undefined)
        if (back) {
            back.focus()
        } else if (this.document.activeElement instanceof HTMLElement && this.document.activeElement.closest('nb-search-field')) {
            // Nothing to give it back to: it leaves the closed field.
            this.document.activeElement.blur()
        }
    }

    /** The element that has the focus, other than the page itself. */
    private focused(): HTMLElement | undefined {
        const focused = this.document.activeElement
        return focused instanceof HTMLElement && focused !== this.document.body ? focused : undefined
    }

    search(term: string) {
        this.searchService.submitSearch(term, this.tag())
        this.hideSearch()
    }

    emitInput(term: string) {
        this.searchService.searchInput(term, this.tag())
    }

    emitActivate() {
        this.searchService.activateSearch(this.typeValue(), this.tag())
    }

    emitDeactivate() {
        this.searchService.deactivateSearch(this.typeValue(), this.tag())
    }

    // ---- bar: a strip under the layout's header ----

    /** The layout the search is in, or the page's. */
    private layoutElement(): HTMLElement | null {
        return (this.host.nativeElement as HTMLElement).closest('nb-layout') ?? this.document.querySelector('nb-layout')
    }

    /** Opens the strip under the layout's header, rendering it there the first time, and focuses its field. */
    private openBar() {
        const header = this.layoutElement()?.querySelector<HTMLElement>('nb-layout-header:not([subheader])')
        const template = this.barTemplate()
        if (!this.barOutlet && header && template) {
            this.barOutlet = new DomPortalOutlet(header, this.appRef, this.injector)
            this.barView = this.barOutlet.attachTemplatePortal(new TemplatePortal(template, this.viewContainerRef))
            // Its height, on the layout, for the page under a fixed header to start below it.
            const strip = header.querySelector<HTMLElement>(':scope > .nb-search-bar')
            const layout = this.layoutElement()
            if (strip && layout && typeof ResizeObserver !== 'undefined') {
                this.barObserver = new ResizeObserver(() => layout.style.setProperty('--nb-search-bar-height', `${strip.offsetHeight}px`))
                this.barObserver.observe(strip)
            }
            // Laid out closed first, so the first opening slides like the rest.
            strip?.getBoundingClientRect()
        }
        this.showSearchField.set(true)
        this.changeDetector.detectChanges()
        // The strip is rendered elsewhere, so it's checked on its own.
        this.barView?.detectChanges()
        this.barInput()?.nativeElement.focus()
    }

    /** Closes the strip, clearing its field, and returns the focus to the search button if it was in the strip. */
    private closeBar() {
        const field = this.barInput()?.nativeElement
        const hadFocus = !!field && this.document.activeElement === field
        this.showSearchField.set(false)
        this.changeDetector.detectChanges()
        this.barView?.detectChanges()
        if (field?.value) {
            field.value = ''
            this.emitInput('')
        }
        if (hadFocus) {
            this.searchButton()?.nativeElement.focus()
        }
    }

    /** The search button of a `bar` opens and closes it, as a toggle. */
    protected toggleBar() {
        if (this.showSearchField()) {
            this.emitDeactivate()
        } else {
            this.emitActivate()
        }
    }

    // ---- field: in place ----

    /** Escape in a field: clears it, or with nothing in it, leaves it. */
    protected onFieldEscape(event: Event, field: HTMLInputElement) {
        event.preventDefault()
        if (field.value) {
            field.value = ''
            this.emitInput('')
        } else {
            field.blur()
            this.active.set(false)
        }
    }

    /** A field is no longer in use once the focus leaves it and what it shows. */
    protected onFieldFocusOut(event: FocusEvent) {
        const next = event.relatedTarget
        if (!(next instanceof Node) || !(event.currentTarget as HTMLElement).contains(next)) {
            this.active.set(false)
        }
    }

    /** Leaves a field in use, e.g. with its back button. */
    protected leaveField(field: HTMLInputElement) {
        field.value = ''
        this.emitInput('')
        field.blur()
        this.active.set(false)
    }

    // ---- keys ----

    /** Ctrl+F or ⌘F, and typing outside a field, open the search, where its options say. */
    protected onDocumentKey(event: KeyboardEvent) {
        const type = this.typeValue()
        if (event.defaultPrevented || (type !== 'bar' && type !== 'field')) {
            return
        }
        const apple = /Mac|iPhone|iPad|iPod/.test(this.document.defaultView?.navigator.platform ?? '')
        const find = event.key.toLowerCase() === 'f' && !event.altKey && !event.shiftKey && (apple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey)
        if (find && (this.findShortcut() ?? this.nbDefaults().findShortcut)) {
            event.preventDefault()
            this.openSearch()
            if (type === 'bar') {
                this.barInput()?.nativeElement.select()
            }
            return
        }
        const typed = event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey
        if (type === 'bar' && typed && !this.showSearchField() && (this.typeToSearch() ?? this.nbDefaults().typeToSearch) && !this.editing(event.target)) {
            // The key goes on to the field, which has the focus by then, as the first letter of the search.
            this.openBar()
        }
    }

    /** Whether a key is for something else: a field, or anything open over the page, e.g. a dialog or a menu. */
    private editing(target: EventTarget | null): boolean {
        const element = target instanceof HTMLElement ? target : null
        return !!element?.closest('input, textarea, select, [contenteditable]:not([contenteditable=false]), .cdk-overlay-container')
    }

    private removeLayoutClasses() {
        this.themeService.removeLayoutClass('with-search')
        // Once the layout's closing transition is over.
        observableOf(null).pipe(delay(300)).subscribe(() => {
            const type = this.typeValue()
            if (type) {
                this.themeService.removeLayoutClass(type)
            }
        })
    }
}
