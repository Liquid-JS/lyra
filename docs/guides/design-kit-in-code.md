# Design kit in code

How a design made with Lyra's [design kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md) becomes an Angular app: its theme as files, each
screen's outline, and `lyra-kit.json`, the map from the kit's symbols and styles to Lyra's components, inputs and CSS
variables.

**From a design to code, in short:**

1. Write the design's theme to files with the plugin's `theme-files.mjs`, and load it in the app, as
   [Reading a design](#reading-a-design) shows.
2. Read a screen's outline with the plugin's `inspect.js` and `outline: true`: its layers, instances and overrides.
3. Look up each instance's symbol in `lyra-kit.json`: its component's `selector` and inputs, its look's inputs from
   `layerStyles`, and its `notes`. [From design to code](#from-design-to-code) has the steps.
4. Lay the components out as the frames are, with the theme's CSS variables and typography classes for the design's
   own layers; **Lyra › Check design** lists what's the design's own.
5. Compare a screenshot of the result with the design.

---

## From design to code

`lyra-kit.json` is a map to look things up in by key, e.g. `jq '.components["button-group"]' lyra-kit.json` or
`jq '.layerStyles["Button/Filled/Primary/Default"]' lyra-kit.json`, rather than to read whole. It has:

- `components`: each component's Angular `class`, `selector`, `docs` page and `inputs`, with how each is set in
  code; its `import`, the module or class a template's component imports to use it, e.g. `NbDataTableModule` for a
  table, or for one a service opens, e.g. a dialog, its `provide`, what the app's providers take, e.g.
  `provideNbDialog()`; its `symbols` and `starters` with the inputs they stand for; `follows`, the theme variables its own parts'
  corners, padding, gaps, sizes, borders, fonts and colours follow, which a theme sets for every instance; and
  `notes`, what its drawings take for granted that code does otherwise unless it's set, e.g. a badge drawn in its
  place, which is `position="inline"`.
- `layerStyles` and `textStyles`: the CSS `variables` each style uses, `usedBy`, the component and inputs it stands
  for, and `follows`, the theme variables its border or font follows. Typography styles name their `typography`, its
  CSS variables, and the `class` that gives a text both, e.g. `h4 text-hint`.
- `variables`: each colour variable's CSS variable and value, and `usedBy`: the components' texts and icons whose
  colour it is in a look, with the inputs it stands for there.
- `states`: what each state means in code.

For each instance in a design:

1. Find its symbol in a component's `symbols`, or its starter in `starters`: that's the component and the inputs its
   layout stands for.
2. Look up the layer styles in its overrides in `layerStyles`: their `usedBy` gives the inputs for its look, such as
   `appearance`, `status` and `state`. It lists every combination that looks alike, e.g. a plain card and an outline
   one: take the one its other styles share, else the one with the fewest inputs set. A part without a layer style, e.g. a text, has its look in its colour: the
   variable's `usedBy` in `variables` gives the inputs for that layer. An instance without look overrides has its
   component's `look`, e.g. a button group's filled primary; a component's `parts` name the layers a design changes,
   with what it changes there.
3. Write the component's `selector` with those inputs, set as each input's `code` says. `state` isn't an input:
   `states` says what each one is.
4. Text overrides are its content. An icon symbol `Icon/Outline/name` is `<nb-icon icon="name-outline" />`, and
   `Icon/Fill/name` is `<nb-icon icon="name" />`.
5. Its `notes` say what to set for it to look as drawn, and its `docs` page has what the kit doesn't show, such as a
   select's options or a table's data.

A `Button/Small/Rectangle/Icon Start` with the `Body` style `Button/Outline/Danger/Default`, `Text/Danger/Default`
for its label and icon, the text `Delete` and the icon `Icon/Outline/trash-2`. In `lyra-kit.json`, among the rest:

```json
{
  "components": {
    "button": {
      "selector": "button[nbButton],a[nbButton],…",
      "symbols": {
        "Button/Small/Rectangle/Icon Start": {
          "size": "small",
          "shape": "rectangle",
          "icon": "start"
        }
      }
    }
  },
  "layerStyles": {
    "Button/Outline/Danger/Default": {
      "usedBy": [
        {
          "component": "button",
          "inputs": {
            "appearance": "outline",
            "status": "danger",
            "state": "default"
          }
        }
      ]
    }
  }
}
```

In code:

```html
<button nbButton
  size="small"
  shape="rectangle"
  appearance="outline"
  status="danger">
  <nb-icon icon="trash-2-outline" />
  Delete
</button>
```

Write the inputs the design shows: those you leave out follow your app's defaults, or the component's, such as a
`basic` status. Your own layers' colour variables and text styles are CSS variables, e.g.
`color: var(--text-hint-color)`, or a typography style's `class`, e.g. `<h2 class="h4 text-hint">` or `<span
class="code">`, or, for `Display`, which has none, its `css` variables, e.g. `font-size: var(--text-display-font-size)`,
so the app follows the theme; a `<pre>` is in `Code` already. **Lyra › Check design** lists what a design does beyond the kit and
its theme, with what each takes in the app: that's the design's own CSS, and the design's own text styles, e.g. a
second display size, or a kit text style changed on a text, as typography classes of the app's own, with their
shadows. It lists the
design's own colour variables with their colours, its own symbols, also one swapped into a kit symbol, e.g. a logo in
a layout's brand, and its drawings' gradients and blend modes, e.g. a picture in multiply, and a screen whose content is inset from
its sides other than the theme's `layout-padding` gives at its width, `layout-medium-padding` from 768 px and
`layout-small-padding` below, which the theme can take. A frame with a component's style, e.g. a card composed from its parts, as the [design kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md#compose-your-screens) guide shows, is that
component, with your content, and a layer with `Effect/Backdrop` is the backdrop Lyra draws under a dialog. Its Check page puts alike things together, e.g. a logo's shapes as one drawing, texts
that look alike as one style to make, and drawings in numbered groups, e.g. a chart's bars in `Station 01` to `Station 12`, as one; the design's `lyra-check` setting has every finding, and the page's `rows`. The
kit's document settings, e.g. `lyra-check` and `lyra-theme`, are objects, which Sketch can give a script back as their
JSON: parse one that's a string.

`tokens.json` has the theme's variables as design tokens, by group: `button` › `filled-primary-background-color` is
`--button-filled-primary-background-color`. Values tokens can't hold, e.g. a padding with several sides or a text
case, are in their group's `$extensions`, under `io.github.liquid-js.lyra` › `css`, by their CSS variable, e.g.
`--tabset-content-padding`.

---

## Reading a design

Lyra's docs are there as Markdown too: each page at its address with `.md`, e.g.
`https://liquid-js.github.io/lyra/components/forms/button.md`, a component's description, examples' code, API and
theme variables in one file, and `https://liquid-js.github.io/lyra/llms.txt` lists them all.

Read the design with the plugin's `inspect.js`, `Contents/Sketch/inspect.js` in the plugin: `require('…/inspect.js')({
document: '<path>' })` returns each screen as a JSON string, or those named in `boards`, which can name the design's
own symbols too, e.g. its logo: every layer's place in its screen, its
frame's stack, its styles and colour variables by name, and each instance's `symbol`, the kit's `component` it is and
its `overrides`, by the names of the layers they change, e.g. `Label stringValue` or `Input/Body layerStyle`. A whole
design is a lot of JSON: read a screen at a time, its outline first with `depth: 1`, whose layers say how many they
hold in `more`, then a part of it by its ID with `layer`. With `outline: true` it returns lines rather than JSON, a
layer a line, indented by depth, with its frame, symbol or style, overrides, text and font: a screen's structure at a
glance, with a text's first 60 characters, `…` where it goes on, as the JSON has it whole. A frame's `stack` has its layout as CSS too, a text's `font` its size, line height, spacing and case as the
file has them, a fill its gradient as CSS, and a layer that blends with what's under it its `blend`, e.g.
`multiply`. A drawing of the design's own, a group of shapes alone, is one layer with its number of `shapes`, unless
`shapes: true` reads every one. With `svg: '<folder>'`, the design's own drawings, e.g. a
logo, a map or a photo, go to that folder as SVG, or PNG for a picture, named by their layers, e.g. `river-ribbon.svg`;
each one's `file` names its file, and its `colours` which of the SVG's colours are colour variables, e.g. `#A8BAE8` as
`var(--sodalite-wash)`, the design's own or the theme's, to write in their place so the drawing follows the theme. A
picture a layer is filled with, e.g. a card's photo, goes there as its layer shows it, at 2×, named by its layer,
once however many layers show it, and the fill is `image <file>`. A script
can't write files, and a run-code tool returns at most what it can in time: a whole design can take longer than that,
so read it a screen at a time. Your
design tool's MCP server or plugin API reads the rest: the design's theme, in its document settings as `lyra-theme`
(`name`, `id`, `base`, `variables`, `css`, `scss`) and on its **Theme** page: use its Sass with `provideNbTheme({ name:
id })`, or its CSS over the base theme. To have them as files, run the plugin's `theme-files.mjs` with Node on the saved
design, `node "…/Contents/Sketch/theme-files.mjs" Design.sketch src/theme`, without Sketch: it writes
`<id>-theme.css`, `<id>-theme.scss` and `<id>-theme.json`; `<id>-colours.css`, the design's own colour variables as
custom properties, also the JSON's `colours`, and `<id>-typography.css`, its own text styles as classes, if it has any, each starting with the theme's ID. A class sets the case and letter spacing its style draws, none included, so a heading's own, e.g.
capitals a theme gives headings, don't change it; a text typed in capitals keeps them, as the app types them so too. A style
named for a size, e.g. `Greeting/Phone`, is one class that changes at Lyra's breakpoints, `.<id>-greeting`, and a class
per size that doesn't, `.<id>-greeting-phone`, for a text that keeps that size's look on another size's screen. Lyra ships no fonts: it names the families the theme uses, with the weights and italics the
design's texts take, in the CSS, the JSON's `fonts` and on the console, with a Google Fonts address for them, for the
app to load.

## Building it

With the design read and `lyra-kit.json` at hand:

- Use Lyra's component for every kit symbol in the design, with the inputs the steps above give; don't rebuild one
  from plain elements.
- Use the theme's CSS variables for colours and typography that have a variable or a text style, never their values.
- Lay out the screen with the frames' positions and spacing, as CSS layout around the components.
- Set what a component's `notes` say it needs to look as drawn, e.g. a badge's `position`.
- Read the component's `docs` page for inputs and content the design doesn't show.
- Compare a screenshot of the result with the design.
- A design with phone and laptop screens is one layout in code: the parts that show at one size alone take
  `*nbShownBelow="'md'"` or `*nbShownAbove="'md'"`, actions `collapse="menu" below="md"`, and a phone's drawer is a
  `fixed drawer` sidebar; the `Adaptive Layout` symbols' notes in `lyra-kit.json` show how. What changes in code with
  the size, e.g. how many tabs a header shows, follows `NbThemeService.breakpoint()`, a signal.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/design-kit-in-code/
