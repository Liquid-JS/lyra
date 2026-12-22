# Lyra

[![GitHub license](https://img.shields.io/github/license/Liquid-JS/lyra.svg)](https://github.com/Liquid-JS/lyra/blob/master/LICENSE.txt)
[![npm](https://img.shields.io/npm/v/@liquid-js/lyra.svg)](https://www.npmjs.com/package/@liquid-js/lyra)

[![Lyra: Angular components, themes and a design kit](https://liquid-js.github.io/lyra/assets/social-card.jpg)](https://liquid-js.github.io/lyra/)

A customizable Angular UI library: over 50 components and a layout, a theming system with six built-in themes, a Theme
Editor to make your own, and a design kit for Sketch that maps a design to code. It works right to left, renders on the
server, and comes with sign-in, roles and permissions, charts, QR codes and markdown in packages of their own.

## Get started

In a project made with the [Angular CLI](https://angular.dev/tools/cli):

```sh
ng add @liquid-js/lyra
```

It adds `@liquid-js/lyr-core`, `@liquid-js/lyr-icons` and `@angular/cdk`, provides the theme, the icons and the router,
installs the theme you pick (as customizable SCSS, or as the prebuilt CSS with `--no-customization`), raises the
`initial` budget for the theme's CSS and wraps the root component in `nb-layout` (skip it with `--no-layout`). This
package holds only that schematic, and stays in your dev dependencies.

Its options, for a run without questions, e.g. `ng add @liquid-js/lyra --theme=dark --defaults`:

| Option               | What it does                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `--project`          | The project to set up, if the workspace has more than one.                                |
| `--theme`            | The theme: `default`, `dark`, `cosmic`, `corporate`, `material-light` or `material-dark`. |
| `--no-customization` | Uses the theme's prebuilt CSS rather than its customizable SCSS.                          |
| `--no-layout`        | Doesn't wrap the root component in `nb-layout`.                                           |
| `--defaults`         | Takes the defaults for the options it isn't given, without asking.                        |

[Install Lyra](https://liquid-js.github.io/lyra/docs/guides/install-lyra/) has the rest, and how to set it up by hand.

## Packages

| Package                                                                                    | What it has                                                     |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| [@liquid-js/lyr-core](https://www.npmjs.com/package/@liquid-js/lyr-core)                   | The components, the layout and the theming system               |
| [@liquid-js/lyr-icons](https://www.npmjs.com/package/@liquid-js/lyr-icons)                 | The icons, for `nb-icon`                                        |
| [@liquid-js/lyr-extras](https://www.npmjs.com/package/@liquid-js/lyr-extras)               | Charts, QR codes, markdown, a colour picker, phone input, masks |
| [@liquid-js/lyr-native](https://www.npmjs.com/package/@liquid-js/lyr-native)               | Platform looks for apps on phones and desktops                  |
| [@liquid-js/lyr-auth](https://www.npmjs.com/package/@liquid-js/lyr-auth)                   | Sign-in pages and authentication strategies                     |
| [@liquid-js/lyr-firebase-auth](https://www.npmjs.com/package/@liquid-js/lyr-firebase-auth) | Firebase authentication strategies                              |
| [@liquid-js/lyr-security](https://www.npmjs.com/package/@liquid-js/lyr-security)           | Roles and permissions                                           |
| [@liquid-js/lyr-date-fns](https://www.npmjs.com/package/@liquid-js/lyr-date-fns)           | A date-fns date adapter                                         |
| [@liquid-js/lyr-moment](https://www.npmjs.com/package/@liquid-js/lyr-moment)               | A Moment.js date adapter                                        |

Package majors track the Angular major they support.

## Resources

-   [Documentation](https://liquid-js.github.io/lyra/), with [every component](https://liquid-js.github.io/lyra/components/all-components/)
-   [Theme Editor](https://liquid-js.github.io/lyra/theme/theme-editor/): make a theme, see it on the components and the
    example apps, and copy it as Sass, CSS variables or for the design kit
-   [Example apps](https://liquid-js.github.io/lyra/examples/) and the [playground](https://liquid-js.github.io/lyra/playground/)
-   [Design kit](https://liquid-js.github.io/lyra/docs/guides/design-kit/): the components as Sketch symbols, a plugin that
    applies your theme, and a map from the kit to code
-   [llms.txt](https://liquid-js.github.io/lyra/llms.txt) and [llms-full.txt](https://liquid-js.github.io/lyra/llms-full.txt):
    the docs as Markdown, for agents and other tools
-   [Source, issues and releases](https://github.com/Liquid-JS/lyra) on GitHub

## License

MIT
