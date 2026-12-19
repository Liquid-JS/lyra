# Spinner

## NbSpinnerDirective

Covers its host with a spinner while something loads; the host is `aria-busy` meanwhile.

### Example: Spinner Showcase

`spinner/spinner-card.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbSpinnerDirective,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-card',
    templateUrl: './spinner-card.component.html',
    imports: [
        NbCardComponent,
        NbSpinnerDirective,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent
    ]
})
export class SpinnerCardComponent {
    readonly loading = signal(false)

    toggleLoadingAnimation() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 3000)
    }
}
```

`spinner/spinner-card.component.html`:

```html
<nb-card accent="danger"
    [nbSpinner]="loading()"
    nbSpinnerStatus="danger"
    nbSpinnerSize="large"
    nbSpinnerMessage="">
    <nb-card-header>Spinners</nb-card-header>
    <nb-card-body>
        <p>
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases. Originally, nebula was a
            name for any diffuse astronomical object.
        </p>
        <button nbButton
            status="info"
            size="small"
            (click)="toggleLoadingAnimation()">Reload</button>
    </nb-card-body>
</nb-card>
```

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

`nbSpinnerSize` sizes it:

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

On a button:

### Example: Buttons with spinner

`spinner/spinner-button.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbSpinnerDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-button',
    templateUrl: './spinner-button.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbSpinnerDirective]
})
export class SpinnerButtonComponent {
    readonly loading = signal(false)

    toggleLoadingAnimation() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 3000)
    }
}
```

`spinner/spinner-button.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <button [nbSpinner]="loading()"
            nbSpinnerStatus="success"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>

        <button [nbSpinner]="loading()"
            nbSpinnerStatus="warning"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>

        <button [nbSpinner]="loading()"
            nbSpinnerStatus="danger"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>

        <button [nbSpinner]="loading()"
            nbSpinnerStatus="info"
            nbButton
            (click)="toggleLoadingAnimation()">
            Download
        </button>
    </nb-card-body>
</nb-card>
```

Or in tabs:

### Example: Spinner in tabs

`spinner/spinner-tabs.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbTabsetComponent,
    NbTabComponent,
    NbSpinnerDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-tabs',
    templateUrl: './spinner-tabs.component.html',
    styles: [
        `
      :host nb-tab {
        padding: 1.25rem;
      }
    `
    ],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbSpinnerDirective
    ]
})
export class SpinnerTabsComponent {
    readonly loading = signal(false)

    toggleLoadingAnimation() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 20000)
    }
}
```

`spinner/spinner-tabs.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-tabset fullWidth
            (tabChange)="toggleLoadingAnimation()">
            <nb-tab tabTitle="Tab 1"
                [nbSpinner]="loading()"
                nbSpinnerStatus="success"
                nbSpinnerSize="giant">
                <p>
                    A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases. Originally, nebula
                    was a name for any diffuse astronomical object.
                </p>
            </nb-tab>

            <nb-tab tabTitle="Tab 2"
                [nbSpinner]="loading()"
                nbSpinnerStatus="info"
                nbSpinnerSize="giant">
                <p>
                    Lyra's primary goal is to assemble together and connect the most awesome features and libraries
                    creating an efficient ecosystem to speed up and simplify the development.
                </p>
            </nb-tab>
        </nb-tabset>
    </nb-card-body>
</nb-card>
```

### Inputs

- `nbSpinner`: `boolean` — Whether the spinner shows.
- `nbSpinnerMessage`: `string` — A message beside the spinner; none by default, unlike `nb-spinner` on its own.
- `nbSpinnerSize`: `NbComponentSize` — `tiny`, `small`, `medium` (default), `large` or `giant`.
- `nbSpinnerStatus`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.

## NbSpinnerComponent

A spinner with a message, "Loading..." by default; a `status` region, so assistive technologies announce it.
`nbSpinner` places one over an element while it loads.

### Inputs

- `message`: `string` — The message beside the spinner: "Loading..." when unset, none when empty.
- `size`: `NbComponentSize` — `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.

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
