import { Component, input } from '@angular/core'

import { NbIconComponent, NbIconConfig } from '../icon/icon.component'

/**
 * The title of an `nb-empty-state`, e.g. "No results". It's text, not a heading: put a heading in it, at the level
 * the page's outline needs, when the empty state stands for a page's or a pane's content; the heading takes the
 * title's type whatever its level.
 */
@Component({
    selector: 'nb-empty-state-title',
    template: '<ng-content />'
})
export class NbEmptyStateTitleComponent {}

/** What an `nb-empty-state` means and what to do about it, under its title, e.g. "Try other words". */
@Component({
    selector: 'nb-empty-state-description',
    template: '<ng-content />'
})
export class NbEmptyStateDescriptionComponent {}

/** The buttons of an `nb-empty-state`, under its text, e.g. "Create a folder", centred and wrapping as they need. */
@Component({
    selector: 'nb-empty-state-actions',
    template: '<ng-content />'
})
export class NbEmptyStateActionsComponent {}

/**
 * Stands in for content there's none of, e.g. a search with no results, an empty folder, or a list with nothing in it
 * yet: an icon, a title, a description and actions, centred in the space it's given. Platforms have the same, e.g.
 * GNOME's status page, KDE's placeholder message and Apple's content-unavailable view.
 *
 * ```html
 * <nb-empty-state icon="search-outline">
 *   <nb-empty-state-title><h2>No results</h2></nb-empty-state-title>
 *   <nb-empty-state-description>Nothing matches “quarterly report”.</nb-empty-state-description>
 *   <nb-empty-state-actions>
 *     <button nbButton status="primary">Search all folders</button>
 *   </nb-empty-state-actions>
 * </nb-empty-state>
 * ```
 *
 * @stacked-example(No results, empty-state/empty-state-showcase.component)
 *
 * Each part is optional, and the parts show in the markup's order. It fills its container, also as a flex item, and
 * centres its parts both ways, with its text at most `empty-state-text-max-width` wide. In place of the icon, a
 * picture before the title, e.g. an illustration, takes the icon's place and gap.
 * @stacked-example(Empty folder, empty-state/empty-state-folder.component)
 *
 * In a card or a pane, it fills the space the content would have:
 * @stacked-example(In a card, empty-state/empty-state-card.component)
 *
 * The icon is decoration, hidden from screen readers. The title is a heading only with one in it, so that headings
 * follow the page's outline. Where an empty state replaces results as the user types, e.g. in a search, put it in the
 * element the results are in and give that element `role="status"`, so screen readers read it when it shows.
 * @playground
 * ```html
 * <nb-empty-state icon="folder-outline">
 *   <nb-empty-state-title>This folder is empty</nb-empty-state-title>
 *   <nb-empty-state-description>Files you add to it show here.</nb-empty-state-description>
 *   <nb-empty-state-actions>
 *     <button nbButton status="primary">Upload files</button>
 *   </nb-empty-state-actions>
 * </nb-empty-state>
 * ```
 * @styles
 *
 * empty-state-padding:
 * empty-state-text-max-width:
 * empty-state-icon-size:
 * empty-state-icon-color:
 * empty-state-icon-gap:
 * empty-state-title-text-color:
 * empty-state-title-font-family:
 * empty-state-title-font-size:
 * empty-state-title-font-weight:
 * empty-state-title-line-height:
 * empty-state-text-gap:
 * empty-state-description-text-color:
 * empty-state-description-font-family:
 * empty-state-description-font-size:
 * empty-state-description-font-weight:
 * empty-state-description-line-height:
 * empty-state-actions-margin:
 * empty-state-actions-gap:
 */
@Component({
    selector: 'nb-empty-state',
    template: `
        @if (icon(); as icon) {
            <nb-icon class="empty-state-icon" aria-hidden="true" [config]="icon" />
        }
        <ng-content />
    `,
    imports: [NbIconComponent]
})
export class NbEmptyStateComponent {
    /** The icon over the title, e.g. `search-outline`: its name in the default pack, or an `NbIconConfig`. */
    readonly icon = input<string | NbIconConfig>()
}
