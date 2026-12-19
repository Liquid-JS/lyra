# Enable Multiple Runtime Themes

Several themes in one app, switched at run time.

<div class="note note-info section-end">
  <div class="note-title">Setup Required</div>
  <div class="note-body">
    This guide assumes you already enabled <a href="https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md">Theme Customization</a> 
    and reviewed <a href="https://liquid-js.github.io/lyra/theme/design-system/design-system-theme.md">Design System Theme</a> rules.
  </div>
</div>

* * *

## Enable Second Theme

Every registered theme is installed, so loading a built-in theme in `themes.scss` is enough to add it. To change its
variables, register it again with your changes, as with the first theme:

```scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  (
    text-basic-color: color-basic-900,
    text-disabled-color: color-basic-600
  ),
  default,
  default
);

$nb-themes: nb-register-theme(
  (
    text-basic-color: color-basic-200,
    text-disabled-color: color-basic-600
  ),
  dark,
  dark
);
```

Each theme's variables are written on its `.nb-theme-<name>` class, and [Change Theme in Runtime](https://liquid-js.github.io/lyra/theme/customization/changing-theme.md)
switches between them.

* * *

## Related Articles

-   [Change Theme in Runtime](https://liquid-js.github.io/lyra/theme/customization/changing-theme.md)
-   [CSS Custom Properties](https://liquid-js.github.io/lyra/theme/customization/css-custom-properties.md)
-   [Create Custom Theme](https://liquid-js.github.io/lyra/theme/customization/create-custom-theme.md)

This page on the web: https://liquid-js.github.io/lyra/theme/customization/enable-multiple-runtime-themes/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
