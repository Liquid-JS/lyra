# JSThemesRegistry

## NbJSThemesRegistry

The JS themes' variables, by theme name; `NbThemeService.getJsTheme` gives the current theme's.

It starts with the built-in themes and those `provideNbTheme` adds (`NB_JS_THEMES`), a theme of the same name
merged over the built-in one.

### Methods

- `get(themeName: string): NbJSThemeOptions` — A copy of the theme, with its base's variables merged in; throws when it isn't registered.
- `has(themeName: string): boolean`
- `register(config: NbJSThemeOptions, themeName: string, baseTheme: string): void` — Registers a theme's variables over its base theme's, when the base is registered, replacing a theme of the same name.

This page on the web: https://liquid-js.github.io/lyra/theme/services/jsthemesregistry/
