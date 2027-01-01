# Design kit in code

How a design made with Lyra's [design kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md) becomes an Angular app: its theme as files, each
screen's outline, and `lyra-kit.json`, the map from the kit's symbols and styles to Lyra's components, inputs and CSS
variables. The designer hands over the design file; `lyra-kit.json` and the plugin are on the kit's release, as [Get
the kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md#get-the-kit) lists.

**From a design to code, in short:**

1.  Write the design's theme to files with the plugin's `theme-files.mjs`, and load it in the app, as
    [Reading a design](#reading-a-design) shows.
2.  Read a screen's outline with the plugin's `inspect.js` and `outline: true`: its layers, instances and overrides.
3.  Look up each instance's symbol in `lyra-kit.json`: its component's `selector` and inputs, its look's inputs from
    `layerStyles`, and its `notes`. [From design to code](#from-design-to-code) has the steps.
4.  Lay the components out as the frames are, with the theme's CSS variables and typography classes for the design's
    own layers; **Lyra › Check design** lists what's the design's own, and `theme-files.mjs` writes its last check to
    `<id>-check.md`.
5.  Compare a screenshot of the result with the design.

* * *

## From design to code

`lyra-kit.json` is a map to look things up in by key, e.g. `jq '.components["button-group"]' lyra-kit.json` or
`jq '.layerStyles["Button/Filled/Primary/Default"]' lyra-kit.json`, rather than to read whole. It has:

-   `components`: each component's Angular `class`, `selector`, `docs` page and `inputs`, with how each is set in
    code; its `import`, the class a template's component imports to use it, or for one a service opens, e.g. a dialog, its `provide`, what the app's providers take, e.g.
    `provideNbDialog()`; its `symbols` and `starters` with the inputs they stand for; `follows`, the theme variables its own parts'
    corners, padding, gaps, sizes, borders, fonts and colours follow, which a theme sets for every instance; and
    `notes`, what its drawings take for granted that code does otherwise unless it's set, e.g. a badge drawn in its
    place, which is `position="inline"`.
-   `layerStyles` and `textStyles`: the CSS `variables` each style uses, `usedBy`, the component and inputs it stands
    for, and `follows`, the theme variables its border or font follows. Typography styles name their `typography`, its
    CSS variables, and the `class` that gives a text both, e.g. `h4 text-hint`.
-   `variables`: each colour variable's CSS variable and value, and `usedBy`: the components' texts and icons whose
    colour it is in a look, with the inputs it stands for there.
-   `states`: what each state means in code.

For each instance in a design:

1.  Find its symbol in a component's `symbols`, or its starter in `starters`: that's the component and the inputs its
    layout stands for, e.g. `Field/Large/Required/Hint` a field whose `size` is `large`, which its `inputs` say is the
    `fieldSize`: `jq -c --arg s 'Field/Large/Required/Hint' '.components | to_entries[] | select(.value.symbols[$s]) |
    {component: .key, inputs: .value.symbols[$s]}' lyra-kit.json`. A starter's `inputs` have `size: medium`, but in a
    design whose theme is made over a platform look, its `base`, e.g. `gnome`, the starters draw the look's own default
    size instead, e.g. a GNOME button `Button/Small/…` in its `Button/Filled/Primary/Default` starter: leave `size`
    unset there, as the look sets it.
2.  Look up the layer styles in its overrides in `layerStyles`: their `usedBy` gives the inputs for its look, such as
    `appearance`, `status` and `state`. It lists every combination that looks alike, e.g. a plain card and an outline
    one: take the one its other styles share, else the one with the fewest inputs set. A part without a layer style, e.g. a text, has its look in its colour: the
    variable's `usedBy` in `variables` gives the inputs for that layer. An instance without look overrides has its
    component's `look`, e.g. a button group's filled primary; a component's `parts` name the layers a design changes,
    with what it changes there. A colour no look stands for, e.g. a header's tab titles in `Text/Basic` where the kit
    draws them in `Text/Hint`, is the variable that part's colour `follows`, which the starters' `looks` of its component
    name, e.g. `Title Text` in `route-tabset-tab-text-color`: the app sets it on that instance, e.g.
    `--route-tabset-tab-text-color: var(--text-basic-color)`.
3.  Write the component's `selector` with those inputs, set as each input's `code` says. `state` isn't an input:
    `states` says what each one is.
4.  Text overrides are its content. An icon symbol `Icon/Outline/name` is `<nb-icon icon="name-outline" />`, and
    `Icon/Fill/name` is `<nb-icon icon="name" />`.
5.  Its `notes` say what to set for it to look as drawn, and its `docs` page has what the kit doesn't show, such as a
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
class="code">`, or, for `Display`, which has none of Lyra's, the typography file's `.<id>-display`, or its `css`
variables, e.g. `font-size: var(--text-display-font-size)`,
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

* * *

## Reading a design

Lyra's docs are there as Markdown too: each page at its address with `.md`, e.g.
`https://liquid-js.github.io/lyra/components/forms/button.md`, a component's description, examples' code, API and
theme variables in one file, and `https://liquid-js.github.io/lyra/llms.txt` lists them all.

Read the design with the plugin's `inspect.js`, `Contents/Sketch/inspect.js` in the plugin: `require('…/inspect.js')({
document: '<path>' })` returns each screen as a JSON string, or those named in `boards`, which can name the design's
own symbols too, e.g. its logo; a name it can't find stops it with the screens' names, and one that differs only in
punctuation, e.g. an export's `Project – Home` for `Project: Home`, finds its screen: every layer's place in its screen, its
frame's stack, its styles and colour variables by name, and each instance's `symbol`, the kit's `component` it is and
its `overrides`, by the names of the layers they change, e.g. `Label stringValue` or `Input/Body layerStyle`. A whole
design is a lot of JSON: read a screen at a time, its outline first with `depth: 1`, whose layers say how many they
hold in `more`, then a part of it by its ID with `layer`. With `outline: true` it returns lines rather than JSON, a
layer a line, indented by depth, with its frame, symbol or style, overrides, text and font: a screen's structure at a
glance, with a text's first 60 characters, `…` where it goes on, as the JSON has it whole, or whole with `fullTexts:
true`, e.g. to take a page's copy from it. A frame's `stack` has its layout as CSS too, a text's `font` its size, line height, spacing and case as the
file has them, a fill its gradient as CSS, a layer that's turned its `rotate`, in degrees clockwise, as CSS's `rotate`,
e.g. a tilted photo's `rotate 2deg`, and a layer that blends with what's under it its `blend`, e.g. `multiply`. A drawing of the design's own, a group of shapes alone, is one layer with its number of `shapes`, unless
`shapes: true` reads every one. With `svg: '<folder>'`, the design's own drawings, e.g. a
logo, a map or a photo, go to that folder as SVG, or PNG for a picture or a drawing with one, e.g. a photo in its
mount, named by their layers, e.g. `river-ribbon.svg`;
each one's `file` names its file, and its `colours` which of the SVG's colours are colour variables, e.g. `#A8BAE8` as
`var(--sodalite-wash)`, the design's own or the theme's, to write in their place so the drawing follows the theme. A
picture a layer is filled with, e.g. a card's photo, goes there as its layer shows it, at 2×, named by its layer,
once for each size it's shown at, and the fill is `image <file>`; without `svg`, the fill says how the picture
covers its layer as CSS, e.g. `image, object-fit: cover`, as Sketch centres it and crops what's past the layer. A drawing or picture is written as itself, without
what masks or clips it, e.g. a print cropped by its band: its frame says where it is on the screen, and the band's
frame where it's cut, which is CSS's `overflow: hidden` on the band. A picture bigger than what holds it, e.g. a
photo cropped by an arch, has its `crop`: its place in its parent in percentages of the parent's size, and the CSS
for an `img` in a box with `position: relative; overflow: hidden`, e.g. `left: -12.5%; top: 0%; width: 125%; height:
100%`, which can differ from one screen's size to another's. `svg` writes the drawings in a layer beyond `depth` too:
the layer lists their files in `deeper`. A script
can't write files, and a run-code tool returns at most what it can in time: a whole design can take longer than that,
so read it a screen at a time. Your
design tool's MCP server or plugin API reads the rest: the design's theme, in its document settings as `lyra-theme`
(`name`, `id`, `base`, `variables`, `css`, `scss`) and on its **Theme** page: use its Sass with `provideNbTheme({ name:
id })`, or its CSS over the base theme. To have them as files, run the plugin's `theme-files.mjs` with Node on the saved
design, `node "…/Contents/Sketch/theme-files.mjs" Design.sketch src/theme`, without Sketch: it writes
`<id>-theme.css`, `<id>-theme.scss` and `<id>-theme.json`; `<id>-colours.css`, the design's own colour variables as
custom properties, also the JSON's `colours`, and `<id>-typography.css`, its own text styles as classes, if it has any, those it uses from a kit copy
it keeps them in too, and `.<id>-display` where it uses the kit's
`Display`, each starting with the theme's ID: list it in the app's `styles` in `angular.json`, or load it from a Sass
file with `@use '<id>-typography'`, without the `.css`, which Sass then reads as CSS. A class sets the case and letter spacing its style draws, none included, and its alignment where it isn't the start, e.g. `text-align: end` for one aligned right, so a heading's own, e.g.
capitals a theme gives headings, don't change it; a text typed in capitals keeps them, as the app types them so too. A style
named for a size, e.g. `Greeting/Phone`, is one class that changes at Lyra's breakpoints, `.<id>-greeting`, and a class
per size that doesn't, `.<id>-greeting-phone`, for a text that keeps that size's look on another size's screen. Lyra ships no fonts: it names the families the theme uses, with the weights and italics the
design's texts take, in the CSS, the JSON's `fonts` and on the console, with a Google Fonts address for them, for the
app to load. A design saved after **Lyra › Check design** keeps its check, which it writes too: `<id>-check.md`, the
Check page's rows by kind, each with what to use in the app and its layers' IDs, and `<id>-check.json`, every finding.
Both name the boards that gained or lost layers since the check, which it may be out of date for; a design without a
theme gets these two alone, named after its file.

With a dark copy of the design, or of the kit, themed dark under a name of its own, add `--dark` and its file, e.g.
`node "…/theme-files.mjs" Design.sketch src/theme --dark "Design Dark.sketch"`: it writes `<id>-themes.scss` too, both
themes in one file, each registered by its own ID, e.g. `drumroll` and `drumroll-dark`, for `provideNbTheme` to switch
between. The dark file's own colours give the design's own colours of the same names their dark values, in
`<id>-colours.css` under the dark theme's class, e.g. `.nb-theme-drumroll-dark`, and in the JSON's `darkColours`: keep
a colour's dark value in the dark copy under the light one's name, e.g. `Drumroll/Ink` in both, as the kit's own colours
are. The console names the design's colours the dark file has none of, which keep one value in both schemes.

For an app on one of Lyra's [platform looks](docs/native/platform-looks), add `--look` and the look, e.g. `node
"…/theme-files.mjs" Design.sketch src/theme --look gnome`: it writes `<id>-gnome-look.scss`, the look's theme from the
design's brand, its primary and fonts, with the design's other values merged over it, registered by the theme's ID in
place of `<id>-theme.scss`, and `<id>-gnome-look.json`, what went where. A value the look sets itself, e.g. its
surfaces, paddings or corners, stays the look's, as the look's structure CSS is drawn with it: the console and the JSON's
`dropped` list each with both values. `--keep` keeps them all, and `--keep=card-border-radius,…` those named, e.g. a
corner that's part of the brand. A design that starts from the look's theme, as its `base`, keeps all its values. With
`--dark` too, the file registers both schemes over the look; give `nbPlatformThemes` their IDs, so the system's colour
scheme picks between them:

```ts
provideNbTheme({ name: 'drumroll', themes: nbPlatformThemes('gnome', { light: 'drumroll', dark: 'drumroll-dark' }) });
```

## One screen, step by step

A site's home page, `Home · Laptop`, from the design to its template:

1.  Read its outline, `inspect.js` with `{ boards: ['Home · Laptop'], outline: true, depth: 2 }`: the layout, e.g.
    `Site Layout/Laptop`, and its sections, each a frame with its place and stack, e.g. a hero, a band of figures and
    a row of cards.
2.  The layout's instance and its overrides are the app's shell: its symbol's `notes` in `lyra-kit.json` say how its
    header, tabs and footer are written, once, around the router's outlet, with the logo swapped into `Brand`.
3.  Read each section by its ID with `layer`, and look each instance up: a `Card/Outline` frame holding `Card Media`,
    `Card Body` and `Card Footer` parts is an `<nb-card appearance="outline">` with `nbCardMedia`, `<nb-card-body>` and
    `<nb-card-footer>`; a `Tag/Outline/Success/Default` starter is `<nb-tag appearance="outline" status="success">`.
4.  What the check lists as the design's own is CSS: a band, e.g. a frame filled with `Palette/Basic/800`, is a section
    with `background: var(--color-basic-800)`; its texts in `Text/Alternate` take `text-alternate` or `color:
    var(--text-alternate-color)`; a headline in the design's own `Hero/Laptop` style is the `<id>-hero` class from
    `theme-files.mjs`; a picture cut to a shape is its `file` with a CSS `mask` or `clip-path`, the shape exported
    with `svg`.
5.  Lay the sections out as their frames are: a stack is the flexbox its `css` gives, and frames placed side by side
    are a grid, with the gaps between them. The page's sides come from the layout's gutter, `--nb-layout-gutter`,
    which the theme's `layout-padding` sets.
6.  Draw it at the other sizes the design has, e.g. `Home · Phone`, from the same template, with media queries at
    Lyra's breakpoints, and compare a screenshot at each width with the design's export.

## Building it

With the design read and `lyra-kit.json` at hand:

-   Use Lyra's component for every kit symbol in the design, with the inputs the steps above give; don't rebuild one
    from plain elements.
-   Use the theme's CSS variables for colours and typography that have a variable or a text style, never their values.
-   Name your own classes apart from Lyra's typography and text colour classes, which are global: `.h1` to `.h6`,
    `.subtitle`, `.subtitle-2`, `.paragraph`, `.paragraph-2`, `.caption`, `.caption-2`, `.label`, `.code` and
    `.text-*`, e.g. `.halt-label` rather than `.label`. They're for templates: a component's styles, which Angular
    builds apart, can't `@extend` them, and take a style's CSS variables instead, e.g. `var(--text-label-font-size)`.
-   Lay out the screen with the frames' positions and spacing, as CSS layout around the components.
-   Set what a component's `notes` say it needs to look as drawn, e.g. a badge's `position`.
-   Read the component's `docs` page for inputs and content the design doesn't show.
-   Compare a screenshot of the result with the design.
-   A design with phone and laptop screens is one layout in code: the parts that show at one size alone take
    `*nbShownBelow="'md'"` or `*nbShownAbove="'md'"`, actions `collapse="menu" below="md"`, and a phone's drawer is a
    `fixed drawer` sidebar; the `Adaptive Layout` symbols' notes in `lyra-kit.json` show how. What changes in code with
    the size, e.g. how many tabs a header shows, follows `NbThemeService.breakpoint()`, a signal. Blocks that come in
    another order at another size, e.g. a page's figures under its picture on a phone and beside it on a laptop, are
    ordered with CSS, e.g. grid areas in a media query at the breakpoint; blocks that differ too are each an
    `<ng-template>`, written once, which each size's markup places with `ngTemplateOutlet`.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/design-kit-in-code/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
