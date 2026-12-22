# Lyra native

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/lyra.svg)](https://github.com/Liquid-JS/lyra/blob/master/LICENSE.txt)
[![npm](https://img.shields.io/npm/dm/@liquid-js/lyr-native.svg)](https://www.npmjs.com/package/@liquid-js/lyr-native)
[![scope](https://img.shields.io/npm/v/@liquid-js/lyr-native.svg)](https://www.npmjs.com/package/@liquid-js/lyr-native)

Lyra for apps that run on phones and desktops, in a browser or a native wrapper. Platform looks make a Lyra app feel
at home on iOS, Android, macOS, Windows, GNOME and KDE while it stays the same product: each look is a pair of themes,
light and dark, built from the product's brand, and the component defaults, dialog and toast options, icons and
structure CSS the platform's users expect.

The looks are a work in progress.

A look isn't the platform's own UI toolkit, nor a copy of it. Its components are Lyra's, with Lyra's design, which comes
from Eva, and Lyra's behaviour; some platform controls and patterns have no Lyra component. It gives one product the
same components and code on every platform, drawn in a way each platform's users know, but it isn't plug and play:
plan design work for each platform, so the app feels right there rather than like an imitation. See
[What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks/#what-a-look-isn-t).

## Quick links

-   [Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks/)
-   [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps/)

### Installing

```sh
npm install --save @liquid-js/lyr-native
```

| Entry point                     | What it has                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------- |
| `@liquid-js/lyr-native/looks`   | `provideNbPlatformLooks`, `NbPlatformLookService`, `nbLookIcon`, `detectNbPlatform`, the types |
| `@liquid-js/lyr-native/ios`     | `nbIosLook`                                                                                    |
| `@liquid-js/lyr-native/android` | `nbAndroidLook`                                                                                |
| `@liquid-js/lyr-native/macos`   | `nbMacosLook`                                                                                  |
| `@liquid-js/lyr-native/windows` | `nbWindowsLook`                                                                                |
| `@liquid-js/lyr-native/gnome`   | `nbGnomeLook`                                                                                  |
| `@liquid-js/lyr-native/kde`     | `nbKdeLook`                                                                                    |

The package's root re-exports `@liquid-js/lyr-native/looks`. Each look's Sass is
`@liquid-js/lyr-native/styles/<platform>`, and what they share is `@liquid-js/lyr-native/styles/looks`.

### Register a look's themes

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';
@use '@liquid-js/lyr-native/styles/ios';

$brand: (primary: #0f8b8d);
$nb-themes: nb-register-theme(ios.nb-ios-theme($brand), ios, default);
$nb-themes: nb-register-theme(ios.nb-ios-theme($brand, dark), ios-dark, dark);

@include nb-install {
    @include nb-theme-global;
}
@include ios.nb-ios-look;
```

### Apply the look

```ts
import { provideNbTheme } from '@liquid-js/lyr-core'
import { nbIosLook } from '@liquid-js/lyr-native/ios'
import { nbPlatformThemes, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

bootstrapApplication(AppComponent, {
    providers: [
        provideNbTheme({ name: 'ios', themes: nbPlatformThemes('ios') }),
        provideNbPlatformLooks(nbIosLook)
    ]
})
```

## License

[MIT](LICENSE.txt)
