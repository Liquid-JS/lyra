# Scripting the design kit

Lyra's [design kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md) comes with a Sketch plugin whose scripts an agent, or a script runner, uses
to design through Sketch's plugin API: apply a theme, check a design, place and change the kit's symbols. A run-code
tool, e.g. a design tool's MCP server, runs them with `require()`, from `Contents/Sketch/` in the plugin. The kit, its
plugin and `lyra-kit.json` are on the kit's release, as [Get the kit](https://liquid-js.github.io/lyra/docs/guides/design-kit.md#get-the-kit) lists.

**Before you start**, what costs scripts the most time:

-   Parse what a script returns: `helpers.js`'s functions and the plugin's scripts return JSON text, e.g.
    `JSON.parse(setOverrides({ … })).missing`, and a theme's or an update's run a promise of it.
-   Resize a board or frame with `helpers.js`'s `resizeLayer`, never by setting its `frame`, `layer.frame = …` or
    `frame.height = …`, which scales everything in it, e.g. cards squashed when a page grows: Sketch resizes a board's
    or frame's layers with it unless they're pinned. Set a frame's size as you make it, before anything goes in it.
-   List an instance's overrides before you set them, `setOverrides({ document, layer, list: true })`, and name each by
    the end of its path, e.g. `'Label Text stringValue'`, which finds it in any of the component's looks, a checked
    checkbox's or an unchecked one's.
-   Read what a helper couldn't do in its result, as it carries on rather than throw: `setOverrides` and `placeSymbol`
    list the names they didn't find in `missing`, with the instance's overrides in `available`, and the values they
    didn't find, e.g. a style's or an icon's name, in `unknown`, an object of each override with its value, e.g. `{
    'User symbolID': 'Icon/Outline/email-outline' }`, so test it with `Object.keys`, not `length`, and the names
    that fit several overrides in `ambiguous`, with the overrides each could be, e.g. `text` on a stepper step with
    an index and a label. Layers of one name in one place are all set, and listed in `duplicates` with how many. An override the kit's symbol doesn't let change, a part its component draws the same
    in every use, is in `locked`, with what it shows and, for a theme's colour, the theme variable to change instead.
    Each item `placeSymbols` couldn't place has its `error`, and the others have these as `setOverrides`
    returns them.
-   Swap an instance for another symbol with `unwrap.js` and its `symbol`, which keeps its texts and looks, rather than
    by `symbolId`.
-   An instance inside a kit symbol keeps its size when its text changes, e.g. a stepper's steps, whose longer labels
    run past them, and past the stepper's sides at its first and last step: for labels longer than the kit's, compose the
    stepper from its `Stepper Step` parts in a stack of your own.
-   A field's textarea shows more of its text when its instance is taller: give it the height, which `setOverrides` keeps.
-   The kit's names are the theme's variables': background colours are `Background/Alternative/…`, as
    `background-alternative-color-1`, and texts on them `Text/Alternate`, as `text-alternate-color`.

## The plugin's scripts

To apply a theme to the kit, run the plugin's theme script, `Contents/Sketch/theme.js` in the plugin, with the document,
the base theme, the theme's name and its variables: `require('…/theme.js')({ document: '<path>', base: 'dark', name:
'Drumroll', theme: { 'border-radius': '0.75rem' } })`. Without a `base`, the theme goes over Default; a look's
theme, e.g. `base: 'gnome'` or `'gnome-dark'`, is a base too, for a design for that platform; the `name` gives
the theme its `id`, e.g. `drumroll`, which `provideNbTheme` takes. A variable's name starts with its group, as
`tokens.json` has it, e.g. `text-heading-1-font-size` or `button-filled-primary-background-color`; `jq -r
'paths(objects and has("$value")) | join("-")' tokens.json` lists those with a token's value, and `jq -r '.. |
objects | .["$extensions"]?["io.github.liquid-js.lyra"]?.css? // empty | keys[] | ltrimstr("--")' tokens.json` the
rest, which each group keeps as CSS in its `$extensions`, e.g. `text-label-text-transform`, `text-label-letter-spacing`
and paddings; `jq -r '.components.alert.follows[]' lyra-kit.json` lists a component's, e.g. the alert's. A name that isn't a variable stops the script before it applies anything, with the name it likely meant. A typography's case and letter
spacing are variables too, e.g. `text-heading-1-text-transform: uppercase` and `text-heading-1-letter-spacing:
0.04em` for headings in spaced capitals, which the kit's text styles and the app's headings follow. Values are CSS, as in the app:
another variable is `var(--text-basic-color)`. A status's `color-<status>-500` gives its other shades and transparencies, and
`color-basic-600` the greys, as the Theme Editor makes them, unless the theme sets them too. `theme` is the whole
theme each time: a variable left out goes back to the base's, which the result warns of. To change a few, e.g. the
contrast fixes its warnings name, pass them with `merge: true`, which applies them over the recorded theme, and `null`
for one to go back to the base's. A value that isn't CSS text, e.g. `null` without `merge`, stops the script before it
applies anything. Name the
document by its path: copies of a file share its ID. The first theme applied to a document changes everything that follows it, which
takes from a few minutes to a quarter of an hour for the whole kit; meanwhile, a terminal reads where it is, `defaults
read com.bohemiancoding.sketch3 lyra-theme-progress`, its `phase`, e.g. `symbols`, as its `step` of the 9 it goes
through, how far it is through the phase's `items`, e.g. `{ "done": 812, "of": 2890 }`, when it last said so, `at`,
every few seconds, and the `seconds` each phase before it took, then when it `finished`, as no script can while it
runs; after that, it changes only what follows the variables whose values changed, in seconds, and `full: true`
changes everything again. macOS slows an app it doesn't show down many times over after a minute or two, with App Nap,
e.g. Sketch behind other windows or with the display off overnight, which can stretch a first theme to hours: keep
Sketch in sight while it runs, or turn App Nap off for Sketch, `defaults write com.bohemiancoding.sketch3
NSAppSleepDisabled -bool YES`, and restart it. It works in Sketch's turns: it returns a promise, so a run-code tool may return, or time out,
before it's done, and Sketch runs other scripts only after it, so they wait, or time out too. When it's done, the
document's `lyra-theme-result` setting has what changed, as an object, which the call itself returns as JSON text, with `finished`, or the `error`, with the `phase` it was in,
e.g. `symbols`; read it before running other scripts on the document. A run started while another is still going, e.g.
one a tool runs again after it timed out, leaves it to finish and returns `alreadyRunning`, until the other has said
nothing for two minutes, e.g. as Sketch quit; a run that changes nothing
keeps the result before it, with `checkedAgain`. Its `check.js` is Lyra › Check design:
`require('…/check.js')({ document: '<path>' })` lists what a design does beyond the kit and its theme, and puts it on
the design's Check page, which `board: false` leaves out, and every finding in its `lyra-check` setting: first what may
be a slip, e.g. a colour not linked to a colour variable, then what's the design's own, e.g. its text styles. It returns, as JSON text, as the plugin's other
scripts do, the counts by kind and 50 rows at a time, as the Check page lists them, e.g. one row for a symbol of your
own on every screen, with its count, boards and first layers' IDs, so they fit a tool's reply: `kind` lists one kind's,
e.g. `'Own drawing'`, `offset` the page from the `next` it gave, `each: true` the findings one by one, and
`again: false` the last check's, without checking again. A big design's check can outlast a run-code tool's timeout,
and Sketch runs nothing else until it's done: meanwhile a terminal reads where it is, `defaults read
com.bohemiancoding.sketch3 lyra-check-progress`, the `board` it's on as its `step` of the boards, then the `Check page`,
then when it `finished`, or its `error`; then `again: false` lists what it found. Its `mirror.js` is Lyra › Mirror for right to
left, for the screens you name: `require('…/mirror.js')({ document: '<path>', boards: ['Home · Phone'] })`. Its
`unwrap.js` is Lyra › Unwrap starters, for the layers you name, and swaps each for `symbol` with its look:
`require('…/unwrap.js')({ document: '<path>', layers: ['<ID>'], symbol: 'Tag/Small/Plain' })`, or a symbol named short
of a part's place or state, e.g. `Button Group Toggle/Large/Rectangle`, for each in its own, `…/First`, `…/Middle` or
`…/Last`, or `Checkbox/Large`, a checked one to `Checkbox/Large/Checked`; a starter without an icon unwrapped to a
symbol with one, e.g. `Icon Start`, gives the icon its label's colour. An instance that isn't a
starter is swapped for `symbol` with its overrides kept by layer name, e.g. a field for its `Field/…/Error` with its
label. Each is a new instance: its result is `{ unwrapped: [{ id, was, from, to }] }`, each one's `id`, the `was` of
the one it replaced and the symbols it went `from` and `to`. Its `update.js` is Lyra ›
Update from kit: `require('…/update.js')({ document: '<path>' })`; a big design's update can outlast the tool's
timeout too, and `defaults read com.bohemiancoding.sketch3 lyra-update-progress` reads its `phase` meanwhile, then
when it `finished`, and the design's `lyra-update-result` setting what it changed. Its `swap-library.js` is Lyra ›
Swap kit copy, which moves boards to another copy of the kit by name, e.g. to the one themed dark:
`require('…/swap-library.js')({ document: '<path>', boards: ['Settings'], to: '<dark copy path>' })`, `from` for
what comes from one copy alone, and `copy: '{name} · Dark'` to swap a copy of each board, beside it, instead. It moves
the boards' symbols, the symbols, styles and colours their overrides choose, their styles, each text keeping its
alignment, and their colours, the boards' own fill among them. It returns the counts of each, the names the copy
lacks in `missing`, the design's own symbols and styles, which every board shares, in `ownSymbols` and `ownStyles`,
and `rawColours`, those not linked to a colour variable, with a `note` on each and on copies built from different
kit versions; the design's `lyra-swap-result` setting keeps it, and `lyra-swap-progress` says which board it's on.
Its `helpers.js` has `placeSymbol`, which places a
symbol, e.g. a starter, in a frame at a place and size with its overrides by name, in one call: `placeSymbol({
document: '<path>', symbol: 'Button/Filled/Primary/Default', parent: '<frame ID>', frame: { x: 24, y: 24 }, overrides:
{ 'Label stringValue': 'Join' }, kit: '<kit path>' })`, `kit` for a symbol the design doesn't use yet, and
`placeSymbols`, which places many, e.g. a table's cells, in one call, `placeSymbols({ document: '<path>', kit: '<kit
path>', items: [{ symbol: 'Table Cell/Middle', parent: '<frame ID>', frame: { x: 0, y: 48, width: 160 } }, …] })`; it has
`resizeLayer`, which resizes
a board or frame without scaling what's in it, or any other layer but a group, which fits what's in it, e.g. an instance, `require('…/helpers.js').resizeLayer({ document: '<path>', layer:
'<ID>', height: 1800 })`, and `setCalendarMonth`, which sets a calendar instance to a month, with its title,
weekdays and days, and the days in its other looks: `setCalendarMonth({ document: '<path>', layer: '<ID>', month:
'2026-11', firstDay: 1, selected: [28], today: 27, disabled: [30] })`, and `setSelectedTab`, which makes another of an
instance's tabs the selected one, e.g. a header's, by its title or its number from 1, or none with `tab: null`, e.g. on a
home page that isn't a section: `setSelectedTab({ document: '<path>', layer: '<ID>', tab: 'Shed' })`, and `setPressed`, which presses another of a button group's toggles, by its
text or its number from 1, as code presses any of them: `setPressed({ document: '<path>', layer: '<ID>', toggle: '60 min' })`,
and `setProgress`, which sets a progress bar or ring, or a starter with one, to a value from 0 to 100: the kit draws
them in steps of 10, so it takes the nearest, and one that shows its value shows the one given, e.g. `37%` on the 40%
bar: `setProgress({ document: '<path>', layer: '<ID>', value: 37 })`. `setCalendarMonth`'s `marked` days get a dot, e.g. those with an event,
a range calendar's `range: [12, 15]` its first, last and in-between days,
and a month whose days take six weeks the calendar's `…/6 Weeks` symbol, and four its `…/4 Weeks`, as code shows each.
`setOverrides` sets an instance's overrides by the layers' names, as `inspect.js` names them, rather than by the IDs
Sketch keeps: `setOverrides({ document: '<path>', layer: '<ID>', overrides: { 'Tabs/Tab 2/Title Text
stringValue': 'Inbox', 'Tag/Body layerStyle': 'Tag/Filled/Warning/Default' } })`, with a style, symbol or colour
variable by its name, and a picture, e.g. a `Card Media`'s or a swatch's `Image image`, by its file's path. A name
can be the end of the layers' way where one override alone ends so, e.g. `'Label Text stringValue'` for a checkbox
starter's `Checkbox/Medium/Checked/Label Text`, whichever look it has. `text` sets the text of an instance with
one, e.g. a button's, a tag's or a starter's label, whatever its layer is named: `{ text: 'Join' }`; one with more,
e.g. a current stepper step's index and label, takes the end of a path, `'Label Text stringValue'`. A component's
layer names are its `parts` in `lyra-kit.json`. A part a design shows or hides takes `true` or `false`, e.g.
`'Label isVisible': false` for a checkbox without a label, which code names with an `aria-label`, or
`'Title Text isVisible': true` for an alert's title. It lists what it couldn't find, and the
overrides there are. It lays the instance out as its new texts and symbols need and returns its `frame`, e.g. a
button's width after a longer label, as `placeSymbol` does: place what's beside it from that. An override set
through Sketch's API, `override.value = …`, leaves the frame as it was until Sketch lays it out later, so a size read
in the same script is the old one. An empty text shows nothing, keeping its line, e.g. `'Description Text
stringValue': ''` for a list item without its description, where Sketch's API would keep the symbol's own; a field
without a hint is `Field/…/Plain`, without that line, as code lays it out. With `list: true` and no `overrides`, it returns the instance's
overrides by those names, with their values. A slot swapped to another symbol, e.g. `'Second Action symbolID':
'Button/Medium/Round'` in a layout's header, keeps the overrides you set inside it wherever the new symbol has a
layer of the same name, e.g. its label and look, and the result counts them in `kept`. `makeLogo` makes your logo's
symbol from its layers, as the layouts' `Brand` slot takes it: `makeLogo({ document: '<path>', layers: ['<mark ID>',
'<wordmark ID>'], name: 'Brand/Saltwake' })`, its layers in reading order, the mark first for a left-to-right logo
whose mark comes first, returns its `symbolId`, to swap into `Brand`. The check counts a logo as yours, not its
texts and shapes, so its wordmark needs no text style. An instance of it takes its
symbol's size, so a smaller logo, e.g. a tablet header's, is a symbol of its own at that `height`: `makeLogo({ …, name:
'Brand/Saltwake Small', height: 24 })`. `addTextStyleSize` makes a text style of your own at another size from one
the document has as its own, not a library's, the same font, colour and case, with the line height in proportion unless you give one, or changes it if
it's there, e.g. a hero's tablet size: `addTextStyleSize({ document: '<path>', from: 'Hero/Laptop', name:
'Hero/Tablet', fontSize: 40 })`. For a style you keep in a kit copy, run it on the kit copy, where the style is its
own, and save the copy. `placePicture` places a picture from a file at its own proportions, from a `width`
or a `height`, or covering a box, cropped as `object-fit: cover` does, from both: `placePicture({ document: '<path>',
path: '<file>', parent: '<frame ID>', frame: { x: 0, y: 0, width: 358, height: 200 } })`. It returns the layer's
`id` and `frame`, and `tooBig` for a picture far bigger than it's shown, which makes the design heavy: make it about
twice its frame's size first, e.g. `sips -Z 800 photo.jpg --out small.jpg`.

## Sketch's API

Sketch's plugin API, as a run-code tool uses it, has a few traps:

-   Resizing a frame scales what's in it, unless it's a stack or its layers are pinned: size a board before you place
    layers in it, or resize it after with `helpers.js`'s `resizeLayer`, which keeps its layers as they are.
-   A frame clips what's in it, as a board does: `frame.clipsContents = false` lets it show past its edges, e.g. a
    picture that bleeds into the page's margin.
-   Round a layer's corners with `style.corners.radii`, e.g. `[8, 8, 0, 0]` for its top ones, from the top left
    clockwise: setting `style.corners` to an object, e.g. `{ radius: 8 }`, throws.
-   Find a document by its path, never by what's selected or its ID: a copy of a file has the same ID, so with the
    design and a copy of it open, an ID names either. Sketch gives a path encoded, e.g. a space as `%20`, so decode it,
    `decodeURIComponent(String(doc.path))`, and a file in `/tmp` as `/tmp/…` or `/private/tmp/…`; the kit's scripts
    take either, and your own should compare paths so too.
-   Sketch reads a text override as Markdown: `*` and `_` make emphasis, and `[` and `]` a link, e.g. a transcription's
    `[...]` shows as an underlined `...`. `helpers.js` writes them with a backslash before each, which Sketch shows as
    they are, unless you pass `markdown: true`; give an override of your own its text so too, e.g. `'CHOL\\[ERA\\]'` in a script.
-   Set a layer's size as a whole frame, `layer.frame = { x, y, width: 358, height }`: setting `frame.width` alone
    doesn't take on some layers, e.g. an instance just unwrapped.
-   Open a document before the kit's scripts work on it, `sketch.Document.open(path, (error, doc) => …)`: they find
    the open one by its path.
-   A script can't read files: give it the theme's variables, or anything else it needs, in the script. It can
    `require()` a module of your own by its absolute path, as it does the plugin's, e.g. helpers you write for your
    screens, which Sketch reads again each time, so you can change them between calls.
-   A text style's look changes through a text: setting its `style`'s properties, e.g. `textTransform`, doesn't take,
    and reading them gives nothing. Set them on a text in that style, and give the style that text's look,
    `shared.style = text.style`. A text's `style.fontSize` can read `NaN`, whatever it is: read it from
    `text.style.toJSON().fontSize`.
-   A line is dashed with numbers, `style.borderOptions = { dashPattern: [6, 4] }`, as a chart's dashed series is drawn.
    A layer with a style loses its dashes when the style syncs, so give a chart's dashed line the kit's
    `Chart Mark/Dashed/…` style, which has them.
-   In a stack, a frame sizes to its content, so one whose layers are placed on their own collapses: set its
    `horizontalSizing` and `verticalSizing` to `sketch.FlexSizing.Fixed`; they read back `null`, whatever they are.
-   To see a layer as it is, export the board it's on: a frame or an instance exported alone loses what clips it, e.g.
    a card's corners on its picture, which the board shows.
-   Link a colour to a colour variable with `fill.swatch = swatch`, a text's with `style.textSwatch = swatch`, or an
    override's with `swatchValue = swatch`, a plain layer's fill too. A swatch's `referencingColor`, a library's or the
    design's own, can be undefined, throw or give another colour where Sketch takes a colour, e.g. a fill's or an
    override's value or a board's background, e.g. a gold that comes out blue, and as a fill's `color`, `{ fill:
    'Color', color: swatch.referencingColor }`, it can crash Sketch: link the swatch itself, `{ fillType: 'Color',
    swatch }`, and give a board a fill linked to it.
-   Swap an instance's symbol with `unwrap.js` and the `symbol` to swap to, which keeps its overrides, its texts, styles
    and colours, wherever the new symbol has a layer of the same name, e.g. a progress bar's `Track` and `Value` as it
    goes to another size, and gives it the new symbol's width unless you'd resized it, or the `width` you pass, e.g. a
    full-width button's: a width set in the same script afterwards can be undone as Sketch lays out its overrides. `instance.symbolId =
    master.symbolId` keeps some of them alone, and a starter swapped so loses its look and label, which are inside it.
    The colours a starter gives as overrides, e.g. a checked checkbox's mark, which follows
    `checkbox-basic-checked-checkmark-color`, are copied as they are: after a theme changes such a variable, unwrap the
    starter again, or set the override, e.g. `Mark fillColor`.
-   Give an instance its `parent` before you set its overrides: one that isn't in the document yet has no `overrides`
    to set.
-   A script that runs longer than a run-code tool waits, e.g. dressing a layout or checking a big design, still runs
    after the tool times out, and Sketch runs the next scripts only after it: before running one again, read the document
    to see whether it's done, e.g. the layers it makes or the setting it keeps its result in.
-   A stack lays out its top layer first, and a layer you add goes on top: add a stack's layers last to first, or set
    each one's `index`, else they come out in reverse.
-   Make a text style of your own by pushing it onto the document's styles, `document.sharedTextStyles.push({ name,
    style: text.style })`, and a layer style onto `document.sharedLayerStyles`; `sketch.SharedStyle.fromStyle` still
    works, but Sketch logs that it's deprecated.
-   A script that times out at a run-code tool still runs to its end, and what it logs can come with the next call's
    result.
-   An instance doesn't resize to its overrides by itself: after changing a text in a tag or a button, call
    `instance.resizeWithSmartLayout()` so it grows with it; a text of your own with a fixed width wraps again after
    `text.adjustToFit()`, which can move it too: set its `frame.x` and `frame.y` again after.
-   An empty text override goes back to the symbol's own text, e.g. a user's title to "Designer": to leave a text out,
    use a symbol without it where the kit has one, e.g. `User/Picture/…` for the picture alone, or a single space, which
    keeps its line.
-   A group's frame follows its layers: moving or resizing a layer can move the group's origin, and the other layers'
    places in it. Use a frame for layers you place yourself.
-   An override that swaps a symbol holds the master's `symbolId`, not its layer `id`, which Sketch takes and ignores:
    the design's `getSymbols()` names the kit's symbols it uses.
-   Add the kit as a library once, with `Library.getLibraryForDocumentAtPath`, and `remove()` the `Library` it gives when
    you're done. A library has no path: to find it again in `Library.getLibraries()`, match its `id`, the kit copy's
    document ID, which each copy `kit-copy.mjs` makes has of its own. After the kit changes, e.g. its theme, save it and run `update.js` on the design a
    few seconds later, as Sketch reads a changed library again after a moment: if nothing updated, run it again. It
    syncs the kit's symbols, whose layers carry its looks, and the colour variables your own layers use, e.g. a
    backdrop's, in their fills, borders, texts and shadows, and in instances' colour overrides. The styles your own layers and overrides use, e.g. a starter's unwrapped look, sync only with Sketch
    the active app, not behind a terminal, and the Mac's screen unlocked: it brings the design's window forward, gives
    a style it couldn't sync another copy of it that's up to date where the design has one, and counts those that still
    differ from the kit's in `stylesFromMenu`. Bring Sketch to the front, `osascript -e 'tell application "Sketch" to
    activate'`, and run it again, or accept Library Updates in the design's window. It returns a promise, and keeps
    its result in the design's `lyra-update-result` setting, with when it `finished`: a big design takes half a minute,
    which a run-code tool may time out before. Don't import a library style again to update it:
    Sketch adds another copy, and the layers stay on the old one.
-   Import a kit style or colour variable where a layer takes it, not ahead of it: Sketch keeps a library's style or
    colour variable in the design only while a layer uses it, so one imported for later can be gone by the next script,
    and a lookup by its name then fails, or a fill given it throws.
-   A text's `style.fontWeight` is on Sketch's scale, 0 to 12, not CSS's 100 to 900: 5 for 400, 6 for 500, 8 for 600 and 9 for 700. It
    reads `null`, and Sketch shows the family's face nearest to it, which can be a lighter one, e.g. Bold for 800. Set a
    CSS weight with `helpers.js`'s `setFontWeight({ document, layers: ['<text ID>'], weight: 800 })`, or `styles: ['Hero/Laptop']` for text styles of your own: it tries the faces around it until the text shows that weight's, and
    lists in `missing` those whose family has no such face. A font's PostScript name as its `fontFamily` falls back to
    Helvetica.
-   A text with one of the kit's text styles goes back to the style's font, size, line height, spacing, alignment and
    colour when Sketch syncs the style, after the script or on the next library update: to change them on one text,
    take it off the style first, `text.sharedStyle = null`, or give it a text style of the design's own, e.g. one for
    each colour you set texts in, which `theme-files.mjs` writes as a class. `theme.js` and
    `update.js` keep each text's alignment, e.g. a right-aligned price, as they sync the styles; Sketch's own Library
    Updates don't.
-   Sketch has the fonts installed when it started: a text given a family it doesn't have keeps the one it had, e.g.
    a new text's Helvetica, so `text.style.fontFamily = 'Gloock'`, then reading `text.style.fontFamily`, tells whether a
    font you've installed needs Sketch to start again before you use it.
-   A shape's kind is set as it's made, e.g. `new sketch.ShapePath({ shapeType: sketch.ShapePath.ShapeType.Oval, … })`:
    setting `shapeType` afterwards leaves it a rectangle.
-   A layer's blurs are `style.blurs`, a list, e.g. `style.blurs = [{ blurType: sketch.Style.BlurType.Background,
    radius: 24, enabled: true }]` for what's behind a translucent menu, or `BlurType.Glass` for Liquid Glass; setting
    `style.blur` does nothing.
-   `sketch.find()` takes a selector whose parts, split by commas, must all match, e.g. `SymbolMaster, [name="Button/…"]`:
    `'ShapePath, Shape'` finds nothing, as no layer is both. Find each kind on its own and join the lists.
-   Sketch reads a library from its saved file: save a kit copy, e.g. one you just made with `kit-copy.mjs` and themed,
    before you add it as a library, and again after you change it.
-   Closing a document from a script saves it: to read a design without changing it, open a copy.
-   The kit has thousands of layers: read what you need into plain objects in one script, rather than the whole
    document, and save as you go.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/scripting-the-design-kit/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
