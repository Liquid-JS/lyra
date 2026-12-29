import{t as E}from"./chunk-Bkj9mgOu.js";import"./chunk-BSkRTyFq.js";import"./chunk-BpfdzSL1.js";import"./chunk-C9BgPZgf.js";import"./chunk-YZjoxC6G.js";import"./chunk-EF0W0Eu4.js";import"./chunk-BoGyxlnA.js";import{t as u$1}from"./chunk-BuNvdk0a.js";import"./chunk-Bx0GEtMa.js";import"./chunk-BVTEUPh-.js";import"./chunk-CdOY2gl8.js";import"./chunk-DR4iAZ8K.js";import"./chunk-edMFvLGk.js";import{t as Q}from"./chunk-CjQejV4o.js";import"./chunk-Ce4jGzc6.js";import"./chunk-Uo0JUY5m.js";import"./chunk-BV3Nw2_E.js";import"./chunk-LTgEPmUg.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-PZAXQM7I.js";import"./chunk-DxjOf6IQ.js";var m={type:`page`,name:`Platform looks`,slag:`guides_platform-looks`,description:`# Platform Looks

A platform look makes a Lyra app feel at home on iOS, Android, macOS, Windows, GNOME or KDE while it stays the same
product. It isn't a copy of the platform's own controls: it uses what the platform's users know (its type, densities,
corners, how its dialogs ask, where its buttons go, how its pages move) and keeps what makes the product its own (its
colour, its display face, its content). The looks come with [\`@liquid-js/lyr-native\`](https://www.npmjs.com/package/@liquid-js/lyr-native),
one entry point per platform.

The looks are a work in progress; each platform's page says how far its look is.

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
    [design kit](docs/guides/design-kit) is the place to work this out: a design can start from a look's theme, and
    \`theme-files.mjs --look\` writes a design's theme over a look, as [Design kit in
    code](docs/guides/design-kit-in-code) shows.
-   **Fill the gaps on purpose.** Where the look leaves something out, decide what the app shows instead, and build it
    to match the platform, rather than leaving a web default in a native-looking screen.
-   **Check on the platform.** Look at the app on a real device, or in the platform's own browser engine, next to the
    platform's own apps, in light and dark, and with its accessibility settings.

An app that skips this ends up looking like a cheap imitation of a native app. An app that does it feels right on each
platform and is still clearly the same product.

## What a look is

A look is a pair of themes, light and dark, and an \`NbPlatformLook\`, for what a theme can't say:

-   **The themes** set the neutrals, corners, type, densities, control heights, focus, scrims and motion, including
    the page transition. Each has a \`look\` variable that names its platform, e.g. \`look: ios\`, so the app knows which
    look the theme shown is. In every size, a checkbox's, radio's or switch's label is in the text of the inputs of
    that size, and the control is the look's medium one a step smaller or larger as Lyra's are, so it sits with the
    inputs and buttons of its size.
-   **Sizes** mean the same in every look, so a screen built in one holds in another. The desktop looks (macOS,
    Windows, GNOME and KDE) take Lyra's heights, 24, 32, 40, 48 and 56px (GNOME's 2px taller, as libadwaita's), and
    put the platform's regular controls at the size they match, which the look makes the components' default: \`tiny\`
    in the macOS look, \`small\` in the Windows, GNOME and KDE looks. An app that sets \`size\` in
    \`provideNbComponentDefaults\` gets that size in every look, e.g. \`medium\` for Lyra's 40px controls. iOS and
    Android have their regular controls at \`medium\`.
-   **The look's structure CSS** styles what no theme variable covers, e.g. grouped lists, tab bars, sheets and headers,
    only under the look's themes, so an app can register several looks and switch between them as it runs.
-   **The \`NbPlatformLook\`** gives the components their defaults (shapes, sizes, appearances), the confirm dialog and
    \`ask()\` their layout, button order, focus and destructive colour, dialogs and toasts their options (e.g. whether a
    dialog shows by its anchor), context menus how their submenus show, and the icon for each role. It can give other
    defaults on a phone, e.g. sheets for dialogs and context menus whose submenus drill in. A look's submenus reach
    only the menus \`nbContextMenu\` opens, the split button's included, as platforms open their popup menus' submenus
    in the menu but expand their sidebars' in place: a sidebar's or a page's \`nb-menu\` opens submenus under their items unless the app
    sets \`submenus\` on it or in \`provideNbMenu\`.

The app's own settings always win: its \`provideNbComponentDefaults\`, \`provideNbDialog\`, \`provideNbConfirmDialog\`,
\`provideNbToastr\` and \`provideNbMenu\` options, and each component's inputs. With a theme that has no look, e.g. Lyra's own, nothing
changes.

## The product's identity

Every look takes the same \`$brand\`, the product's identity:

| Key               | What it is                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| \`primary\`         | The brand's colour; the look derives its palette with Lyra's palette function. Lyra's blue without it         |
| \`display-font\`    | A font list for large titles, e.g. \`('Fraunces', serif)\`; the text font without it                            |
| \`display-font-on\` | The type roles in the display font, e.g. \`(display, heading-1, heading-2)\`; the look's choice without it      |
| \`text-font\`       | A font list for all other text; the platform's system font without it                                         |
| \`brand-surfaces\`  | The surfaces that carry the brand's colour, e.g. \`(header, tab-bar)\`; each look's page says which it supports |

The display font goes on the type roles \`display-font-on\` names, Lyra's \`text-<role>-*\` ones: \`display\`,
\`heading-1\` to \`heading-6\`, \`subtitle\`, \`subtitle-2\`, \`paragraph\`, \`paragraph-2\`, \`label\`, \`caption\`, \`caption-2\` and
\`button\`. Without it, a look puts it where its platform puts a brand's face, \`(display, heading-1)\` unless its page
says otherwise. The other headings take the text font, and so does what takes their styles, such as the page header's
title, unless the list names their role. A brand's list goes over the look's own choices, and \`()\` keeps
the display font off every role. A role that isn't one of these fails the build.

## The brand and the look

The \`$brand\` keys are the product's, and every look takes them. The rest of a look's theme is the platform's: it sets
hundreds of Lyra's other variables, e.g. neutrals, surfaces, type sizes, paddings and corners, to the platform's
values, and the look's structure CSS reads many of them, e.g. the GNOME look's alert takes its title's size from its
own \`gnome-alert-title-font-size\`.

An app sets its own values over the look's theme only where they're the product's own, e.g. a corner radius that's
part of its identity:

\`\`\`scss
@use 'sass:map';

$nb-themes: nb-register-theme(map.merge(ios.nb-ios-theme($brand), (card-border-radius: 1rem)), ios, default);
\`\`\`

Each value merged this way replaces the look's, wherever the look uses it. So don't carry over a design made on Lyra's
default theme wholesale: its heading sizes, paddings and surfaces are that theme's, and over a look they break the
parts drawn with them. Set the brand, then only the differences the product needs, and check the look's alerts,
lists, headers and dialogs after. Each look's page lists the variables apps most often change and the parts they draw.

## Setting up

Register the themes of each look the app has, over Lyra's \`default\` theme for light and its \`dark\` theme for dark, and
include each look's structure CSS after \`nb-install\`:

\`\`\`scss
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
\`\`\`

Then register the looks, and pick the platform's themes. \`detectNbPlatform()\` tells the platform: Capacitor's in a
Capacitor app, Electron's in an Electron app, and the browser's otherwise. \`nbPlatformThemes()\` describes a look's two
themes for \`provideNbTheme\`, so the system's colour scheme picks light or dark:

\`\`\`ts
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
\`\`\`

\`NbPlatformLookService\` tells which look is shown, as a signal, e.g. for markup a look's page asks for.

### Linux desktops

A browser can't tell GNOME from KDE, so on Linux \`detectNbPlatform()\` returns \`undefined\` unless it's told the
desktop. A wrapper can pass in \`XDG_CURRENT_DESKTOP\`, e.g. one that an Electron app's preload script exposes:

\`\`\`ts
// \`desktop\` is \`process.env.XDG_CURRENT_DESKTOP\`, e.g. 'ubuntu:GNOME' or 'KDE'.
detectNbPlatform({ linuxDesktop: desktop });
\`\`\`

## Icons by role

Icons that mean the same on every platform but look different on each, e.g. back or more, are named by their role
with \`nbLookIcon\` on an \`nb-icon\`:

\`\`\`html
<button nbButton ghost aria-label="Back"><nb-icon nbLookIcon="back" /></button>
\`\`\`

The roles are \`back\`, \`forward\`, \`close\`, \`more\`, \`menu\`, \`add\`, \`edit\`, \`delete\`, \`share\`, \`search\`, \`settings\`,
\`disclosure\` (a row's chevron), \`check\`, \`expand\`, \`collapse\`, \`info\`, \`warning\`, \`error\`, \`calendar\`, \`person\`,
\`filter\` and \`sort\`. A look gives each role an icon; without a look, or for a role it leaves out, it's Lyra's own icon
from \`@liquid-js/lyr-icons\`. A menu's row that goes back from a submenu it drilled into shows the look's \`back\` icon
too, and Lyra's chevron without a look; a stacked submenu's header shows its item instead. Looks ship only icons with open licences: a look whose icons come from
another pack, e.g. Material Symbols, says on its page how to register it.

## What's left to the app

A look adapts how the app looks and behaves, not what it does. The app still decides:

-   its navigation: e.g. a tab bar on phones and a sidebar on desktops, with the markup the look's page describes;
-   which surfaces carry the brand, and its content and wording;
-   native features, e.g. haptics, the share sheet or the app's menu bar, which need the wrapper's plugins;
-   window chrome: a look draws no title bar or window controls; see [Native apps](docs/guides/native-apps).

## The looks

-   [iOS](docs/guides/ios-look)
-   [Android](docs/guides/android-look)
-   [macOS](docs/guides/macos-look)
-   [Windows](docs/guides/windows-look)
-   [GNOME](docs/guides/gnome-look)
-   [KDE](docs/guides/kde-look)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# Platform Looks

A platform look makes a Lyra app feel at home on iOS, Android, macOS, Windows, GNOME or KDE while it stays the same
product. It isn't a copy of the platform's own controls: it uses what the platform's users know (its type, densities,
corners, how its dialogs ask, where its buttons go, how its pages move) and keeps what makes the product its own (its
colour, its display face, its content). The looks come with [\`@liquid-js/lyr-native\`](https://www.npmjs.com/package/@liquid-js/lyr-native),
one entry point per platform.

The looks are a work in progress; each platform's page says how far its look is.`,title:`Platform Looks`,fragment:`platform-looks`},{source:`## What a look isn't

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
    [design kit](docs/guides/design-kit) is the place to work this out: a design can start from a look's theme, and
    \`theme-files.mjs --look\` writes a design's theme over a look, as [Design kit in
    code](docs/guides/design-kit-in-code) shows.
-   **Fill the gaps on purpose.** Where the look leaves something out, decide what the app shows instead, and build it
    to match the platform, rather than leaving a web default in a native-looking screen.
-   **Check on the platform.** Look at the app on a real device, or in the platform's own browser engine, next to the
    platform's own apps, in light and dark, and with its accessibility settings.

An app that skips this ends up looking like a cheap imitation of a native app. An app that does it feels right on each
platform and is still clearly the same product.`,title:`What a look isn't`,fragment:`what-a-look-isn-t`},{source:"## What a look is\n\nA look is a pair of themes, light and dark, and an `NbPlatformLook`, for what a theme can't say:\n\n-   **The themes** set the neutrals, corners, type, densities, control heights, focus, scrims and motion, including\n    the page transition. Each has a `look` variable that names its platform, e.g. `look: ios`, so the app knows which\n    look the theme shown is. In every size, a checkbox's, radio's or switch's label is in the text of the inputs of\n    that size, and the control is the look's medium one a step smaller or larger as Lyra's are, so it sits with the\n    inputs and buttons of its size.\n-   **Sizes** mean the same in every look, so a screen built in one holds in another. The desktop looks (macOS,\n    Windows, GNOME and KDE) take Lyra's heights, 24, 32, 40, 48 and 56px (GNOME's 2px taller, as libadwaita's), and\n    put the platform's regular controls at the size they match, which the look makes the components' default: `tiny`\n    in the macOS look, `small` in the Windows, GNOME and KDE looks. An app that sets `size` in\n    `provideNbComponentDefaults` gets that size in every look, e.g. `medium` for Lyra's 40px controls. iOS and\n    Android have their regular controls at `medium`.\n-   **The look's structure CSS** styles what no theme variable covers, e.g. grouped lists, tab bars, sheets and headers,\n    only under the look's themes, so an app can register several looks and switch between them as it runs.\n-   **The `NbPlatformLook`** gives the components their defaults (shapes, sizes, appearances), the confirm dialog and\n    `ask()` their layout, button order, focus and destructive colour, dialogs and toasts their options (e.g. whether a\n    dialog shows by its anchor), context menus how their submenus show, and the icon for each role. It can give other\n    defaults on a phone, e.g. sheets for dialogs and context menus whose submenus drill in. A look's submenus reach\n    only the menus `nbContextMenu` opens, the split button's included, as platforms open their popup menus' submenus\n    in the menu but expand their sidebars' in place: a sidebar's or a page's `nb-menu` opens submenus under their items unless the app\n    sets `submenus` on it or in `provideNbMenu`.\n\nThe app's own settings always win: its `provideNbComponentDefaults`, `provideNbDialog`, `provideNbConfirmDialog`,\n`provideNbToastr` and `provideNbMenu` options, and each component's inputs. With a theme that has no look, e.g. Lyra's own, nothing\nchanges.",title:`What a look is`,fragment:`what-a-look-is`},{source:"## The product's identity\n\nEvery look takes the same `$brand`, the product's identity:\n\n| Key               | What it is                                                                                                    |\n| ----------------- | ------------------------------------------------------------------------------------------------------------- |\n| `primary`         | The brand's colour; the look derives its palette with Lyra's palette function. Lyra's blue without it         |\n| `display-font`    | A font list for large titles, e.g. `('Fraunces', serif)`; the text font without it                            |\n| `display-font-on` | The type roles in the display font, e.g. `(display, heading-1, heading-2)`; the look's choice without it      |\n| `text-font`       | A font list for all other text; the platform's system font without it                                         |\n| `brand-surfaces`  | The surfaces that carry the brand's colour, e.g. `(header, tab-bar)`; each look's page says which it supports |\n\nThe display font goes on the type roles `display-font-on` names, Lyra's `text-<role>-*` ones: `display`,\n`heading-1` to `heading-6`, `subtitle`, `subtitle-2`, `paragraph`, `paragraph-2`, `label`, `caption`, `caption-2` and\n`button`. Without it, a look puts it where its platform puts a brand's face, `(display, heading-1)` unless its page\nsays otherwise. The other headings take the text font, and so does what takes their styles, such as the page header's\ntitle, unless the list names their role. A brand's list goes over the look's own choices, and `()` keeps\nthe display font off every role. A role that isn't one of these fails the build.",title:`The product's identity`,fragment:`the-product-s-identity`},{source:`## The brand and the look

The \`$brand\` keys are the product's, and every look takes them. The rest of a look's theme is the platform's: it sets
hundreds of Lyra's other variables, e.g. neutrals, surfaces, type sizes, paddings and corners, to the platform's
values, and the look's structure CSS reads many of them, e.g. the GNOME look's alert takes its title's size from its
own \`gnome-alert-title-font-size\`.

An app sets its own values over the look's theme only where they're the product's own, e.g. a corner radius that's
part of its identity:

\`\`\`scss
@use 'sass:map';

$nb-themes: nb-register-theme(map.merge(ios.nb-ios-theme($brand), (card-border-radius: 1rem)), ios, default);
\`\`\`

Each value merged this way replaces the look's, wherever the look uses it. So don't carry over a design made on Lyra's
default theme wholesale: its heading sizes, paddings and surfaces are that theme's, and over a look they break the
parts drawn with them. Set the brand, then only the differences the product needs, and check the look's alerts,
lists, headers and dialogs after. Each look's page lists the variables apps most often change and the parts they draw.`,title:`The brand and the look`,fragment:`the-brand-and-the-look`},{source:`## Setting up

Register the themes of each look the app has, over Lyra's \`default\` theme for light and its \`dark\` theme for dark, and
include each look's structure CSS after \`nb-install\`:

\`\`\`scss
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
\`\`\`

Then register the looks, and pick the platform's themes. \`detectNbPlatform()\` tells the platform: Capacitor's in a
Capacitor app, Electron's in an Electron app, and the browser's otherwise. \`nbPlatformThemes()\` describes a look's two
themes for \`provideNbTheme\`, so the system's colour scheme picks light or dark:

\`\`\`ts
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
\`\`\`

\`NbPlatformLookService\` tells which look is shown, as a signal, e.g. for markup a look's page asks for.

### Linux desktops

A browser can't tell GNOME from KDE, so on Linux \`detectNbPlatform()\` returns \`undefined\` unless it's told the
desktop. A wrapper can pass in \`XDG_CURRENT_DESKTOP\`, e.g. one that an Electron app's preload script exposes:

\`\`\`ts
// \`desktop\` is \`process.env.XDG_CURRENT_DESKTOP\`, e.g. 'ubuntu:GNOME' or 'KDE'.
detectNbPlatform({ linuxDesktop: desktop });
\`\`\``,title:`Setting up`,fragment:`setting-up`},{source:"## Icons by role\n\nIcons that mean the same on every platform but look different on each, e.g. back or more, are named by their role\nwith `nbLookIcon` on an `nb-icon`:\n\n```html\n<button nbButton ghost aria-label=\"Back\"><nb-icon nbLookIcon=\"back\" /></button>\n```\n\nThe roles are `back`, `forward`, `close`, `more`, `menu`, `add`, `edit`, `delete`, `share`, `search`, `settings`,\n`disclosure` (a row's chevron), `check`, `expand`, `collapse`, `info`, `warning`, `error`, `calendar`, `person`,\n`filter` and `sort`. A look gives each role an icon; without a look, or for a role it leaves out, it's Lyra's own icon\nfrom `@liquid-js/lyr-icons`. A menu's row that goes back from a submenu it drilled into shows the look's `back` icon\ntoo, and Lyra's chevron without a look; a stacked submenu's header shows its item instead. Looks ship only icons with open licences: a look whose icons come from\nanother pack, e.g. Material Symbols, says on its page how to register it.",title:`Icons by role`,fragment:`icons-by-role`},{source:`## What's left to the app

A look adapts how the app looks and behaves, not what it does. The app still decides:

-   its navigation: e.g. a tab bar on phones and a sidebar on desktops, with the markup the look's page describes;
-   which surfaces carry the brand, and its content and wording;
-   native features, e.g. haptics, the share sheet or the app's menu bar, which need the wrapper's plugins;
-   window chrome: a look draws no title bar or window controls; see [Native apps](docs/guides/native-apps).`,title:`What's left to the app`,fragment:`what-s-left-to-the-app`},{source:`## The looks

-   [iOS](docs/guides/ios-look)
-   [Android](docs/guides/android-look)
-   [macOS](docs/guides/macos-look)
-   [Windows](docs/guides/windows-look)
-   [GNOME](docs/guides/gnome-look)
-   [KDE](docs/guides/kde-look)`,title:`The looks`,fragment:`the-looks`}];var f={kind:`service`,name:`NbPlatformLookService`,module:`@liquid-js/lyr-native`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`componentDefaults`,shortDescription:`The component defaults of the look now.`,kind:`property`,type:`Signal<NbComponentDefaults>`,isStatic:!1,required:null},{name:`confirmDefaults`,shortDescription:`The confirm dialog defaults of the look now.`,kind:`property`,type:`Signal<NbConfirmDialogDefaults>`,isStatic:!1,required:null},{name:`defaults`,shortDescription:"The look's defaults now: its `phone` ones over its others on a phone.",kind:`property`,type:`Signal<NbPlatformLookDefaults>`,isStatic:!1,required:null},{name:`dialogDefaults`,shortDescription:`The dialog defaults of the look now.`,kind:`property`,type:`Signal<NbPlatformLookDialogConfig>`,isStatic:!1,required:null},{name:`look`,shortDescription:`The look of the theme shown, if the app registered it.`,kind:`property`,type:`Signal<NbPlatformLook | undefined>`,isStatic:!1,required:null},{name:`lookName`,shortDescription:"The name the theme shown gives its look, e.g. `ios`; `undefined` for a theme without one, or on the server.",kind:`property`,type:`Signal<string | undefined>`,isStatic:!1,required:null},{name:`menuDefaults`,shortDescription:`The menu defaults of the look now: its context menus' and the icon of a drilled-in menu's row back.`,kind:`property`,type:`Signal<NbBaseMenuConfig>`,isStatic:!1,required:null},{name:`phone`,shortDescription:"Whether the window is a phone's, narrower than the `md` breakpoint, as `nb-layout` measures it.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`toastrDefaults`,shortDescription:`The toast defaults of the look now.`,kind:`property`,type:`Signal<NbPlatformLookToastrConfig>`,isStatic:!1,required:null}],methods:[{name:`refresh`,isDocsPrivate:!1,shortDescription:`Reads the theme's look again, for an app that loads its theme's styles after it shows the theme, e.g. a
stylesheet it links later: the look is read as the theme changes, from the styles there are then.`,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbplatformlookservice`,overview:[{type:`text`,content:[{source:"## NbPlatformLookService\n\nThe look of the theme shown, from the looks `provideNbPlatformLooks` registered: the one its theme's `look` variable\nnames, e.g. `ios` for a theme from `nb-ios-theme()`. A theme without one, e.g. Lyra's own, shows no look. Switching\nthemes switches looks, and the defaults the look gives follow; on a phone, a window narrower than the `md`\nbreakpoint, the look's `phone` defaults apply over its others.",title:`NbPlatformLookService`,fragment:`nbplatformlookservice`}]}]};var k={kind:`directive`,name:`NbLookIconDirective`,selector:`nb-icon[nbLookIcon]`,module:`@liquid-js/lyr-native`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`icon`,shortDescription:`The icon the look gives the role, or Lyra's own.`,kind:`property`,type:`Signal<string | NbIconConfig>`,isStatic:!1,required:null},{name:`nbLookIcon`,shortDescription:`What the icon is for.`,kind:`input`,type:`NbLookIconRole`,isStatic:!1,required:!0,control:{kind:`select`,options:[`back`,`forward`,`close`,`more`,`menu`,`add`,`edit`,`delete`,`share`,`search`,`settings`,`disclosure`,`check`,`expand`,`collapse`,`info`,`warning`,`error`,`calendar`,`person`,`filter`,`sort`]}}],methods:[],slag:`nblookicondirective`,overview:[{type:`text`,content:[{source:"## NbLookIconDirective\n\nShows the icon the current platform look gives a role, e.g. a chevron for `back` on iOS and an arrow on Android, and\nLyra's own icon for the role without a look or where the look gives none (from `@liquid-js/lyr-icons`, or the app's\ndefault pack with icons of the same names). The `nb-icon`'s `status` and `options` still apply; its `icon` or\n`config`, if set, win.",title:`NbLookIconDirective`,fragment:`nblookicondirective`}]},{type:`text`,content:[{source:'```html\n<button nbButton ghost aria-label="Back"><nb-icon nbLookIcon="back" /></button>\n```',title:`html`,fragment:`html`}]}]};var s=class a{constructor(){this.frame=m;this.sections0=u;this.component1=f;this.component2=k}static{this.ɵfac=function(o){return new(o||a)}}static{this.ɵcmp=iM({type:a,selectors:[[`ngd-docs-guides-platform-looks-page`]],hostAttrs:[2,`display`,`contents`],decls:4,vars:4,consts:[[3,`frame`],[3,`sections`],[3,`source`]],template:function(o,t){o&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1)(2,`ngd-component-block`,2)(3,`ngd-component-block`,2),kd()),o&2&&(Rv(`frame`,t.frame),gC(),Rv(`sections`,t.sections0),gC(),Rv(`source`,t.component1),gC(),Rv(`source`,t.component2))},dependencies:[Q,u$1,E],encapsulation:2})}};export{s as default};