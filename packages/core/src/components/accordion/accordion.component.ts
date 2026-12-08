import { Component, input, linkedSignal } from '@angular/core'
import { injectNbDefaults, NbContainerAppearance, ɵconvertToBoolProperty as convertToBoolProperty, NbBooleanInput } from '@liquid-js/lyr-core/base'

/**
 * What the accordion needs from its items, which register themselves.
 */
export interface NbAccordionItem {
    setCollapsed(collapsed: boolean): void
}

/**
 * An accordion allows to toggle the display of sections of content
 *
 * Basic example
 *
 * @stacked-example(Showcase, accordion/accordion-showcase.component)
 *
 * ```ts
 * <nb-accordion>
 *  <nb-accordion-item>
 *   <nb-accordion-item-header>Product Details</nb-accordion-item-header>
 *   <nb-accordion-item-body>
 *     Item Content
 *   </nb-accordion-item-body>
 *  </nb-accordion-item>
 * </nb-accordion>
 * ```
 * ### Installation
 *
 * Import `NbAccordionComponent`, `NbAccordionItemComponent`, `NbAccordionItemHeaderComponent`, `NbAccordionItemBodyComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbAccordionComponent, NbAccordionItemComponent, NbAccordionItemHeaderComponent, NbAccordionItemBodyComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * With NgModules:
 *
 * Import `NbAccordionModule` to your feature module.
 * ```ts
 * @NgModule({
 *   imports: [
 *     // ...
 *     NbAccordionModule,
 *   ],
 * })
 * export class PageModule { }
 * ```
 * ### Usage
 *
 * With `multi` mode accordion can have multiple items expanded:
 * @stacked-example(Multiple expanded items, accordion/accordion-multi.component)
 *
 * `NbAccordionItemComponent` has several methods, for example it is possible to trigger item click/toggle:
 * @stacked-example(Expand API, accordion/accordion-toggle.component)
 *
 * An item's content is created with the accordion. Content in an `nbAccordionItemBodyContent` template is created
 * when the item is first expanded, and kept from then on:
 * ```html
 * <nb-accordion-item>
 *   <nb-accordion-item-header>Settings</nb-accordion-item-header>
 *   <nb-accordion-item-body>
 *     <some-component *nbAccordionItemBodyContent />
 *   </nb-accordion-item-body>
 * </nb-accordion-item>
 * ```
 *
 * With server-side rendering or prerendering, `renderOnServer` renders that content in every item on the server, so
 * the page's HTML has all of it, e.g. for search engines, while the browser still creates an item's content only as
 * it first opens. The items keep their state: a closed one's content is in the HTML, hidden. An app turns it on for
 * all its accordions with `provideNbComponentDefaults({ accordion: { renderOnServer: true } })`.
 * ```html
 * <nb-accordion renderOnServer>
 *   …
 * </nb-accordion>
 * ```
 * @playground
 * ```html
 * <nb-accordion>
 *   <nb-accordion-item>
 *     <nb-accordion-item-header>Shipping</nb-accordion-item-header>
 *     <nb-accordion-item-body>Orders ship within two working days.</nb-accordion-item-body>
 *   </nb-accordion-item>
 *   <nb-accordion-item>
 *     <nb-accordion-item-header>Returns</nb-accordion-item-header>
 *     <nb-accordion-item-body>Return any item within 30 days.</nb-accordion-item-body>
 *   </nb-accordion-item>
 * </nb-accordion>
 * ```
 * @styles
 *
 * accordion-border-width:
 * accordion-border-style:
 * accordion-border-color:
 * accordion-border-radius:
 * accordion-padding:
 * accordion-shadow:
 * accordion-floating-shadow:
 * accordion-header-text-color:
 * accordion-header-text-font-family:
 * accordion-header-text-font-size:
 * accordion-header-text-font-weight:
 * accordion-header-text-line-height:
 * accordion-header-disabled-text-color:
 * accordion-header-border-color:
 * accordion-header-border-style:
 * accordion-header-border-width:
 * accordion-header-hover-background-color:
 * accordion-header-outline-width:
 * accordion-header-outline-color:
 * accordion-item-background-color:
 * accordion-item-text-color:
 * accordion-item-text-font-family:
 * accordion-item-text-font-size:
 * accordion-item-text-font-weight:
 * accordion-item-text-line-height:
 */
@Component({
    selector: 'nb-accordion',
    template: `
    <ng-content select="nb-accordion-item" />
  `,
    host: {
        '[class]': '"appearance-" + appearance()'
    }
})
export class NbAccordionComponent {
    protected readonly items = new Set<NbAccordionItem>()
    // The app's defaults for accordions, which the appearance starts from.
    protected readonly nbDefaults = injectNbDefaults('accordion')

    /**
     * Accordion appearance: `outline`, a card's border, or `floating`, a shadow instead, over the page.
     */
    readonly appearanceInput = input<NbContainerAppearance | undefined>(undefined, { alias: 'appearance' })
    /** The appearance in use: the input's, the app's default, or 'outline'. */
    readonly appearance = linkedSignal<NbContainerAppearance>(
        () => this.appearanceInput() ?? this.nbDefaults().appearance ?? 'outline'
    )

    /**
     * Allows several items to be expanded at once; otherwise opening an item closes the others.
     */
    readonly multi = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Renders every item's `nbAccordionItemBodyContent` on the server, in server-side rendering and prerendering, so
     * the page's HTML holds all of it, e.g. for search engines; the items stay open or closed as they are. In the
     * browser, content is still created as an item first opens.
     */
    readonly renderOnServerInput = input<boolean | undefined, NbBooleanInput>(undefined, { alias: 'renderOnServer', transform: (value) => (value === undefined ? undefined : convertToBoolProperty(value)) })
    /** Whether it renders its items' content on the server: the input's, the app's default, or `false`. */
    readonly renderOnServer = linkedSignal<boolean>(() => this.renderOnServerInput() ?? this.nbDefaults().renderOnServer ?? false)

    /**
     * Opens all enabled items; does nothing outside `multi` mode.
     */
    openAll() {
        if (this.multi()) {
            this.items.forEach((item) => item.setCollapsed(false))
        }
    }

    /**
     * Closes all enabled items.
     */
    closeAll() {
        this.items.forEach((item) => item.setCollapsed(true))
    }

    /**
     * @docs-private
     */
    register(item: NbAccordionItem): () => void {
        this.items.add(item)
        return () => this.items.delete(item)
    }
}
