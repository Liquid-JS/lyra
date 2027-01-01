# Spinner

## NbSpinnerDirective

Covers its host with a spinner while something loads; the host is `aria-busy` meanwhile.

### Example: Spinner Showcase

`spinner/spinner-card.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbInputDirective,
    NbSpinnerDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-card',
    templateUrl: './spinner-card.component.html',
    styles: `
    .search {
      display: flex;
      gap: 0.5rem;
    }

    .results {
      min-height: 6rem;
      margin: 1rem 0 0;
      padding: 0;
      list-style: none;
    }

    .results li + li {
      margin-top: 0.5rem;
    }
  `,
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbSpinnerDirective
    ]
})
export class SpinnerCardComponent {
    readonly searching = signal(false)
    readonly results = signal(this.find(''))

    search(term: string) {
        // The results' number and shape aren't known until they come: a spinner where they'll show.
        this.results.set([])
        this.searching.set(true)
        setTimeout(() => {
            this.results.set(this.find(term))
            this.searching.set(false)
        }, 1500)
    }

    private find(term: string) {
        const name = term || 'Invoice'
        return [`${name} 1042, March`, `${name} 1043, April`, `${name} 1051, June`]
    }
}
```

`spinner/spinner-card.component.html`:

```html
<nb-card>
    <nb-card-header>Documents</nb-card-header>
    <nb-card-body>
        <form class="search"
            (submit)="$event.preventDefault(); search(term.value)">
            <input #term
                nbInput
                fullWidth
                type="search"
                placeholder="Search documents"
                aria-label="Search documents" />
            <button nbButton
                type="submit"
                status="primary">Search</button>
        </form>
        <ul class="results"
            aria-label="Results"
            [nbSpinner]="searching()">
            @for (result of results(); track result) {
            <li>{{ result }}</li>
            }
        </ul>
    </nb-card-body>
</nb-card>
```

### When to use a spinner

A spinner says something is happening, but not what's coming or how long it takes, so other indicators usually say
more:
- a button's, a button toggle's, a split button's or an action's own `loading`, while the action it started runs;
- a [skeleton](https://liquid-js.github.io/lyra/components/more/skeleton.md) while content whose shape is known loads, e.g. a card's text, a table's
rows or a list's items;
- a [progress bar](https://liquid-js.github.io/lyra/components/more/progress-bar.md) for work that can say how far it is, and an `indeterminate` one
along content that refreshes in place, which keeps the content shown.

A spinner suits a short wait for content whose shape isn't known yet, e.g. search results, in the place they'll
show, and lists, tables and tree grids show one as their last row while more loads. Show nothing for a wait under a
second: a spinner that flashes is worse than none.

```html
<nb-card [nbSpinner]="loading" nbSpinnerStatus="danger">
  <nb-card-body>Card Content</nb-card-body>
</nb-card>
```

### Installation

Import `NbSpinnerDirective` into your standalone component:
```ts
@Component({
  imports: [NbSpinnerDirective],
})
export class PageComponent { }
```

### Usage

`nbSpinnerStatus` colours it:

### Example: Spinner Colors

`spinner/spinner-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSpinnerDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-spinner-colors',
    templateUrl: './spinner-colors.component.html',
    styleUrls: ['./spinner-colors.component.scss'],
    imports: [NbCardComponent, NbSpinnerDirective, NbCardBodyComponent]
})
export class SpinnerColorsComponent {
}
```

`spinner/spinner-colors.component.html`:

```html
<nb-card [nbSpinner]="true"
    nbSpinnerStatus="basic">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="warning">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="danger">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="success">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="info">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerStatus="control">
    <nb-card-body class="control-status-example">
        Some card content.
    </nb-card-body>
</nb-card>
```

`spinner/spinner-colors.component.scss`:

```scss
@use "@liquid-js/lyr-core/styles/theming" as *;

.control-status-example {
    color: nb-theme(color-basic-100);
}

// The example's cards, one under another.
:host {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}
```

`nbSpinnerSize` sizes it. Unset, a spinner on a button, a button toggle, a split button or an action takes that
control's size, so it fits it; elsewhere it takes the app's default size (`provideNbComponentDefaults`), as a
platform look sets it:

### Example: Spinner Sizes

`spinner/spinner-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSpinnerDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-spinner-sizes',
    templateUrl: './spinner-sizes.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbSpinnerDirective, NbCardBodyComponent]
})
export class SpinnerSizesComponent {
}
```

`spinner/spinner-sizes.component.html`:

```html
<nb-card [nbSpinner]="true"
    nbSpinnerSize="tiny"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="small"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="medium"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="large"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>

<nb-card [nbSpinner]="true"
    nbSpinnerSize="giant"
    nbSpinnerStatus="primary">
    <nb-card-body>
        Some card content.
    </nb-card-body>
</nb-card>
```

In a tab whose content loads when it's opened:

### Example: Spinner in tabs

`spinner/spinner-tabs.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbSpinnerDirective, NbTabComponent, NbTabsetComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-tabs',
    templateUrl: './spinner-tabs.component.html',
    styles: `
    :host nb-tab {
      min-height: 6rem;
      padding: 1.25rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent, NbSpinnerDirective]
})
export class SpinnerTabsComponent {
    readonly loading = signal(false)

    // Each tab's content loads when it's opened.
    load() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 1500)
    }
}
```

`spinner/spinner-tabs.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-tabset fullWidth
            (tabChange)="load()">
            <nb-tab tabTitle="Activity"
                [nbSpinner]="loading()">
                @if (!loading()) {
                <p>Alex Smith shared the budget with the design team on Monday.</p>
                }
            </nb-tab>
            <nb-tab tabTitle="Comments"
                [nbSpinner]="loading()">
                @if (!loading()) {
                <p>Jane Doe: the March figures look right to me.</p>
                }
            </nb-tab>
        </nb-tabset>
    </nb-card-body>
</nb-card>
```

### Inputs

- `nbSpinner`: `boolean` — Whether the spinner shows.
- `nbSpinnerMessage`: `string` — A message beside the spinner; none by default, unlike `nb-spinner` on its own.
- `nbSpinnerSize`: `NbComponentSize | undefined` — `tiny`, `small`, `medium`, `large` or `giant`. Unset, the size of the control it's on, e.g. a button, or the app's default.
- `nbSpinnerStatus`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.

## NbSpinnerComponent

A spinner with a message, "Loading..." by default; a `status` region, so assistive technologies announce it.
`nbSpinner` places one over an element while it loads.

Unset, its `size` fits the button, button toggle, split button or action it's on or in, at that control's size;
elsewhere it's the app's default (`provideNbComponentDefaults`): `spinner.size`, then the controls' size, as a
platform look sets it, or `medium`.

### Inputs

- `message`: `string` — The message beside the spinner: "Loading..." when unset, none when empty.
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium`, `large` or `giant`. Unset, the size of the control it's on, e.g. a button, or the app's default.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.

### Properties

- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the control's it's on, the app's default, or 'medium'.

### Theme variables

- `spinner-text-color`: `#222b45`, following `text-basic-color`
- `spinner-text-font-family`: `Inter, sans-serif`, following `text-button-font-family`
- `spinner-text-font-size`: `0.875rem`, following `text-button-medium-font-size`
- `spinner-text-font-weight`: `700`, following `text-button-font-weight`
- `spinner-text-line-height`: `1rem`, following `text-button-medium-line-height`
- `spinner-basic-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spinner-basic-circle-filled-color`: `#8f9bb3`, following `text-hint-color`
- `spinner-basic-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-primary-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spinner-primary-circle-filled-color`: `#3469d1`, following `color-primary-default`
- `spinner-primary-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-info-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spinner-info-circle-filled-color`: `#0095ff`, following `color-info-default`
- `spinner-info-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-success-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spinner-success-circle-filled-color`: `#03ce86`, following `color-success-default`
- `spinner-success-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-warning-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spinner-warning-circle-filled-color`: `#ffaa00`, following `color-warning-default`
- `spinner-warning-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-danger-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spinner-danger-circle-filled-color`: `#ff3d71`, following `color-danger-default`
- `spinner-danger-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-control-background-color`: `rgba(255, 255, 255, 0.16)`, following `color-basic-control-transparent-200`
- `spinner-control-circle-filled-color`: `#ffffff`, following `color-control-default`
- `spinner-control-circle-empty-color`: `rgba(0, 0, 0, 0)`
- `spinner-height-tiny`: `1rem`
- `spinner-height-small`: `1.25rem`
- `spinner-height-medium`: `1.5rem`
- `spinner-height-large`: `1.75rem`
- `spinner-height-giant`: `2rem`

This page on the web: https://liquid-js.github.io/lyra/components/more/spinner/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
