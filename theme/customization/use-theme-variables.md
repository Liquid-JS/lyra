# Use Theme Variable

The `nb-theme` Sass function gives a theme variable as its CSS custom property: `nb-theme(border-radius)` is
`var(--border-radius)`, so the style follows the theme the element is in.

* * *

## Import Theme

In your `*.component.scss`, use Lyra's theming by its package name, which works from any folder. The themes your
`themes.scss` registers in [Enable Customizable Theme](https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md) aren't needed here:
`nb-theme()` only names the variable, and each theme sets its values.

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;
```

* * *

## Access Variable

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;

:host {
  background: nb-theme(background-basic-color-1);
}
```

The variables are listed under [Default Theme Variables](https://liquid-js.github.io/lyra/theme/built-in-themes/default-theme.md).

* * *

## Where They Are

A theme sets its variables on its class, `nb-theme-<name>`, which `nb-layout` puts on the `body`: everything in the
body can use them, but not `:root` or `html`, which are outside it. Variables of your own that follow the theme's go on
the `body`, or in your components:

```scss
body {
  --app-paper: var(--color-basic-200);
}
```

* * *

## Multiple Runtime Themes

The styles read [CSS custom properties](https://liquid-js.github.io/lyra/theme/customization/css-custom-properties.md), so with
[Multiple Runtime Themes](https://liquid-js.github.io/lyra/theme/customization/enable-multiple-runtime-themes.md) they follow whichever theme is active,
with nothing more to do. `nb-install-component` puts its content in the component's `:host`:

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;

@include nb-install-component {
  background: nb-theme(background-basic-color-1);
}
```

## Related Articles

-   [Style Other Elements](https://liquid-js.github.io/lyra/theme/customization/style-other-elements.md)
-   [Design System Theme](https://liquid-js.github.io/lyra/theme/design-system/design-system-theme.md)
-   [Enable Customizable Theme](https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md)
-   [Create Custom Theme](https://liquid-js.github.io/lyra/theme/customization/create-custom-theme.md)

This page on the web: https://liquid-js.github.io/lyra/theme/customization/use-theme-variables/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
