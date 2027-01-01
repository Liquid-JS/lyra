# Progress Bar

## NbProgressBarComponent

Shows how far something has progressed, as a bar, a thin line or a ring.

```html
<nb-progress-bar [value]="50"></nb-progress-bar>
```
### Installation

Import `NbProgressBarComponent` into your standalone component:
```ts
@Component({
  imports: [NbProgressBarComponent],
})
export class PageComponent { }
```

### Usage

`value` is a percentage, 0 to 100. It's a `progressbar` for assistive technologies, with its value; name it with
`aria-label` or `aria-labelledby`. Bind a changing name as `[aria-label]`: the progress bar writes the attribute
itself, over one set with `[attr.aria-label]`.

```html
<nb-progress-bar [value]="uploaded" aria-label="Upload" />
```

### Example: Progress bar

`progress-bar/progress-bar-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbProgressBarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-showcase',
    templateUrl: './progress-bar-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbProgressBarComponent]
})
export class ProgressBarShowcaseComponent {}
```

`progress-bar/progress-bar-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-progress-bar [value]="40" />
    </nb-card-body>
</nb-card>
```

`status` colours it:

### Example: Progress bar status

`progress-bar/progress-bar-status.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbProgressBarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-status',
    templateUrl: './progress-bar-status.component.html',
    styleUrls: ['./progress-bar-status.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbProgressBarComponent]
})
export class ProgressBarStatusComponent {}
```

`progress-bar/progress-bar-status.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-progress-bar [value]="20"
            status="basic">basic</nb-progress-bar>
        <nb-progress-bar [value]="30"
            status="primary">primary</nb-progress-bar>
        <nb-progress-bar [value]="50"
            status="info">info</nb-progress-bar>
        <nb-progress-bar [value]="60"
            status="success">success</nb-progress-bar>
        <nb-progress-bar [value]="70"
            status="warning">warning</nb-progress-bar>
        <nb-progress-bar [value]="80"
            status="danger">danger</nb-progress-bar>
        <div class="control-status-example">
            <nb-progress-bar [value]="90"
                status="control">control</nb-progress-bar>
        </div>
    </nb-card-body>
</nb-card>
```

`progress-bar/progress-bar-status.component.scss`:

```scss
nb-progress-bar ~ nb-progress-bar {
    margin-top: 1rem;
}

.control-status-example {
    margin-top: 1rem;
}
```

`size` sets its height and font size. Unset, it's the app's default size (`provideNbComponentDefaults`), as for the
controls, so a progress bar sits with the buttons and fields beside it, e.g. `small` in the Windows look:

### Example: Progress bar size

`progress-bar/progress-bar-size.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbProgressBarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-size',
    templateUrl: './progress-bar-size.component.html',
    styles: [
        `
      nb-progress-bar ~ nb-progress-bar {
        margin-top: 1rem;
      }
    `
    ],
    imports: [NbCardComponent, NbCardBodyComponent, NbProgressBarComponent]
})
export class ProgressBarSizeComponent {}
```

`progress-bar/progress-bar-size.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-progress-bar [value]="20"
            size="tiny">tiny</nb-progress-bar>
        <nb-progress-bar [value]="40"
            size="small">small</nb-progress-bar>
        <nb-progress-bar [value]="60">medium</nb-progress-bar>
        <nb-progress-bar [value]="80"
            size="large">large</nb-progress-bar>
        <nb-progress-bar [value]="100"
            size="giant">giant</nb-progress-bar>
    </nb-card-body>
</nb-card>
```

`displayValue` shows the value in the bar; content shows custom text instead:

### Example: Progress bar value

`progress-bar/progress-bar-value.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbProgressBarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-value',
    templateUrl: './progress-bar-value.component.html',
    styles: [
        `
      nb-progress-bar ~ nb-progress-bar {
        margin-top: 1rem;
      }
    `
    ],
    imports: [NbCardComponent, NbCardBodyComponent, NbProgressBarComponent]
})
export class ProgressBarValueComponent {}
```

`progress-bar/progress-bar-value.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-progress-bar [value]="40"
            status="primary"
            [displayValue]="true" />
        <nb-progress-bar [value]="60"
            status="primary">Custom value</nb-progress-bar>
    </nb-card-body>
</nb-card>
```

`shape="ring"` draws the progress as a ring, filling clockwise from the top, with the value or custom text in its
middle. A `tiny` ring fits its value only in 7px text: show the value in a label beside it or in a tooltip
instead, or leave it out:

### Example: Progress ring

`progress-bar/progress-bar-ring.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbComponentSize,
    NbProgressBarComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-ring',
    templateUrl: './progress-bar-ring.component.html',
    styles: `
    .rings {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }

    .steps {
      display: flex;
      flex-direction: column;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbProgressBarComponent]
})
export class ProgressBarRingComponent {
    readonly value = signal(40)
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']

    change(by: number) {
        this.value.update((value) => Math.min(100, Math.max(0, value + by)))
    }
}
```

`progress-bar/progress-bar-ring.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="rings">
            @for (size of sizes; track size) {
            <nb-progress-bar shape="ring"
                status="primary"
                [size]="size"
                [value]="value()"
                [displayValue]="size !== 'tiny'"
                [attr.aria-label]="'Upload, ' + size" />
            }
            <nb-progress-bar shape="ring"
                status="success"
                size="giant"
                [value]="40"
                aria-label="Profile">
                <span class="steps"><strong>2 of 5</strong><span class="caption">steps</span></span>
            </nb-progress-bar>
        </div>

        <div class="actions">
            <button nbButton
                size="small"
                (click)="change(-10)">Less</button>
            <button nbButton
                size="small"
                (click)="change(10)">More</button>
        </div>
    </nb-card-body>
</nb-card>
```

The ring's value ends square across it. A theme's `progress-bar-ring-line-cap: round` rounds both ends, as many
platforms draw their rings; at 0 the ring shows no ends. In CSS, set it on the rings it's for, e.g.
`nb-progress-bar { --progress-bar-ring-line-cap: round; }`.

`shape="line"` draws a thin line, as each platform's linear progress indicator is, `progress-bar-<size>-line-thickness`
thick. The value or custom text goes after it, at its end, in the size's type and `progress-bar-ring-text-color`,
with figures of one width and room for "100%", so the line keeps its length as the value changes. Unset, `shape` is
the app's `progressBar.shape` default (`provideNbComponentDefaults`), which each platform look sets to `line`:

### Example: Progress line

`progress-bar/progress-bar-line.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbComponentSize,
    NbProgressBarComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-line',
    templateUrl: './progress-bar-line.component.html',
    styles: `
    .lines {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbProgressBarComponent]
})
export class ProgressBarLineComponent {
    readonly value = signal(40)
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']

    change(by: number) {
        this.value.update((value) => Math.min(100, Math.max(0, value + by)))
    }
}
```

`progress-bar/progress-bar-line.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="lines">
            @for (size of sizes; track size) {
            <nb-progress-bar shape="line"
                status="primary"
                [size]="size"
                [value]="value()"
                displayValue
                [attr.aria-label]="'Upload, ' + size" />
            }
            <nb-progress-bar shape="line"
                status="success"
                [value]="80"
                aria-label="Files">12 of 15</nb-progress-bar>
            <nb-progress-bar shape="line"
                [value]="value()"
                aria-label="Sync" />
        </div>

        <div class="actions">
            <button nbButton
                size="small"
                (click)="change(-10)">Less</button>
            <button nbButton
                size="small"
                (click)="change(10)">More</button>
        </div>
    </nb-card-body>
</nb-card>
```

The filled part animates as the value and the status change:

### Example: Progress bar interactive

`progress-bar/progress-bar-interactive.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbActionsComponent,
    NbActionComponent,
    NbProgressBarComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-interactive',
    templateUrl: './progress-bar-interactive.component.html',
    styles: [
        `
      .container {
        display: flex;
        align-items: center;
      }

      nb-progress-bar {
        flex: 1;
      }
    `
    ],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbActionsComponent,
        NbActionComponent,
        NbProgressBarComponent
    ]
})
export class ProgressBarInteractiveComponent {
    value = 25

    setValue(newValue: number) {
        this.value = Math.min(Math.max(newValue, 0), 100)
    }

    get status() {
        if (this.value <= 25) {
            return 'danger'
        } else if (this.value <= 50) {
            return 'warning'
        } else if (this.value <= 75) {
            return 'info'
        } else {
            return 'success'
        }
    }
}
```

`progress-bar/progress-bar-interactive.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="container">
            <nb-actions size="medium">
                <nb-action icon="minus-outline"
                    (click)="setValue(value - 25)" />
            </nb-actions>
            <nb-progress-bar [value]="value"
                [status]="status"
                [displayValue]="true" />
            <nb-actions size="medium">
                <nb-action icon="plus-outline"
                    (click)="setValue(value + 25)" />
            </nb-actions>
        </div>
    </nb-card-body>
</nb-card>
```

`indeterminate` shows that something is in progress when how far isn't known, as each platform's indeterminate
indicator does: a segment runs along a bar or a line, and an arc turns round a ring. Assistive technologies hear no
value. Use it where content is refreshing in place, e.g. along a table's top while it reloads, and keep the content
shown. A bar shows no text meanwhile; a line shows its custom text after it, and a ring in its middle. When the user
prefers reduced motion, the whole bar, line or ring fades in and out instead:

### Example: Indeterminate progress

`progress-bar/progress-bar-indeterminate.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { NbButtonComponent, NbCardBodyComponent, NbCardComponent, NbProgressBarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-indeterminate',
    templateUrl: './progress-bar-indeterminate.component.html',
    styles: `
    .indicators {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .actions {
      margin-top: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbProgressBarComponent]
})
export class ProgressBarIndeterminateComponent {
    readonly indeterminate = signal(true)
}
```

`progress-bar/progress-bar-indeterminate.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="indicators">
            <nb-progress-bar status="primary"
                [indeterminate]="indeterminate()"
                [value]="60"
                aria-label="Sync" />
            <nb-progress-bar shape="line"
                status="primary"
                [indeterminate]="indeterminate()"
                [value]="60"
                aria-label="Update">Checking…</nb-progress-bar>
            <nb-progress-bar shape="ring"
                status="primary"
                [indeterminate]="indeterminate()"
                [value]="60"
                aria-label="Import" />
        </div>

        <div class="actions">
            <button nbButton
                size="small"
                (click)="indeterminate.set(!indeterminate())">{{ indeterminate() ? 'Show progress' : 'Indeterminate' }}</button>
        </div>
    </nb-card-body>
</nb-card>
```

### Inputs

- `aria-label`: `string | undefined` — Names the progress bar, e.g. "Upload"; "Progress" by default. An `aria-labelledby` names it instead.
- `displayValue`: `boolean` — Shows the value, as a percentage, in the bar, after the line or in the ring's middle; on its own, `displayValue` does.
- `indeterminate`: `boolean` — Shows that something is in progress without saying how far, e.g. while content refreshes in place: a segment runs along the bar or the line, or an arc turns round the ring. `value` and `displayValue` don't show meanwhile.
- `shape`: `NbProgressBarShape | undefined` — The progress bar's shape: `bar`, a bar the value fits in; `line`, a thin line with the value after it; or `ring`, a circle that fills clockwise from the top. Unset, it follows the app's default for progress bars, or `bar`.
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium`, `large` or `giant`: the height, a line's or a ring's thickness, a ring's size, and the font size. Unset, it follows the app's default for progress bars, then the controls' size, as a platform look sets it, or `medium`.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.
- `value`: `number` — The progress in percent, 0 to 100.

### Properties

- `shape`: `WritableSignal<NbProgressBarShape>` — The shape in use: the input's, the app's default, or 'bar'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default for progress bars, the controls' size, or 'medium'.

### Theme variables

- `progress-bar-animation-duration`: `400ms`
- `progress-bar-border-radius`: `0.25rem`, following `border-radius`
- `progress-bar-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `progress-bar-tiny-height`: `1rem`
- `progress-bar-tiny-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `progress-bar-tiny-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `progress-bar-tiny-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `progress-bar-small-height`: `1.25rem`
- `progress-bar-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `progress-bar-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `progress-bar-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `progress-bar-medium-height`: `1.375rem`
- `progress-bar-medium-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `progress-bar-medium-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `progress-bar-medium-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `progress-bar-large-height`: `1.5rem`
- `progress-bar-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `progress-bar-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `progress-bar-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `progress-bar-giant-height`: `1.75rem`
- `progress-bar-giant-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `progress-bar-giant-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `progress-bar-giant-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `progress-bar-basic-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `progress-bar-basic-filled-background-color`: `#e4e9f2`, following `background-basic-color-4`
- `progress-bar-basic-text-color`: `#222b45`, following `text-basic-color`
- `progress-bar-primary-background-color`: `#edf1f7`, following `background-basic-color-3`
- `progress-bar-primary-filled-background-color`: `#3469d1`, following `color-primary-default`
- `progress-bar-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `progress-bar-success-background-color`: `#edf1f7`, following `background-basic-color-3`
- `progress-bar-success-filled-background-color`: `#03ce86`, following `color-success-default`
- `progress-bar-success-text-color`: `#ffffff`, following `text-control-success-color`
- `progress-bar-info-background-color`: `#edf1f7`, following `background-basic-color-3`
- `progress-bar-info-filled-background-color`: `#0095ff`, following `color-info-default`
- `progress-bar-info-text-color`: `#ffffff`, following `text-control-info-color`
- `progress-bar-warning-background-color`: `#edf1f7`, following `background-basic-color-3`
- `progress-bar-warning-filled-background-color`: `#ffaa00`, following `color-warning-default`
- `progress-bar-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `progress-bar-danger-background-color`: `#edf1f7`, following `background-basic-color-3`
- `progress-bar-danger-filled-background-color`: `#ff3d71`, following `color-danger-default`
- `progress-bar-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `progress-bar-control-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-basic-control-transparent-300`
- `progress-bar-control-ring-text-color`: `#ffffff`, following `text-control-color`
- `progress-bar-control-filled-background-color`: `#ffffff`, following `color-control-default`
- `progress-bar-control-text-color`: `#222b45`, following `color-basic-800`
- `progress-bar-ring-text-color`: `#222b45`, following `text-basic-color`
- `progress-bar-ring-line-cap`: `butt`
- `progress-bar-tiny-ring-size`: `2rem`
- `progress-bar-tiny-ring-thickness`: `0.25rem`
- `progress-bar-tiny-ring-text-font-size`: `0.4375rem`
- `progress-bar-small-ring-size`: `2.5rem`
- `progress-bar-small-ring-thickness`: `0.25rem`
- `progress-bar-small-ring-text-font-size`: `0.625rem`
- `progress-bar-medium-ring-size`: `3.5rem`
- `progress-bar-medium-ring-thickness`: `0.375rem`
- `progress-bar-medium-ring-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `progress-bar-large-ring-size`: `4.5rem`
- `progress-bar-large-ring-thickness`: `0.5rem`
- `progress-bar-large-ring-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `progress-bar-giant-ring-size`: `6rem`
- `progress-bar-giant-ring-thickness`: `0.625rem`
- `progress-bar-giant-ring-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `progress-bar-tiny-line-thickness`: `0.125rem`
- `progress-bar-small-line-thickness`: `0.25rem`
- `progress-bar-medium-line-thickness`: `0.375rem`
- `progress-bar-large-line-thickness`: `0.5rem`
- `progress-bar-giant-line-thickness`: `0.625rem`

This page on the web: https://liquid-js.github.io/lyra/components/more/progress-bar/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
