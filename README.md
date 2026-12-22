# Lyra

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/lyra.svg)](https://github.com/Liquid-JS/lyra/blob/master/LICENSE.txt)

[![Lyra: Angular components, themes and a design kit](packages/docs/public/assets/social-card.jpg)](https://liquid-js.github.io/lyra/)

A customizable Angular UI library: over 50 components, six built-in themes, and Auth and Security packages.

## Quickstart

In a project made with the [Angular CLI](https://angular.dev/tools/cli), on Angular 22:

```sh
ng add @liquid-js/lyra
```

It installs `@liquid-js/lyr-core`, `@liquid-js/lyr-icons` and `@angular/cdk`, sets up the theme you pick and wraps the
root component in `nb-layout`. Then import the components you use into your standalone components:

```ts
import { Component } from '@angular/core'
import { NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'app-welcome',
    imports: [NbButtonComponent],
    template: `<button nbButton status="primary">Get started</button>`
})
export class WelcomeComponent {}
```

Lyra ships no fonts. The default theme uses Inter: load it in your `index.html`, e.g. from Google Fonts, or set your own
font in the theme. [Install Lyra](https://liquid-js.github.io/lyra/docs/guides/install-lyra/) has the `ng add` options
and how to set Lyra up by hand.

## Packages

-   **[@liquid-js/lyra](packages/lyra)** - where to start: `ng add @liquid-js/lyra` sets Lyra up in an Angular CLI project
-   **[@liquid-js/lyr-core](packages/core)** - components, layout and the theming system
-   **[@liquid-js/lyr-icons](packages/icons)** - icons for `nb-icon`
-   **[@liquid-js/lyr-auth](packages/auth)** - authentication components and strategies
-   **[@liquid-js/lyr-firebase-auth](packages/firebase-auth)** - Firebase authentication strategies
-   **[@liquid-js/lyr-security](packages/security)** - roles and permissions
-   **[@liquid-js/lyr-moment](packages/moment)** - Moment.js date adapter
-   **[@liquid-js/lyr-date-fns](packages/date-fns)** - date-fns date adapter
-   **[@liquid-js/lyr-extras](packages/extras)** - components built on other libraries, such as a markdown editor and QR codes
-   **[@liquid-js/lyr-native](packages/native)** - platform looks for apps that run on phones and desktops

Package majors track the Angular major they support.

## Quick links

-   [Documentation](https://liquid-js.github.io/lyra/)
-   [Getting started](https://liquid-js.github.io/lyra/docs/guides/install-lyra/)
-   [Components](https://liquid-js.github.io/lyra/components/all-components/)
-   [Migrating from Nebular](https://liquid-js.github.io/lyra/docs/migration/migrating-from-nebular/)

## Development

This project uses [Yarn 2+](https://yarnpkg.com/) and [Angular CLI](https://angular.dev/tools/cli) for development. To
get started, run `yarn install` in the project root directory.

```sh
yarn start      # playground with every component example
yarn build      # all packages into dist/
yarn test       # unit tests
yarn e2e        # end-to-end tests in Chromium, Firefox and WebKit
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the other scripts and the commit conventions.
