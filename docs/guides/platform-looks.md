# Platform Looks

A platform look makes a Lyra app feel at home on iOS, Android, macOS, Windows, GNOME or KDE while it stays the same
product. It isn't a copy of the platform's own controls: it uses what the platform's users know (its type, densities,
corners, how its dialogs ask, where its buttons go, how its pages move) and keeps what makes the product its own (its
colour, its display face, its content). The looks come with [`@liquid-js/lyr-native`](https://www.npmjs.com/package/@liquid-js/lyr-native),
one entry point per platform.

The looks are a work in progress; each platform's page says how far its look is.

* * *

## What a look isn't

A look doesn't make a Lyra app a native app, and it isn't a stand-in for the platform's own UI toolkit: SwiftUI and
UIKit, Jetpack Compose, AppKit, WinUI, GTK with libadwaita, or Qt with Kirigami. Know these limits before you choose
it:

-   **The components are Lyra's.** They follow Lyra's design principles and its design, which comes from Eva, on
    every platform. A look changes how they're drawn, not what they are.
-   **They work the way Lyra defines them.** A select in a list row under the iOS look is drawn as a menu picker, but
    it opens, chooses and validates as Lyra's select does. Where a platform's control behaves differently, the Lyra component
    keeps its own behaviour.
-   **There are gaps.** Some platform controls and patterns have no Lyra component, e.g. a stepper, a floating action button or a header bar's view switcher. Some Lyra components
    have no exact platform counterpart. Each look's page lists them under Known gaps.
-   **It isn't pixel-perfect.** A look aims for what the platform's users will recognise. It doesn't copy every size,
    shadow and animation, and it doesn't follow the platform's updates on the day they ship.

What a look gives you is the same app, with the same components, behaviour and code, on every platform, each drawn in
a way that platform's users know. That's worth having if you want one product that works the same everywhere. It
isn't plug and play, though: registering a look doesn't turn an app into a good iOS or Windows app. Plan design time
for each platform you ship on:

-   **Design each platform's screens.** Decide what follows the platform (navigation, dialogs, controls, wording, its
    conventions for buttons and menus) and what stays the product's own (its colour, type and signature parts). The
    [design kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md) is the place to work this out: a design can start from a look's theme, and
    `theme-files.mjs --look` writes a design's theme over a look, as [Design kit in
    code](https://liquid-js.github.io/lyra/docs/guides/design-kit-in-code.md) shows.
-   **Fill the gaps on purpose.** Where the look leaves something out, decide what the app shows instead, and build it
    to match the platform, rather than leaving a web default in a native-looking screen.
-   **Check on the platform.** Look at the app on a real device, or in the platform's own browser engine, next to the
    platform's own apps, in light and dark, and with its accessibility settings.

An app that skips this ends up looking like a cheap imitation of a native app. An app that does it feels right on each
platform and is still clearly the same product.

* * *

## What a look is

A look is a pair of themes, light and dark, and an `NbPlatformLook`, for what a theme can't say:

-   **The themes** set the neutrals, corners, type, densities, control heights, focus, scrims and motion, including
    the page transition. Each has a `look` variable that names its platform, e.g. `look: ios`, so the app knows which
    look the theme shown is. In every size, a checkbox's, radio's or switch's label is in the text of the inputs of
    that size, and the control is the look's medium one a step smaller or larger as Lyra's are, so it sits with the
    inputs and buttons of its size.
-   **Sizes** mean the same in every look, so a screen built in one holds in another. The desktop looks (macOS,
    Windows, GNOME and KDE) take Lyra's heights, 24, 32, 40, 48 and 56px (GNOME's 2px taller, as libadwaita's), and
    put the platform's regular controls at the size they match, which the look makes the components' default: `tiny`
    in the macOS look, `small` in the Windows, GNOME and KDE looks. An app that sets `size` in
    `provideNbComponentDefaults` gets that size in every look, e.g. `medium` for Lyra's 40px controls. iOS and
    Android have their regular controls at `medium`. Progress bars and spinners that set no size take the look's size
    too; a spinner on a button or an action takes that control's size, so it fits it.
-   **Progress bars** are thin lines in every look (`progressBar: { shape: 'line' }`), as each platform's linear
    progress indicator is, with the value or text after the line; each look sets their thickness,
    `progress-bar-<size>-line-thickness`. One that sets no size takes the controls' size, so it draws the platform's
    line, its value in the text of the fields and buttons beside it. `shape="bar"` on one keeps Lyra's bar, which holds
    its value inside.
-   **The look's structure CSS** styles what no theme variable covers, e.g. grouped lists, tab bars, sheets and headers,
    only under the look's themes, so an app can register several looks and switch between them as it runs.
-   **The `NbPlatformLook`** gives the components their defaults (shapes, sizes, appearances), the confirm dialog and
    `ask()` their layout, button order, focus and destructive colour, dialogs and toasts their options (e.g. whether a
    dialog shows by its anchor), context menus how their submenus show, and the icon for each role. It can give other
    defaults on a phone, e.g. sheets for dialogs and context menus whose submenus drill in. A look's submenus reach
    only the menus `nbContextMenu` opens, the split button's included, as platforms open their popup menus' submenus
    in the menu but expand their sidebars' in place: a sidebar's or a page's `nb-menu` opens submenus under their items unless the app
    sets `submenus` on it or in `provideNbMenu`.

The app's own settings always win: its `provideNbComponentDefaults`, `provideNbDialog`, `provideNbConfirmDialog`,
`provideNbToastr` and `provideNbMenu` options, and each component's inputs. With a theme that has no look, e.g. Lyra's own, nothing
changes.

* * *

## The product's identity

Every look takes the same `$brand`, the product's identity:

| Key               | What it is                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| `primary`         | The brand's colour; the look derives its palette with Lyra's palette function. Lyra's blue without it         |
| `display-font`    | A font list for large titles, e.g. `('Fraunces', serif)`; the text font without it                            |
| `display-font-on` | The type roles in the display font, e.g. `(display, heading-1, heading-2)`; the look's choice without it      |
| `text-font`       | A font list for all other text; the platform's system font without it                                         |
| `brand-surfaces`  | The surfaces that carry the brand's colour, e.g. `(header, tab-bar)`; each look's page says which it supports |

The display font goes on the type roles `display-font-on` names, Lyra's `text-<role>-*` ones: `display`,
`heading-1` to `heading-6`, `subtitle`, `subtitle-2`, `paragraph`, `paragraph-2`, `label`, `caption`, `caption-2` and
`button`. Without it, a look puts it where its platform puts a brand's face, `(display, heading-1)` unless its page
says otherwise. The other headings take the text font, and so does what takes their styles, such as the page header's
title, unless the list names their role. A brand's list goes over the look's own choices, and `()` keeps
the display font off every role. A role that isn't one of these fails the build.

* * *

## The brand and the look

The `$brand` keys are the product's, and every look takes them. The rest of a look's theme is the platform's: it sets
hundreds of Lyra's other variables, e.g. neutrals, surfaces, type sizes, paddings and corners, to the platform's
values, and the look's structure CSS reads many of them, e.g. the GNOME look's alert takes its title's size from its
own `gnome-alert-title-font-size`.

An app sets its own values over the look's theme only where they're the product's own, e.g. a corner radius that's
part of its identity:

```scss
@use 'sass:map';

$nb-themes: nb-register-theme(map.merge(ios.nb-ios-theme($brand), (card-border-radius: 1rem)), ios, default);
```

Each value merged this way replaces the look's, wherever the look uses it. So don't carry over a design made on Lyra's
default theme wholesale: its heading sizes, paddings and surfaces are that theme's, and over a look they break the
parts drawn with them. Set the brand, then only the differences the product needs, and check the look's alerts,
lists, headers and dialogs after. Each look's page lists the variables apps most often change and the parts they draw.

* * *

## Restyling a look's parts

A look's structure CSS is scoped by its themes' classes, so its rules are often more specific than an app's plain
ones: a rule like `nb-tag.chip { background: none; }` can lose to the look's or Lyra's, and a longer selector that
wins breaks when the look changes. Restyle a look's parts through the variables they're drawn with instead, as CSS custom properties:

-   **On the theme**, for the whole app: merge them over the look's theme, as above, or set them on the theme's class,
    e.g. `.nb-theme-android { --android-section-title-text-color: var(--text-hint-color); }`.
-   **On an element**, for one part or one area: set them on the part, or on an element around it, e.g.
    `app-filter-chips nb-tag { --tag-outline-basic-background-color: transparent; }`. The part reads the value
    nearest to it, whatever the selectors, so a plain rule is enough. Where the look sets a variable on an element
    of its own, e.g. the Android look's badge variables on the navigation bar, set it on the part itself or on that
    element.

Set the variable the part reads, not one it follows: a variable that follows another is worked out on the theme's
class, so changing the other one lower down doesn't reach it (see [Override Component
Styles](https://liquid-js.github.io/lyra/theme/customization/override-component-styles.md)).

| Part                                        | Its variables                                                                                                                                             |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A list's rows                               | `list-item-padding`, and `list-item-padding-inline`, which wins over its inline part                                                                      |
| Tags and chips                              | `tag-<appearance>-<status>-*`, e.g. `tag-outline-basic-background-color`, `-border-color`, `-text-color` and their `-hover-`, `-active-` and `-selected-` |
| A segmented button group's thumb            | `button-group-segmented-thumb-background-color`, `button-group-segmented-thumb-shadow`; its track, `button-group-segmented-background-color`              |
| A navigation bar's badges                   | the badge's own, e.g. `badge-padding` and `badge-border-radius`; where they sit on the icon, `route-tabset-bar-badge-horizontal-offset` and its kin       |
| A page's title in the layout's header       | `page-header-title-text-*`, on the `nb-page-header-outlet` for every page, or on one page's title heading for that page                                   |
| A sidebar's header and footer               | `sidebar-header-padding`, `sidebar-header-height`, `sidebar-header-divider-*`, `sidebar-footer-padding` and `sidebar-footer-height`, on the `nb-sidebar`  |
| A section's header, `nbSectionHeader`       | the Android look's `android-section-title-*`; the other looks draw it in their text type, e.g. `text-paragraph-*`                                         |
| Parts a look draws that Lyra's themes don't | the look's own variables, named after it, e.g. `android-section-title-*`, `kde-dialog-title-*`; each look's page lists them                               |

A rule of the app's own is still needed for what no variable says, e.g. a check mark before a selected chip, and for
the app's own parts. Write it for the part's element with a class of the app's. Where the look
pads a part itself, e.g. the Android look's dialogs, its rules are as weak as the component's own, so a plain rule
wins; where a rule of the app's still loses, look for the part's variable on the look's page before writing a longer
selector.

A part the app colours itself, e.g. a header in the brand's colour or a dark one, doesn't change its controls: give
them `status="control"`, which draws buttons, route tabs and the like light for a coloured surface in every look.

### A part in the other scheme

A part of a page can show in the look's other scheme, e.g. a dark player on a light page or a light letter on a dark
one: put the theme's class on an element around it, e.g. `<section class="nb-theme-android-dark">`, with the name the
theme is registered under. Everything in it reads that theme's variables, as a page does. Keep to the look's own
themes, as the page's look still draws the part's structure. Menus, dialogs, toasts and other overlays it opens show
in the page's theme, as they open outside it.

* * *

## Setting up

Register the themes of each look the app has, over Lyra's `default` theme for light and its `dark` theme for dark, and
include each look's structure CSS after `nb-install`:

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/globals' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';
@use '@liquid-js/lyr-native/styles/ios';
@use '@liquid-js/lyr-native/styles/android';

$brand: (primary: #0f8b8d, display-font: ('Fraunces', serif));

$nb-themes: nb-register-theme(ios.nb-ios-theme($brand), ios, default);
$nb-themes: nb-register-theme(ios.nb-ios-theme($brand, dark), ios-dark, dark);
$nb-themes: nb-register-theme(android.nb-android-theme($brand), android, default);
$nb-themes: nb-register-theme(android.nb-android-theme($brand, dark), android-dark, dark);

@include nb-install {
  @include nb-theme-global;
}

@include ios.nb-ios-look;
@include android.nb-android-look;
```

Then register the looks, and pick the platform's themes. `detectNbPlatform()` tells the platform: Capacitor's in a
Capacitor app, Electron's in an Electron app, and the browser's otherwise. `nbPlatformThemes()` describes a look's two
themes for `provideNbTheme`, so the system's colour scheme picks light or dark:

```ts
import { provideNbTheme } from '@liquid-js/lyr-core';
import { nbAndroidLook } from '@liquid-js/lyr-native/android';
import { nbIosLook } from '@liquid-js/lyr-native/ios';
import { detectNbPlatform, nbPlatformThemes, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks';

const platform = detectNbPlatform() === 'ios' ? 'ios' : 'android';

bootstrapApplication(AppComponent, {
  providers: [
    provideNbTheme({ name: platform, themes: nbPlatformThemes(platform) }),
    provideNbPlatformLooks(nbIosLook, nbAndroidLook),
  ],
});
```

Themes registered under the app's own names, e.g. `harbor` and `harbor-dark` over the iOS look, are the look's all
the same, as each says its `look`. Give `nbPlatformThemes()` those names, so the system's colour scheme picks between
them:

```ts
provideNbTheme({ name: 'harbor', themes: nbPlatformThemes('ios', { light: 'harbor', dark: 'harbor-dark' }) });
```

`NbPlatformLookService` tells which look is shown, as a signal, e.g. for markup a look's page asks for.

### Linux desktops

A browser can't tell GNOME from KDE, so on Linux `detectNbPlatform()` returns `undefined` unless it's told the
desktop. A wrapper can pass in `XDG_CURRENT_DESKTOP`, e.g. one that an Electron app's preload script exposes:

```ts
// `desktop` is `process.env.XDG_CURRENT_DESKTOP`, e.g. 'ubuntu:GNOME' or 'KDE'.
detectNbPlatform({ linuxDesktop: desktop });
```

* * *

## Icons by role

Icons that mean the same on every platform but look different on each, e.g. back or more, are named by their role
with `nbLookIcon` on an `nb-icon`:

```html
<button nbButton ghost aria-label="Back"><nb-icon nbLookIcon="back" /></button>
```

The roles are `back`, `forward`, `close`, `more`, `menu`, `add`, `edit`, `delete`, `share`, `search`, `settings`,
`disclosure` (a row's chevron), `check`, `expand`, `collapse`, `info`, `warning`, `error`, `calendar`, `person`,
`filter` and `sort`. A look gives each role an icon; without a look, or for a role it leaves out, it's Lyra's own icon
from `@liquid-js/lyr-icons`. A menu's row that goes back from a submenu it drilled into shows the look's `back` icon
too, and Lyra's chevron without a look; a stacked submenu's header shows its item instead. Looks ship only icons with open licences: a look whose icons come from
another pack, e.g. Material Symbols, says on its page how to register it.

* * *

## What's left to the app

A look adapts how the app looks and behaves, not what it does. The app still decides:

-   its navigation: e.g. a tab bar on phones and a sidebar on desktops, with the markup the look's page describes;
-   which surfaces carry the brand, and its content and wording;
-   native features, e.g. haptics, the share sheet or the app's menu bar, which need the wrapper's plugins;
-   window chrome: a look draws no title bar or window controls; see [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md).

* * *

## The looks

-   [iOS](https://liquid-js.github.io/lyra/docs/guides/ios-look.md)
-   [Android](https://liquid-js.github.io/lyra/docs/guides/android-look.md)
-   [macOS](https://liquid-js.github.io/lyra/docs/guides/macos-look.md)
-   [Windows](https://liquid-js.github.io/lyra/docs/guides/windows-look.md)
-   [GNOME](https://liquid-js.github.io/lyra/docs/guides/gnome-look.md)
-   [KDE](https://liquid-js.github.io/lyra/docs/guides/kde-look.md)

## NbPlatformLookService

The look of the theme shown, from the looks `provideNbPlatformLooks` registered: the one its theme's `look` variable
names, e.g. `ios` for a theme from `nb-ios-theme()`. A theme without one, e.g. Lyra's own, shows no look. Switching
themes switches looks, and the defaults the look gives follow; on a phone, a window narrower than the `md`
breakpoint, the look's `phone` defaults apply over its others.

### Properties

- `componentDefaults`: `Signal<NbComponentDefaults>` — The component defaults of the look now, with its close icon for alerts' and toasts' close buttons.
- `confirmDefaults`: `Signal<NbConfirmDialogDefaults>` — The confirm dialog defaults of the look now.
- `defaults`: `Signal<NbPlatformLookDefaults>` — The look's defaults now: its `phone` ones over its others on a phone.
- `dialogDefaults`: `Signal<NbPlatformLookDialogConfig>` — The dialog defaults of the look now.
- `look`: `Signal<NbPlatformLook | undefined>` — The look of the theme shown, if the app registered it.
- `lookName`: `Signal<string | undefined>` — The name the theme shown gives its look, e.g. `ios`; `undefined` for a theme without one, or on the server.
- `menuDefaults`: `Signal<NbBaseMenuConfig>` — The menu defaults of the look now: its context menus' and the icon of a drilled-in menu's row back.
- `phone`: `Signal<boolean>` — Whether the window is a phone's, narrower than the `md` breakpoint, as `nb-layout` measures it.
- `toastrDefaults`: `Signal<NbPlatformLookToastrConfig>` — The toast defaults of the look now.

### Methods

- `refresh(): void` — Reads the theme's look again, for an app that loads its theme's styles after it shows the theme, e.g. a stylesheet it links later: the look is read as the theme changes, from the styles there are then.

## NbLookIconDirective

Shows the icon the current platform look gives a role, e.g. a chevron for `back` on iOS and an arrow on Android, and
Lyra's own icon for the role without a look or where the look gives none (from `@liquid-js/lyr-icons`, or the app's
default pack with icons of the same names). The `nb-icon`'s `status` and `options` still apply; its `icon` or
`config`, if set, win.

```html
<button nbButton ghost aria-label="Back"><nb-icon nbLookIcon="back" /></button>
```

### Inputs

- `nbLookIcon`: `NbLookIconRole` — What the icon is for.

### Properties

- `icon`: `Signal<string | NbIconConfig>` — The icon the look gives the role, or Lyra's own.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/platform-looks/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
