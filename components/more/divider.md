# Divider

## NbDividerComponent

A line that separates content: sections of a page or a card, or items in a row.

```html
<nb-divider />
```

### Example: Showcase

`divider/divider-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbDividerComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-divider-showcase',
    templateUrl: './divider-showcase.component.html',
    styles: `
    .sign-in {
      display: flex;
      flex-direction: column;
      max-width: 20rem;
      margin-block: 1.5rem;
    }

    .links {
      display: flex;
      align-items: center;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbDividerComponent]
})
export class DividerShowcaseComponent {}
```

`divider/divider-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <p>Your plan renews on 1 March.</p>
        <nb-divider />
        <p>Invoices are sent to jane.doe&#64;example.com.</p>

        <div class="sign-in">
            <button nbButton
                status="primary">Sign in with email</button>
            <nb-divider>or</nb-divider>
            <button nbButton
                status="primary"
                outline>Sign in with a passkey</button>
        </div>

        <nav class="links">
            <a href="#">Home</a>
            <nb-divider vertical />
            <a href="#">Pricing</a>
            <nb-divider vertical />
            <a href="#">Help</a>
        </nav>
    </nb-card-body>
</nb-card>
```

Its content sits in the middle of the line, e.g. "or" between two ways to sign in:

```html
<nb-divider>or</nb-divider>
```

A `vertical` divider separates items in a row: in a flex row it is as tall as the row, and in a line of text as
tall as the text.

```html
<nav class="links">Home <nb-divider vertical /> Pricing <nb-divider vertical /> Help</nav>
```

It's a `separator` for assistive technologies, which skip its content. A plain `<hr>` gets the same line.

### Inputs

- `vertical`: `boolean` — Whether the line is vertical, between items in a row.

### Theme variables

- `divider-margin`: `1rem,0`
- `divider-vertical-margin`: `0,0.75rem`
- `divider-content-gap`: `1rem`
- `divider-content-text-color`: `#8f9bb3`, following `text-hint-color`
- `divider-content-text-font-family`: `Inter, sans-serif`, following `text-caption-font-family`
- `divider-content-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `divider-content-text-font-weight`: `400`, following `text-caption-font-weight`
- `divider-content-text-line-height`: `1rem`, following `text-caption-line-height`

This page on the web: https://liquid-js.github.io/lyra/components/more/divider/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
