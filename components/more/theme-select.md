# Theme Select

## NbThemeSelectComponent

A select of the app's themes, which the user's choice changes and, with `preferences`, keeps:

```ts
provideNbTheme({
  name: 'default',
  themes: [
    { name: 'default', scheme: 'light' },
    { name: 'dark', scheme: 'dark' },
  ],
  preferences: true,
})
```

```html
<nb-theme-select />
```

### Example: Showcase

`theme-select/theme-select-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbContentSizeSwitcherComponent,
    NbThemeSelectComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-theme-select-showcase',
    template: `
    <nb-card>
      <nb-card-body class="preferences">
        <nb-theme-select />
        <nb-content-size-switcher />
      </nb-card-body>
    </nb-card>
  `,
    styles: `
    .preferences {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      align-content: flex-start;
      gap: 1rem;
      min-height: 20rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbThemeSelectComponent, NbContentSizeSwitcherComponent]
})
export class ThemeSelectShowcaseComponent {}
```

It offers the themes the app declares in `provideNbTheme`, named with their `label`, and "System": the declared
theme that fits the system's colour scheme and contrast, which it follows as they change, and which is the theme
until the user picks one. A high-contrast theme (`contrast: 'more'`) is picked when the system asks for more
contrast. With `preferences`, the choice is kept in `NB_PREFERENCE_STORAGE`, `localStorage` by default; provide
your own, e.g. to keep it in the user's profile:

```ts
{
  provide: NB_PREFERENCE_STORAGE,
  useValue: { get: (key) => profile.get(key), set: (key, value) => profile.set(key, value) },
}
```

`NbThemeService` has the same in code: `theme()`, `themePreference()` and `setThemePreference()`.
`nb-content-size-switcher` sets how large the content is the same way.

### Inputs

- `size`: `NbComponentSize` — Select size: `tiny`, `small`, `medium`, `large` or `giant`; by default, the selects' (`medium` unless set).
- `status`: `NbComponentOrCustomStatus` — The select's status, `basic` by default.

## NbContentSizeSwitcherComponent

A compact switcher of how large the content is: a button for each size, with an "A" in that size. It scales the
root font size, so everything sized in `rem`, Lyra and the app, follows: small (87.5%), medium (the browser's
size), large (112.5%) and larger (125%). With `preferences` in `provideNbTheme`, the choice is kept like the
theme's; `NbThemeService` has the same in code: `contentSize()` and `setContentSize()`.

```html
<nb-content-size-switcher />
```

### Inputs

- `size`: `NbComponentSize` — Button size: `tiny`, `small`, `medium`, `large` or `giant`; by default, the button groups' (`medium` unless set), so it's as tall as a theme select beside it.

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

This page on the web: https://liquid-js.github.io/lyra/components/more/theme-select/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
