# Lyra design kit

The components of [Lyra](https://liquid-js.github.io/lyra/), an Angular UI library, as Sketch symbols: every size,
shape, appearance, status and state they have in code, made from the components themselves, with the theme's colours
as colour variables and its typography as text styles. A design made with it maps to code, component by component.

This copy was built from Lyra __VERSION__ on __DATE__.

## What's in this folder

| File                             | What it is                                                                                                                                                                                                                   |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Lyra design kit.sketch`         | The kit, for Sketch 2026.3 or later: the symbols, colour variables, text styles, icons and starters to design with.                                                                                                          |
| `Lyra design kit.sketchplugin`   | The kit's Sketch plugin. Double-click it to install it. It adds a **Lyra** menu to Plugins: **Apply theme**, **Check design**, **Mirror for right to left**, **Unwrap starters** and **Update from kit**.                     |
| `lyra-kit.json`                  | The map from the kit to code: each symbol's component, its Angular class, selector, inputs and docs page; each style's inputs; each colour variable's CSS variable. For developers and agents who build a design in Angular. |
| `tokens.json`                    | The default theme's variables as design tokens, in the W3C format, for other design and build tools.                                                                                                                         |
| `LICENSE.txt`                    | The licence: MIT, as Lyra is, with the notices for Eva Icons and Nebular, which the kit's icons and components come from.                                                                                                    |
| `README.md`                      | This file.                                                                                                                                                                                                                   |

## Start designing

1. Move `Lyra design kit.sketch` to where you keep your designs and open it. It's your copy: change it as you need.
2. Install the plugin, then make the kit yours: set your colours, fonts and corners on its **Theme** page and run
   **Plugins › Lyra › Apply theme**, or make a theme in the [Theme Editor](https://liquid-js.github.io/lyra/theme/theme-editor/)
   and run the script its **Design kit** tab gives you.
3. Add the kit as a library, in Sketch's **Settings › Libraries**, and start a design in a document of its own.
4. Place the layout for your screen's size, e.g. `Adaptive Layout/Laptop`, then the components' starters, e.g.
   `Button/Filled/Primary/Default`, and compose cards, lists and tables from their parts.
5. Run **Plugins › Lyra › Check design** before handing it over: it lists what the design does beyond the kit, and
   what each takes in the app.

The [design kit guide](https://liquid-js.github.io/lyra/docs/guides/design-kit/) has each step in full: themes,
fonts, starters, composing screens, right to left, and keeping designs up to date as the kit changes.

## Build a design

Hand over the design with `lyra-kit.json`. [Design kit in code](https://liquid-js.github.io/lyra/docs/guides/design-kit-in-code/)
shows how a developer or an agent turns each symbol into a component with its inputs, and the design's theme into the
app's. [Scripting the design kit](https://liquid-js.github.io/lyra/docs/guides/scripting-the-design-kit/) is for
agents that design through Sketch's plugin API.

## Updates

Each Lyra release has the kit as it is at that version, on its release at <https://github.com/Liquid-JS/lyra/releases>:
this one is from __VERSION__. Before you replace your copy, note what you changed in it: apply your theme to the new
one, save it in the same place, and accept the **Library Updates** Sketch offers in your designs, or run **Plugins ›
Lyra › Update from kit** in each.
