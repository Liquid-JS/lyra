# CSS Custom Properties

Lyra's themes are CSS custom properties. Each installed theme writes its variables once, on its `.nb-theme-<name>`
class, and the components read them with `var()`, so they follow whichever theme an element is in:

```css
.nb-theme-default {
  --color-basic-800: #222b45;
  --text-basic-color: var(--color-basic-800);
  --border-radius: 0.25rem;
  --button-semi-round-border-radius: calc(var(--border-radius) * 3);
}
```

`NbThemeService` puts the theme's class on the `body`. Changing the theme swaps the class, so the whole app takes the
other theme's variables at once, without loading more CSS or reloading the page.

With several themes enabled, the variables they have alike, such as the components' colours that follow a status's,
are written once, for all of them, and each theme's own values after.

* * *

## Use them in your styles

`nb-theme()` gives a variable's `var()`:

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;

.summary {
  background-color: nb-theme(background-basic-color-2);
  border-radius: nb-theme(border-radius);
}
```

In plain CSS, use the variables directly: `background-color: var(--background-basic-color-2)`.

* * *

## Change them at run time

A variable can be set anywhere CSS can, and everything that refers to it follows, e.g. a corner radius:

```css
.nb-theme-default {
  --border-radius: 0.5rem;
}
```

Variables that refer to other ones follow them too: the semi-round shapes above are three times `--border-radius`, so
they round off with it. The [Theme Editor](https://liquid-js.github.io/lyra/theme/theme-editor.md) works this way, and exports a theme's changes as CSS.

Give a length its unit, even a zero: `--toggle-border-width: 0px`, not `0`. Components work out sizes from these
variables in `calc()`, where a bare `0` is a number rather than a length, so the whole rule stops applying, e.g. a
switch's knob stays at the start. A theme's Sass map adds the unit itself.

* * *

## Motion

How the components move is in variables too, so an app changes the values rather than overriding Lyra's animations:

-   `state-transition-duration` and `state-transition-timing-function`: a change of state, e.g. a button's colours
    under the pointer, pressed or selected.
-   `overlay-enter-animation-duration`, `overlay-leave-animation-duration`, their `-timing-function`s and
    `overlay-hidden-transform`: lists, pickers, popovers and context menus opening and closing, and
    `overlay-backdrop-transition-duration`, the backdrop under them and under dialogs.
-   The same for `dialog-*`, `dialog-sheet-*`, `tooltip-*` and `toastr-*`, and the slides of a segmented button
    group's thumb and a tabset's sliding underline.

A duration of `0` stops that motion, e.g. for an animation of the app's own, which Lyra's never replaces or restarts.
Set them on an element to change one component, e.g. `nb-context-menu { --overlay-enter-animation-duration: 0s; }`.

The app's own transitions can follow the same values, so they change with the theme:

```css
.summary {
  transition: background-color var(--state-transition-duration) var(--state-transition-timing-function);
}

@media (prefers-reduced-motion: reduce) {
  .summary-panel {
    animation: none;
  }
}
```

With reduced motion, overlays, dialogs, sheets and toasts appear and go at once, and thumbs and underlines move
without sliding; colour changes stay. The app's own animations follow the user's setting with the
`prefers-reduced-motion` media query, as above.

* * *

## Related Articles

-   [Use Theme Variables](https://liquid-js.github.io/lyra/theme/customization/use-theme-variables.md)
-   [Override Component Styles](https://liquid-js.github.io/lyra/theme/customization/override-component-styles.md)
-   [Create Custom Theme](https://liquid-js.github.io/lyra/theme/customization/create-custom-theme.md)
-   [Multiple Runtime Themes](https://liquid-js.github.io/lyra/theme/customization/enable-multiple-runtime-themes.md)

This page on the web: https://liquid-js.github.io/lyra/theme/customization/css-custom-properties/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
