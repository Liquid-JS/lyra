# Icon

## NbIconComponent

Renders an SVG or font icon from a registered icon pack.

Uses the icons of `@liquid-js/lyr-icons` by default, once they're registered.

### Example: Showcase

`icon/icon-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbIconComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-icon-showcase',
    templateUrl: './icon-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbIconComponent]
})
export class IconShowcaseComponent {

    constructor() { }
}
```

`icon/icon-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-icon icon="heart-outline" />
        <nb-icon icon="star" />
    </nb-card-body>
</nb-card>
```

```html
<nb-icon icon="star"></nb-icon>
```
### Installation

Import `NbIconComponent` into your standalone component:
```ts
@Component({
  imports: [NbIconComponent],
})
export class PageComponent { }
```

By default Lyra comes only with the icons its components use. The rest of its icons ship as a separate package,
`@liquid-js/lyr-icons`:
```sh
npm i @liquid-js/lyr-icons
```
Register it in the application's providers, which makes it the default pack:
```ts
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

bootstrapApplication(AppComponent, { providers: [provideNbTheme(), provideNbIcons()] });
```
All the icons are in the [icon browser](https://liquid-js.github.io/lyra/icons/browse-icons.md); an app's own icons can join the pack, see
[Register Icon Packs](https://liquid-js.github.io/lyra/icons/register-icon-packs.md).

### Usage

`status` colours the icon:
```html
<nb-icon icon="star" status="warning"></nb-icon>
```

### Example: Colored Icons

`icon/icon-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbIconComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-icon-colors',
    templateUrl: './icon-colors.component.html',
    styleUrls: ['./icon-colors.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbIconComponent]
})
export class IconColorsComponent {
}
```

`icon/icon-colors.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-icon icon="heart-outline" />
        <nb-icon icon="heart-outline"
            status="basic" />
        <nb-icon icon="heart-outline"
            status="primary" />
        <nb-icon icon="heart-outline"
            status="info" />
        <nb-icon icon="heart-outline"
            status="success" />
        <nb-icon icon="heart-outline"
            status="warning" />
        <nb-icon icon="heart-outline"
            status="danger" />
        <div class="control-status-example">
            <nb-icon icon="heart-outline"
                status="control" />
        </div>
    </nb-card-body>
</nb-card>
```

`icon/icon-colors.component.scss`:

```scss
.control-status-example {
    padding: 0.25rem;
    margin: 0.25rem;
}
```

`pack` takes the icon from a pack other than the default one:
```html
<nb-icon icon="star" pack="font-awesome"></nb-icon>
```
An SVG pack's icon that isn't there shows nothing; in dev mode the console names it, once, with its pack and any
other pack that has it.

`iconStyle` draws the icon in another style where its pack has it, e.g. filled for a selected item; `null` draws it
as named, whatever the app's `iconStyle` default:
```html
<nb-icon icon="star-outline" iconStyle="filled"></nb-icon>
```

`options` passes settings the icon pack supports, if any:

```html
<nb-icon icon="star" [options]="{ animation: { type: 'zoom' } }"></nb-icon>
```

The icons animate with `zoom`, `pulse`, `shake` or `flip`; `infinite: true` repeats it, and `hover: false` plays it
right away instead of on hover:

```html
<nb-icon icon="heart-outline" [options]="{ animation: { type: 'pulse', infinite: true, hover: false } }"></nb-icon>
```

A font icon's name or character, e.g. a ligature font's `edit`, is hidden from screen readers, so it doesn't join the
name of the button or item the icon is in. An icon that means something on its own takes a label, e.g.
`role="img" aria-label="Overdue"`.

### Inputs

- `icon`: `string` — The icon's name in its pack.
- `iconStyle`: `NbIconStyle | null` — Draws the icon in a style, `outline` or `filled`, where its pack has the icon in both, e.g. `star-outline` as `star` with `filled`. A pack names its styles as Lyra's does, or by its own `styledName` (see `NbIconPackParams`). Unset, the icon takes its config's `iconStyle`, then the app's `iconStyle` (`NbComponentDefaults`); `null` draws it as named whatever those are. Menus and tabs draw a selected item's icon in the `selectedIconStyle` default this way, and its own `selectedIcon` with `null`.
- `options`: `NbIconOptions` — Settings the icon pack supports, e.g. an animation.
- `pack`: `string` — The pack to take the icon from; the default pack when unset. Throws when no pack is registered as the default.
- `status`: `NbComponentOrCustomStatus` — Colours the icon with a status colour.

### Theme variables

- `icon-font-size`: `1.25rem`
- `icon-line-height`: `1`
- `icon-width`: `1em`
- `icon-height`: `1em`
- `icon-svg-vertical-align`: `top`
- `icon-basic-color`: `#8f9bb3`, following `text-hint-color`
- `icon-primary-color`: `#3469d1`, following `color-primary-default`
- `icon-info-color`: `#0095ff`, following `color-info-default`
- `icon-success-color`: `#03ce86`, following `color-success-default`
- `icon-warning-color`: `#ffaa00`, following `color-warning-default`
- `icon-danger-color`: `#ff3d71`, following `color-danger-default`
- `icon-control-color`: `#ffffff`, following `color-basic-100`

## NbIconLibraries

Registers icon packs for `nb-icon`, and looks icons up in them.

The `essentials` pack, with the icons Lyra's components use, is registered from the start; an app's own packs need
registering, and `setDefaultPack` names the one `nb-icon` uses when `pack` is unset.

An SVG pack's icon may be a loader (`() => import('./icons/vegan')`), which loads it the first time it's looked up:
until then the look-up finds nothing, and `nb-icon` shows it once it arrives. A server-rendered page waits for the
icons it shows, and hands them to the browser with the page, so they show there without loading again.

### Methods

- `getFontIcon(name: string, pack: string): NbIconDefinition` — An icon of a font pack (the default one when `pack` is unset). A font pack holds no icons, so any name gives one. Throws when the pack isn't registered or isn't a font pack.
- `getIcon(name: string, pack: string, style: NbIconStyle): NbIconDefinition | undefined` — An icon of a pack of either type, as `getSvgIcon` and `getFontIcon` give it.
  - `style`: the style to use where the pack has the icon in both, see `NbComponentDefaults.iconStyle`
- `getPack(name: string): NbIconPack | undefined`
- `getSvgIcon(name: string, pack: string): NbIconDefinition | undefined` — An icon of an SVG pack (the default one when `pack` is unset), or `undefined` when the pack doesn't have it. Throws when the pack isn't registered or isn't an SVG pack.
- `registerFontPack(name: string, params: NbFontIconPackParams): void` — Registers a font pack, or replaces the one of that name. A font icon is drawn by its classes (`packClass` and the name, with `iconClassPrefix`), with the name as its content when the font uses ligatures.
- `registerSvgIconDefaults(name: string, icons: NbIcons): void` — Adds icons to a registered SVG pack where it has none of the name, keeping those it has, e.g. an app's own for a library's components, which add their icons to the `essentials` pack this way.
- `registerSvgIcons(name: string, icons: NbIcons, params: NbIconPackParams): void` — Adds icons to an SVG pack, or replaces ones of the same name: `NbIcon`s, or markup the pack makes icons of (whole SVG files, unless the pack says otherwise with `createIcon`). An SVG file can be imported as text with `import vegan from './vegan.svg' with { loader: 'text' };`.
- `registerSvgPack(name: string, icons: NbIcons, params: NbIconPackParams): void` — Registers an SVG pack, or replaces the one of that name; `icons` maps names to `NbIcon`s or markup. Icons that `registerSvgIcons` (or `provideNbSvgIcons`) gave the name before the pack was registered stay in it, over the pack's own of the same name.
- `setDefaultPack(name: string): void` — Makes a registered pack the one icons are taken from when no pack is named; throws when it isn't registered.

This page on the web: https://liquid-js.github.io/lyra/components/more/icon/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
