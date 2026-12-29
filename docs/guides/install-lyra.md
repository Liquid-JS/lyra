# Install Lyra

* * *

## Using Angular CLI

In a project made with the [Angular CLI](https://angular.dev/tools/cli), the schematic installs and configures Lyra:

```bash
ng add @liquid-js/lyra
```

It adds `@liquid-js/lyr-core`, `@angular/cdk` and `@liquid-js/lyr-icons`, provides the theme, the icons and the
router, installs the theme you pick (as customizable SCSS, or as the prebuilt CSS with `--no-customization`) and
wraps the root component in `nb-layout` (skip it with `--no-layout`). Lyra's theme styles every component, about 740 kB
of CSS before it's compressed, more than a new app's budget allows, so it raises the `initial` budget in
`angular.json` to `2mb`. It adds `viewport-fit=cover` to the page's viewport, so on a phone the page reaches under
the notch and the home bar, and the layout keeps its header and footer clear of them. That's it: `@liquid-js/lyra` holds only this schematic, and stays in your dev dependencies.

Its options, for a run without questions, e.g. `ng add @liquid-js/lyra --theme=dark --defaults`:

| Option               | What it does                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `--project`          | The project to set up, if the workspace has more than one.                                |
| `--theme`            | The theme: `default`, `dark`, `cosmic`, `corporate`, `material-light` or `material-dark`. |
| `--no-customization` | Uses the theme's prebuilt CSS rather than its customizable SCSS.                          |
| `--no-layout`        | Doesn't wrap the root component in `nb-layout`.                                           |
| `--defaults`         | Takes the defaults for the options it isn't given, without asking.                        |

Something to know before your first build:

-   Lyra ships no fonts. The default theme uses Inter: load it in your `index.html`, e.g. from Google Fonts, or set your
    own in your theme.
-   `@angular/localize` is an optional peer dependency: without it, Lyra shows its texts in English. To translate them,
    add it with `ng add @angular/localize`, as [Localization](https://liquid-js.github.io/lyra/docs/guides/localization.md) shows.

* * *

## Manually

### Install Lyra modules

```bash
npm install --save @liquid-js/lyr-core @angular/cdk
```

Lyra's icons are a package of their own:

```bash
npm install --save @liquid-js/lyr-icons
```

See [Register Icon Packs](https://liquid-js.github.io/lyra/icons/register-icon-packs.md), and the [icon browser](https://liquid-js.github.io/lyra/icons/browse-icons.md) for all the icons.

Auth and Security are `@liquid-js/lyr-auth` and `@liquid-js/lyr-security`.

### Configure Lyra

Provide the theme in the application providers:

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideNbTheme } from '@liquid-js/lyr-core';

bootstrapApplication(AppComponent, {
  providers: [
    // `{ name: 'dark' }` starts with the dark theme instead
    provideNbTheme(),
  ],
});
```

Lyra's components use the router, so the providers also need `provideRouter(routes)`.

Then import the components you use into your standalone components, for example `imports: [NbLayoutComponent, NbButtonComponent]`.
Services that need configuration have a provide function, which each component's Installation section names; these are
all of them:

| Provider                | For                                                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| `provideNbTheme()`      | Every app: the theme, its breakpoints and the layout's direction                                               |
| `provideNbIcons()`      | Icons, from `@liquid-js/lyr-icons/all`; `ng add` adds it                                                       |
| `provideNbMenu()`       | `nb-menu`, `nbContextMenu`, e.g. a user's menu, and `nb-actions` and `nb-route-tabset`, which fold into a menu |
| `provideNbSidebar()`    | `nb-sidebar`, e.g. a phone's drawer                                                                            |
| `provideNbDialog()`     | `NbDialogService`, its dialogs and `confirm()`                                                                 |
| `provideNbToastr()`     | `NbToastrService`                                                                                              |
| `provideNbWindow()`     | `NbWindowService`                                                                                              |
| `provideNbDatepicker()` | Optional: the pickers' own date adapters, for an app that adds one of its own beside them                      |
| `provideNbTimepicker()` | Optional: one time format for every time picker, else the locale's                                             |
| `provideNbChat()`       | Optional: a chat's options, e.g. the Google Maps key for map messages                                          |
| `provideNbCharts(...)`  | Charts, from `@liquid-js/lyr-extras/chart`: the Chart.js parts they draw with                                  |

Other providers set the app's defaults, e.g. `provideNbComponentDefaults()`, `provideNbTexts()` and
`provideNbValidation()`.

`@liquid-js/lyr-extras` has each component in an entry point of its own, built on another library, which the app
installs beside it:

| Entry point                             | Component                               | Install                                                                                       |
| --------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------- |
| `@liquid-js/lyr-extras/chart`           | `nb-chart` and line, bar and pie charts | `chart.js`                                                                                    |
| `@liquid-js/lyr-extras/qr-code`         | `nb-qr-code`                            | `@liquid-js/qr-code-styling`, `@liquid-js/qrcode-generator`                                   |
| `@liquid-js/lyr-extras/markdown-editor` | `nb-markdown-editor`                    | `@liquid-js/underflow`, `remark-hugo-lint`, `nxt-highlightjs`, `highlight.js`                 |
| `@liquid-js/lyr-extras/markdown-viewer` | `nb-markdown-viewer`                    | `ngx-remark`, `remark`, `remark-gfm`, `remark-smartypants`, `nxt-highlightjs`, `highlight.js` |
| `@liquid-js/lyr-extras/phone-input`     | `nb-phone-input`                        | `libphonenumber-js`, `i18n-iso-countries`, `nxt-flags`                                        |
| `@liquid-js/lyr-extras/mask`            | `nbMask`                                | `maska`                                                                                       |
| `@liquid-js/lyr-extras/color-picker`    | `nb-color-picker`                       | `nxt-color-picker`                                                                            |
| `@liquid-js/lyr-extras/media`           | `nb-video` and `nb-audio`               | `@videojs/core`, `@videojs/media`, `@videojs/store`                                           |

The phone input's flags are images the app serves: add them to the `assets` in `angular.json`,
`{ "glob": "*.svg", "input": "node_modules/nxt-flags/assets/flags", "output": "assets/flags" }`, or set their path
with `provideFlagsPath()` from `nxt-flags`, e.g. a CDN's. The markdown viewer's `remark` uses a CommonJS module,
`extend`, which Angular's build warns about unless it's in `allowedCommonJsDependencies`.

An app bootstrapped with an NgModule adds the same providers to its root module's `providers`, and imports the
components, directives and pipes it uses into its modules or components, as a standalone component does.

In the same way, `provideNbAuth()` sets up Auth, see [Auth Module](https://liquid-js.github.io/lyra/extras/auth/introduction.md) and its [installation](https://liquid-js.github.io/lyra/extras/auth/installation.md).

### Install Styles

Add a prebuilt theme to the `styles` of your `angular.json`:

```json
"styles": [
  "node_modules/@liquid-js/lyr-core/styles/prebuilt/default.css"
],
```

The prebuilt themes are `default`, `dark`, `cosmic`, `corporate`, `material-light` and `material-dark`.

The theme is about 740 kB of CSS before it's compressed, more than a new app's budget allows: raise the `initial`
budget in `angular.json`, e.g. its `maximumWarning` to `2mb` and its `maximumError` to `3mb`.

Its page-wide rules make every box `border-box` by inheriting its parent's `box-sizing`: a `content-box` on a
container reaches what's in it too, e.g. full-width fields and buttons that then run past it. Give such a container
its width with `calc()` instead, or set `box-sizing: border-box` again on what it holds.

<div class="note note-info">
  <div class="note-title">Customizable Theme Configuration</div>
  <div class="note-body">
    To change theme variables or switch between several themes at run time, see <a href="https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md">Enabling Customizable Theme</a> and <a href="https://liquid-js.github.io/lyra/theme/customization/enable-multiple-runtime-themes.md">Multiple Runtime Themes</a>.
  </div>
</div>

Now you can [create a Lyra page](https://liquid-js.github.io/lyra/docs/guides/create-lyra-page.md).

* * *

## Related Articles

-   [Create Lyra Page](https://liquid-js.github.io/lyra/docs/guides/create-lyra-page.md)
-   [Lyra UI Components](https://liquid-js.github.io/lyra/components/all-components.md)

This page on the web: https://liquid-js.github.io/lyra/docs/guides/install-lyra/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
