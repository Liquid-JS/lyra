# Page Indicator

## NbPageIndicatorComponent

A row of dots for the pages of a pager, such as slides, onboarding screens or the steps of a form, with the current
page's dot drawn long. The app shows the pages; the dots show and change which one:

```html
<nb-page-indicator [count]="slides.length" [(page)]="page" />
```

### Example: Showcase

`page-indicator/page-indicator-showcase.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent,
    NbPageIndicatorComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-page-indicator-showcase',
    templateUrl: './page-indicator-showcase.component.html',
    styles: `
    nb-card {
      max-width: 24rem;
    }

    .slide {
      min-height: 5rem;
    }

    nb-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbButtonComponent, NbPageIndicatorComponent]
})
export class PageIndicatorShowcaseComponent {
    readonly slides = [
        { title: 'Welcome', text: 'Set up your workspace in a few steps.' },
        { title: 'Invite your team', text: 'Add the people you work with, by email.' },
        { title: 'Connect your tools', text: 'Bring in your calendar and files.' },
        { title: 'All set', text: 'You can change all of this later in Settings.' }
    ]

    readonly page = signal(0)

    move(by: number) {
        this.page.update((page) => Math.min(this.slides.length - 1, Math.max(0, page + by)))
    }
}
```

`page-indicator/page-indicator-showcase.component.html`:

```html
<nb-card>
    @let slide = slides[page()];
    <nb-card-body class="slide"
        aria-live="polite">
        <h3 class="subtitle">{{ slide.title }}</h3>
        <p class="paragraph">{{ slide.text }}</p>
    </nb-card-body>
    <nb-card-footer>
        <button nbButton
            edge="start"
            ghost
            inline
            size="small"
            [disabled]="page() === 0"
            (click)="move(-1)">Back</button>
        <nb-page-indicator [count]="slides.length"
            [(page)]="page" />
        <button nbButton
            edge="end"
            ghost
            inline
            size="small"
            status="primary"
            [disabled]="page() === slides.length - 1"
            (click)="move(1)">Next</button>
    </nb-card-footer>
</nb-card>
```

`page` counts from 0. Each dot is a button, named e.g. "Page 2 of 5", and the current one is `aria-current`; the
group is named "Pages", or by `aria-label`. One dot is in the tab order: arrow keys, Home and End move to another
page, and the focus with it.

### Inputs

- `aria-label`: `string | undefined` — Names the group of dots; "Pages" without it.
- `count`: `string | number` — How many pages there are.
- `page`: `number` — The current page, from 0.
- `status`: `NbComponentOrCustomStatus` — The current dot's colour: `basic`, `primary` (default), `success`, `info`, `warning`, `danger` or `control`.

### Outputs

- `pageChange`: `number` — Emits when `page` changes.

### Methods

- `onKeydown(event: KeyboardEvent, index: number): void`
- `select(index: number): void`

### Theme variables

- `page-indicator-gap`: `0`
- `page-indicator-dot-size`: `0.5rem`
- `page-indicator-dot-padding`: `0 0.5rem`
- `page-indicator-selected-dot-width`: `1.5rem`
- `page-indicator-dot-color`: `rgba(143, 155, 179, 0.4)`, following `color-basic-transparent-500`
- `page-indicator-dot-hover-color`: `rgba(143, 155, 179, 0.48)`, following `color-basic-transparent-600`
- `page-indicator-basic-selected-color`: `#edf1f7`, following `color-basic-default`
- `page-indicator-primary-selected-color`: `#3469d1`, following `color-primary-default`
- `page-indicator-success-selected-color`: `#03ce86`, following `color-success-default`
- `page-indicator-info-selected-color`: `#0095ff`, following `color-info-default`
- `page-indicator-warning-selected-color`: `#ffaa00`, following `color-warning-default`
- `page-indicator-danger-selected-color`: `#ff3d71`, following `color-danger-default`
- `page-indicator-control-selected-color`: `#ffffff`, following `color-control-default`
- `page-indicator-outline-width`: `0.375rem`, following `outline-width`
- `page-indicator-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `page-indicator-animation-duration`: `0.2s`

This page on the web: https://liquid-js.github.io/lyra/components/more/page-indicator/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
