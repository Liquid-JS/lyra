# QR Code

## NbQrCodeComponent

Shows `data` as a QR code, e.g. a link to open on a phone:

```html
<nb-qr-code data="https://liquid-js.github.io/lyra/" />
```

### Example: Showcase

`qr-code/qr-code-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbQrCodeComponent } from '@liquid-js/lyr-extras/qr-code'

@Component({
    selector: 'nb-qr-code-showcase',
    templateUrl: './qr-code-showcase.component.html',
    styleUrls: ['./qr-code-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbQrCodeComponent]
})
export class QrCodeShowcaseComponent {}
```

`qr-code/qr-code-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="scan">
        <nb-qr-code data="https://liquid-js.github.io/lyra/"
            aria-label="Lyra documentation" />
        <p>Scan the code to open the documentation on your phone.</p>
    </nb-card-body>
</nb-card>
```

`qr-code/qr-code-showcase.component.scss`:

```scss
.scan {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

p {
    margin: 0;
}
```

### Installation

Install [`@liquid-js/qr-code-styling`](https://www.npmjs.com/package/@liquid-js/qr-code-styling), which draws the
code, and import `NbQrCodeComponent` from `@liquid-js/lyr-extras/qr-code`:

```bash
npm install @liquid-js/qr-code-styling @liquid-js/qrcode-generator
```

The library loads when the first code shows. The code also renders on the server, e.g. when a page is
prerendered, so it's in the page as an SVG before scripts run; the library's Node build draws it there and needs:

```bash
npm install @xmldom/xmldom
```

The server leaves out a logo set by `options.image`, which the browser then adds.

### Usage

The code is 10rem wide and scales with its width. It's dark on white, which phones read most reliably, also in
dark themes: set `color` and `background-color` to change that, keeping a strong contrast.

Its width includes a blank border two modules wide, which scanners need to find the code: on a page that leaves
room around it, e.g. a ticket's white panel, drop it with `[options]="{ backgroundOptions: { margin: 0 } }"`.

`options` takes the [library's options](https://www.npmjs.com/package/@liquid-js/qr-code-styling), e.g. the dot
shapes, a logo in the middle or a gradient, over the defaults. `download()` saves the code as an SVG or an
image in the colours it shows with:

### Example: Styles and download

`qr-code/qr-code-download.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardActionsComponent
} from '@liquid-js/lyr-core'
import { NbQrCodeComponent, NbQrCodeOptions } from '@liquid-js/lyr-extras/qr-code'

@Component({
    selector: 'nb-qr-code-download',
    templateUrl: './qr-code-download.component.html',
    styleUrls: ['./qr-code-download.component.scss'],
    imports: [NbButtonComponent, NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardActionsComponent, NbQrCodeComponent]
})
export class QrCodeDownloadComponent {
    readonly options: NbQrCodeOptions = {
        dotsOptions: { type: 'rounded' },
        cornersSquareOptions: { type: 'extra-rounded' },
        cornersDotOptions: { type: 'dot' }
    }
}
```

`qr-code/qr-code-download.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-qr-code #code
            data="https://github.com/Liquid-JS/lyra"
            aria-label="Lyra on GitHub"
            [options]="options" />
    </nb-card-body>
    <nb-card-footer>
        <nb-card-actions>
            <button nbButton
                size="small"
                (click)="code.download({ name: 'lyra', extension: 'svg' })">Download SVG</button>
            <button nbButton
                size="small"
                (click)="code.download({ name: 'lyra', extension: 'png' })">Download PNG</button>
        </nb-card-actions>
    </nb-card-footer>
</nb-card>
```

`qr-code/qr-code-download.component.scss`:

```scss
@use "@liquid-js/lyr-core/styles/theming" as *;

// A dark shade keeps the contrast phones need.
nb-qr-code {
    color: nb-theme(color-primary-700);
}
```

It's an image named by `aria-label`, or by its data without one. In the browser the library draws it on a canvas
at twice the screen's pixels, which the browser halves for smooth edges, lined up with the screen's pixels; it's
drawn again when its size or the theme changes.

### Inputs

- `aria-label`: `string | undefined` — Names the image for screen readers; the data by default.
- `data`: `string` — The text the code holds, e.g. a URL.
- `options`: `NbQrCodeOptions` — Options of `@liquid-js/qr-code-styling`, over the defaults.

### Methods

- `download({ name = 'qr-code', extension = 'svg' }: NbQrCodeDownload): Promise<void>` — Saves the code as a file, in the colours it shows with.

This page on the web: https://liquid-js.github.io/lyra/extras/components/qr-code/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
