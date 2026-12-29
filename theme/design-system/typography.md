# Lyra Typography

Typography is part of the design system: fonts, text colours and text styles are theme variables.

## Font Family

-   **font-family-primary** - all text on the page
-   **font-family-secondary** - headings (`<h1>` to `<h6>`) and the display style
-   **font-family-mono** - code (`<code>`, `<kbd>`, `<samp>`, `<pre>`), and text that reads like it, e.g. an asset tag

The first two are `Inter, sans-serif` by default, the third the system's monospace font; load the fonts in your app, as
Lyra ships none.

* * *

## Colors

Text colours are theme variables, each also a CSS class:

-   **text-basic-color** (`.text-basic`) - main text colour, on basic backgrounds: cards, sidebars, headers
-   **text-heading-color** - headings (`<h1>` to `<h6>`, `.h1` to `.h6`), the basic text colour unless a theme sets
    its own
-   **text-alternate-color** (`.text-alternate`) - on alternate backgrounds: coloured headers and sidebars
-   **text-control-color** (`.text-control`) - on status backgrounds (`primary`, `success`, etc): filled buttons, selects
-   **text-disabled-color** (`.text-disabled`) - disabled text
-   **text-hint-color** (`.text-hint`) - secondary text: captions, placeholders
-   **text-label-color** - labels (`.label`, and `nbLabel`'s), the hint colour unless a theme sets its own
-   **text-primary-color**, **text-success-color**, **text-info-color**, **text-warning-color**,
    **text-danger-color** (`.text-primary` to `.text-danger`) - text in a status's colour

* * *

## Text Styles

There are 16 text styles, each a combination of `font-size`, `font-weight`, `line-height` and `font-family`:

-   **display** style, larger than the headings, e.g. a landing page's title: its variables, `text-display-*`, in your
    own CSS
-   **6 heading** styles, used by `<h1>`-`<h6>`, also available as `.h1` to `.h6`
-   **2 subtitle** styles, the text of most controls (inputs, menus, etc), `.subtitle` and `.subtitle-2`
-   **2 paragraph** styles for regular text and `<p>`, `.paragraph` and `.paragraph-2`
-   **2 caption** styles for smaller text like tooltips and input captions, `.caption` and `.caption-2`
-   **label** style, used by `<label>`, `.label`
-   **code** style, in the third typeface, used by `<pre>`, also available as `.code`, e.g. for times in a mono face;
    `<code>`, `<kbd>` and `<samp>` take its font in their text's size
-   **button** text style, used by buttons

The classes are global, as are the text colours' above: a class of your app's own with one of their names, e.g.
`.label` for a chart's labels, takes that style too, so name yours apart, e.g. `.note-label`.

* * *

## Apply text styles classes and properties

```html
<input type="email" name="email" />
<span class="caption-2 text-hint">Work email address</span>
```

In Sass, read the variables with `nb-theme()`:

```scss
.my-text {
  font-family: nb-theme(font-family-primary);
  color: nb-theme(text-basic-color);
}
```

In CSS, read them as custom properties, e.g. the display style:

```css
.hero-title {
  font-family: var(--text-display-font-family);
  font-size: var(--text-display-font-size);
  font-weight: var(--text-display-font-weight);
  line-height: var(--text-display-line-height);
}
```

* * *

## Customize Typography styles

Every text style and colour is a [theme](https://liquid-js.github.io/lyra/theme/design-system/design-system-theme.md) variable, so a custom theme changes
them, e.g. the caption style:

```scss
text-caption-font-family: font-family-primary,
text-caption-font-size: 0.75rem,
text-caption-font-weight: 400,
text-caption-line-height: 1rem,
```

The typography variables are listed on the [Default Theme Variables](https://liquid-js.github.io/lyra/theme/built-in-themes/default-theme.md) page.

### Which components use which style

The components' text follows the text styles, so a type scale of your own, e.g. a desktop app's smaller, regular-weight
text, is a few variables, not one per component:

-   **subtitle**: medium and large fields, selects and options, card and accordion headers, calendars
-   **subtitle-2**: menus, list item titles, medium and small checkboxes, radios and toggles, small fields and selects
-   **paragraph**: page text, cards, lists, popovers, the header, footer and sidebar, tab panels
-   **paragraph-2**: list item descriptions, breadcrumbs, pagination, notifications
-   **caption** and **caption-2**: tooltips, validation messages, slider labels, the tiny sizes of controls
-   **button**: buttons and button groups, by size (`text-button-medium-font-size`), and their weight
    (`text-button-font-weight`)

E.g. 13px text of regular weight in the medium controls, menus and lists:

```scss
text-paragraph-font-size: 0.8125rem,
text-subtitle-font-size: 0.8125rem,
text-subtitle-font-weight: 400,
text-subtitle-2-font-weight: 400,
text-button-medium-font-size: 0.8125rem,
text-button-font-weight: 400,
```

A component's page lists its own variables and the style each follows, to change one component alone. To make the
whole interface smaller or larger, spacing too, change the root font size, as Lyra's sizes are in `rem`:
`html { font-size: 87.5%; }` keeps it relative to the size the user chose in their browser.

* * *

## Related Articles

-   [Enable Theme Customization](https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md)
-   [Create Custom Theme](https://liquid-js.github.io/lyra/theme/customization/create-custom-theme.md)
-   [Default Theme Variables](https://liquid-js.github.io/lyra/theme/built-in-themes/default-theme.md)
-   [Use Theme Variables](https://liquid-js.github.io/lyra/theme/customization/use-theme-variables.md)

This page on the web: https://liquid-js.github.io/lyra/theme/design-system/typography/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
