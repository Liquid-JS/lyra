# Empty State

## NbEmptyStateComponent

Stands in for content there's none of, e.g. a search with no results, an empty folder, or a list with nothing in it
yet: an icon, a title, a description and actions, centred in the space it's given. Platforms have the same, e.g.
GNOME's status page, KDE's placeholder message and Apple's content-unavailable view.

```html
<nb-empty-state icon="search-outline">
  <nb-empty-state-title><h2>No results</h2></nb-empty-state-title>
  <nb-empty-state-description>Nothing matches “quarterly report”.</nb-empty-state-description>
  <nb-empty-state-actions>
    <button nbButton status="primary">Search all folders</button>
  </nb-empty-state-actions>
</nb-empty-state>
```

### Example: No results

`empty-state/empty-state-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-showcase',
    templateUrl: './empty-state-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateShowcaseComponent {}
```

`empty-state/empty-state-showcase.component.html`:

```html
<nb-card>
    <nb-card-body role="status">
        <nb-empty-state icon="search-outline">
            <nb-empty-state-title>No results</nb-empty-state-title>
            <nb-empty-state-description>Nothing matches “quarterly report”. Try other words, or search all
                folders.</nb-empty-state-description>
            <nb-empty-state-actions>
                <button nbButton
                    type="button"
                    status="primary">Search all folders</button>
            </nb-empty-state-actions>
        </nb-empty-state>
    </nb-card-body>
</nb-card>
```

Each part is optional, and the parts show in the markup's order. It fills its container, also as a flex item, and
centres its parts both ways, with its text at most `empty-state-text-max-width` wide. In place of the icon, a
picture before the title, e.g. an illustration, takes the icon's place and gap.

### Example: Empty folder

`empty-state/empty-state-folder.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-folder',
    templateUrl: './empty-state-folder.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateFolderComponent {}
```

`empty-state/empty-state-folder.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-empty-state icon="folder-outline">
            <nb-empty-state-title>
                <h2>This folder is empty</h2>
            </nb-empty-state-title>
            <nb-empty-state-description>
                <p>Files you add to “Projects” show here.</p>
                <p>Drop files on this page, or upload them from your device.</p>
            </nb-empty-state-description>
            <nb-empty-state-actions>
                <button nbButton
                    type="button"
                    status="primary">Upload files</button>
                <button nbButton
                    type="button"
                    status="basic">New folder</button>
            </nb-empty-state-actions>
        </nb-empty-state>
    </nb-card-body>
</nb-card>
```

In a card or a pane, it fills the space the content would have:

### Example: In a card

`empty-state/empty-state-card.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-empty-state-card',
    templateUrl: './empty-state-card.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent
    ]
})
export class EmptyStateCardComponent {}
```

`empty-state/empty-state-card.component.html`:

```html
<nb-card size="medium">
    <nb-card-header>Invoices</nb-card-header>
    <nb-card-body>
        <nb-empty-state icon="file-text-outline">
            <nb-empty-state-title>No invoices yet</nb-empty-state-title>
            <nb-empty-state-description>Invoices you send to your customers show here.</nb-empty-state-description>
            <nb-empty-state-actions>
                <button nbButton
                    type="button"
                    size="small"
                    status="primary">Create invoice</button>
            </nb-empty-state-actions>
        </nb-empty-state>
    </nb-card-body>
</nb-card>
```

The icon is decoration, hidden from screen readers. The title is a heading only with one in it, so that headings
follow the page's outline. Where an empty state replaces results as the user types, e.g. in a search, put it in the
element the results are in and give that element `role="status"`, so screen readers read it when it shows.

### Inputs

- `icon`: `string | NbIconConfig` — The icon over the title, e.g. `search-outline`: its name in the default pack, or an `NbIconConfig`.

### Theme variables

- `empty-state-padding`: `2.5rem 1.5rem`
- `empty-state-text-max-width`: `22rem`
- `empty-state-icon-size`: `4rem`
- `empty-state-icon-color`: `#8f9bb3`, following `text-hint-color`
- `empty-state-icon-gap`: `1rem`
- `empty-state-title-text-color`: `#222b45`, following `text-basic-color`
- `empty-state-title-font-family`: `Inter, sans-serif`, following `text-heading-5-font-family`
- `empty-state-title-font-size`: `1.375rem`, following `text-heading-5-font-size`
- `empty-state-title-font-weight`: `700`, following `text-heading-5-font-weight`
- `empty-state-title-line-height`: `2rem`, following `text-heading-5-line-height`
- `empty-state-text-gap`: `0.5rem`
- `empty-state-description-text-color`: `#8f9bb3`, following `text-hint-color`
- `empty-state-description-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `empty-state-description-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `empty-state-description-font-weight`: `400`, following `text-paragraph-font-weight`
- `empty-state-description-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `empty-state-actions-margin`: `1.25rem`
- `empty-state-actions-gap`: `0.5rem`

## NbEmptyStateTitleComponent

The title of an `nb-empty-state`, e.g. "No results". It's text, not a heading: put a heading in it, at the level
the page's outline needs, when the empty state stands for a page's or a pane's content; the heading takes the
title's type whatever its level.

## NbEmptyStateDescriptionComponent

What an `nb-empty-state` means and what to do about it, under its title, e.g. "Try other words".

## NbEmptyStateActionsComponent

The buttons of an `nb-empty-state`, under its text, e.g. "Create a folder", centred and wrapping as they need.

This page on the web: https://liquid-js.github.io/lyra/components/more/empty-state/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
