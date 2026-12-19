# ThemeService

## NbThemeService

Keeps the theme shown, which `nb-layout` puts on the body as `nb-theme-<name>`, and gives its JS variables; it also
tells which media breakpoint the window's width is in, and relays classes to add to `nb-layout`.

It keeps the user's theme and content size too: `setThemePreference` takes a theme's name, or `system` for the
declared theme that fits the system's colour scheme and contrast, which it follows as they change, and
`setContentSize` scales the root font size. With `preferences` on, both are saved in `NB_PREFERENCE_STORAGE` and
restored; `nb-theme-select` and `nb-content-size-switcher` offer them.

### Properties

- `breakpoint`: `Signal<NbMediaBreakpoint | undefined>` — The media breakpoint the window's width is in, e.g. `md` from 768 px, as `nb-layout` measures it; until it does, e.g. on the server, none. Its `width` is where it starts, not the window's width. For what changes with the window's size in code, e.g. how many items a header shows; `*nbShownBelow` and `*nbShownAbove` show or hide markup.
- `contentSize`: `WritableSignal<NbContentSize>` — How large the content is.
- `theme`: `WritableSignal<string>` — The theme shown.
- `themePreference`: `WritableSignal<string>` — The user's theme: a theme's name, or `system` for the declared theme that fits the system's preferences, which it is when the app declares its themes and the user chose none.
- `themes`: `NbThemeDescription[]` — The app's declared themes.

### Methods

- `appendLayoutClass(className: string): void` — Adds a class to the `nb-layout` element.
- `changeTheme(name: string): void` — Shows a theme by name, without touching the user's preference; `setThemePreference` keeps the choice.
- `changeWindowWidth(width: number): void` — Called by `nb-layout` with the window's width, which `breakpoint` and `onMediaQueryChange` follow.
- `getJsTheme(): Observable<NbJSThemeOptions>` — The current theme's JS variables (colours, paddings…), and each theme's as the theme changes.
- `onAppendLayoutClass(): Observable<string>` — The classes `appendLayoutClass` adds, which `nb-layout` applies.
- `onMediaQueryChange(): Observable<NbMediaBreakpoint[]>` — Emits when the window's width enters another media breakpoint, as the previous breakpoint and the current one; the first emission's previous breakpoint is `unknown`. `breakpoint` is the current one as a signal. ```ts [{ name: 'xs', width: 0 }, { name: 'md', width: 768 }] // change from `xs` to `md` ```
- `onRemoveLayoutClass(): Observable<string>` — The classes `removeLayoutClass` removes, which `nb-layout` applies.
- `onThemeChange(): Observable<NbThemeChange>` — Emits the theme shown and the one before it, starting with the current theme.
- `removeLayoutClass(className: string): void` — Removes a class from the `nb-layout` element.
- `setContentSize(size: NbContentSize): void` — Sets how large the content is, and keeps it.
- `setThemePreference(preference: string): void` — Shows a theme by the user's choice, or with `system` the one that fits the system's preferences, and keeps it.
- `systemTheme(): string` — The declared theme that fits the system's colour scheme and contrast: a high-contrast theme only when more contrast is asked for; the starting theme without declared themes.

This page on the web: https://liquid-js.github.io/lyra/theme/services/themeservice/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
