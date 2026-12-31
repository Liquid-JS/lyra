# Design kit generator

Makes Lyra's design kit from the components themselves: the playground renders each component's specimen page, the
generator reads it back as boxes, colours and text, and writes it to a design tool as symbols, styles and colour
variables. The docs' design kit pages in `packages/docs/public/articles/guides/` are for the kit's users: `design-kit.md`
for designers, `design-kit-in-code.md` for developers, and `scripting-the-design-kit.md` for agents that design with
its scripts; this is for regenerating it.

## Layout

-   `src/*.ts`: the generator, run with Node: tokens, capture, the tool-neutral model, the Sketch scripts and the map
    to code. `src/kit.ts` has the model's types and the data each Sketch script takes.
-   `src/sketch/`: what runs in Sketch, in TypeScript against `sketch.d.ts`, the parts of Sketch's API the scripts use,
    and `file-format.ts`, what they read of a layer's file format. `component.ts` builds a component, `theme/` applies a
    theme (`values.ts` is its maths, with unit tests), `check.ts` checks a design, `mirror.ts` mirrors a design's
    screens for right to left, `unwrap.ts` turns starters into their symbols with their looks, `inspect.ts` reads a
    design's screens as JSON and `commands.ts` is the plugin's menu. The generator bundles each with its data, with esbuild, into a CommonJS script for Sketch's JavaScriptCore.

`yarn workspace design-kit lint` type-checks both sides and lints them; `yarn workspace design-kit test` runs the unit
tests.

## Outputs

All in `dist/design-kit`:

-   `tokens.json`: the default theme's variables as design tokens (W3C format), aliases kept.
-   `components/<component>.json`: what capture read from each specimen page.
-   `kit.json`: the tool-neutral model: symbols, starters, layer and text styles, images.
-   `sketch/<component>.<hash>.js`: a script per component that builds it in a Sketch document.
-   `sketch/theme.<hash>.js`, `sketch/check.<hash>.js`, `sketch/mirror.<hash>.js`, `sketch/unwrap.<hash>.js` and
    `sketch/inspect.<hash>.js`: the theme script, the design check, the right-to-left mirror, the starters' unwrap and
    the design's reader, and the plugin with all of them, `update.js`, which updates a design from the kit,
    `swap-library.js`, which moves boards to another copy of the kit, e.g. the one themed dark, and
    `theme-files.mjs`, which writes the theme and the last check a saved design records to files with Node, and
    `kit-copy.mjs`, which copies the kit as a document of its own, e.g. for a dark library, `Lyra design
    kit.sketchplugin`.
-   `sketch/typography.<hash>.js`: adds the theme's typographies the kit lacks, e.g. a display size, as text styles and
    rows on its Typography page; run it on the kit after the theme gains one.
-   `lyra-kit.json`: the kit's map to code, published with the kit.
-   `Lyra-design-kit.zip`: the download: the kit, its plugin, `lyra-kit.json`, `tokens.json`, `LICENSE.txt` (from
    `KIT-LICENSE.txt`) and `README.md` (from `BUNDLE-README.md`, with the version and date), in a `Lyra design kit`
    folder.

## Regenerate

The kit's Sketch file is `packages/design-kit/kit/Lyra design kit.sketch`, which git ignores: put the latest release's
there to start. On a Mac with Sketch, after `yarn build`:

```sh
yarn design-kit:build
```

builds it from the components, start to end: the steps below, with the playground served on port 4301 for the
capture, and in Sketch only the components whose model changed since the kit's last build of them, through
sketchtool, with the default theme over them; it saves the kit and writes the bundle. `--no-capture` builds from the
last capture, `--url <playground>` captures from one already served, and `--all` builds every component again.
`yarn design-kit:status` names the components the kit has from an earlier model; each build records what it was built
from in the kit, however it's run.

The steps, to run one at a time:

1.  `yarn design-kit:tokens` writes `tokens.json`.
2.  `yarn start` serves the playground on port 4200, with the specimen pages at `/design-kit/<component>`. Restart it
    after changing a theme's SCSS: it doesn't rebuild the global theme CSS.
3.  `yarn design-kit:capture [component …]` reads the specimen pages, every component unless some are named. It also
    nudges each theme variable a component's rules use, the others held, to record what follows it, and writes the
    theme's formulas from its compiled CSS: run `yarn build` first.
4.  `yarn design-kit:model` writes `kit.json`. It stops where a symbol's combinations lay out differently or a style
    name would stand for two looks: add the input that's missing to the component's spec in `components.ts`.
5.  `yarn design-kit:sketch [<document path>] [component …]` writes the Sketch scripts, for the kit's file unless a
    document comes first, and prints the line that runs each, e.g. `require("…/button.1a2b3c4d5e.js")()`, and the
    theme script, which applies a theme to a document made with the kit (`theme` builds it alone), and `builds.json`,
    which `yarn design-kit:build` runs.
6.  Run each line in Sketch, one component at a time, with the Sketch MCP server's `run_code` or Plugins › Run Script.
    Components another holds go first, e.g. buttons and inputs before dialogs and tables, in the order the model
    lists them. Each run reports its board, its counts and any warnings. Apply the default theme after them, with
    `theme: {}`, and save the kit.
7.  `yarn design-kit:manifest` writes `lyra-kit.json`. It reads the docs' API data, so run `yarn docs:prepare` first
    after changing a component's inputs; it stops where a kit input can't be set in code, which `code` in the
    component's spec then explains.
8.  `yarn design-kit:bundle [<kit path>]` writes `Lyra-design-kit.zip` from the kit's file and the files above, for the
    release's version in `lerna.json`; it stops where the kit has a component from an earlier model. Each release's
    GitHub release has it, with `lyra-kit.json` and `tokens.json` on their own, and the docs link to their version's:
    `yarn publish` checks the bundle is for the release before it publishes anything, and uploads the three once it
    has published the packages. `yarn publish:design-kit` uploads them again, e.g. for a kit rebuilt after its
    release.

A component's spec (`components.ts`) says which inputs make symbols and which name styles, and its specimen page
(`packages/playground/src/design-kit`) renders every combination of them.

The theme script (`src/sketch/theme/apply.ts`) works a theme's variables out with the compiled formulas, as the browser does,
and moves each colour variable, each style's border and font, and each symbol's corners, padding and gaps as the kit
recorded they follow them: frames keep their bindings in their layers' settings (`lyra-bindings`), and the script
carries the styles'. It shows the theme on a Theme board, where designers change values and apply them again, and
records it for the app in the document's settings (`lyra-theme`). It records the values it applied too
(`lyra-theme-applied`), and next time changes only the colours, styles and frames that follow a variable whose value
changed, and lays out again only the symbols they're in: the theme script's data lists what each symbol depends on. A
component's rebuild clears the record, so the next theme is applied in full. The generator also writes it into the kit's Sketch
plugin, `Lyra design kit.sketchplugin` in `dist/design-kit`, whose Lyra › Apply theme runs it on the front
document: designers install it by double-clicking it.

A rebuild keeps each symbol, and the IDs of its layers by their names, so instances keep their overrides, in the kit
and in designs that use it as a library. Renaming a layer or a symbol, or moving a layer to another parent, gives it a
new ID, and instances lose their overrides of it: rename with care once the kit is published.

The generator builds the components on the kit's foundations, which it doesn't make: the colour variables, the
typography text styles, the icon symbols and the Colors, Typography and Effects pages. They were made once for the Sketch
file; a component's run warns about any it can't find. The docs' Theme Editor updates the colour variables and fonts
from a theme (its Design kit tab). The build gives each icon one layer, `Icon`, which holds its only fill, so an
instance's one colour override recolours the whole icon; it warns of an icon whose shapes have more than one colour.

## Phones and right to left

`yarn design-kit:devices [component …] [--url …] [--width 390]` opens each specimen page at a phone's width, left to
right and then right to left, and writes `devices.json`: the page's errors, the parts that run out of their component,
and the parts that don't mirror. Some are expected, e.g. a step's label wider than its number, or a menu's chevron that's
another icon right to left; look through the rest before a release.

## Before publishing

-   Update the version on the Cover page to the release's.
-   Check each changed board against its specimen page: `yarn design-kit:capture --screenshots <dir>` saves a picture of
    each page as it's read. Check the Symbols page for overlaps too.
-   Save the Sketch file, and publish it with `lyra-kit.json` and `tokens.json`.

The kit uses Inter, which designers install themselves; it's under the SIL Open Font License.
