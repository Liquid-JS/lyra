# Design kit

Lyra's design kit has the components as symbols for design tools, made from the components themselves in the default
theme: every size, shape, appearance, status and state they have in code, with the theme's colours as colour
variables and its typography as text styles. It's for Sketch; Figma and Penpot follow.

`lyra-kit.json` comes with it and maps everything in the kit to code: each symbol to its component and inputs, each
style to the inputs it stands for, each colour variable to its CSS variable. Developers and agents use it to turn a
design into Angular.

**A first screen, in short:**

1. Apply your theme to your copy of the kit, as [Your brand](#your-brand) says, and add the kit as a library.
2. Place the layout for the screen's size, e.g. `Adaptive Layout/Laptop`, or `Site Layout/Laptop` for a website, and
   swap its `Brand` for your logo's symbol.
3. Place starters for the controls, e.g. `Button/Filled/Primary/Default`, then unwrap them to the size and shape you
   need, as [Design with it](#design-with-it) says. `lyra-kit.json` names a component's starters and symbols, e.g.
   `jq -r '.components.alert | (.starters, .symbols) | keys[]' lyra-kit.json`.
4. Compose cards, lists and tables from their parts, as [Compose your screens](#compose-your-screens) says.
5. Apply the theme in the design, and run **Lyra › Check design**: it lists what's the design's own.

Read the sections below as you need them. Note how each screen is reached, e.g. from which tab or button, where the
design doesn't show it: the app's flows need it.

**From a design to code, in short:**

1. Write the design's theme to files with the plugin's `theme-files.mjs`, and load it in the app, as
   [For agents](#for-agents) shows.
2. Read a screen's outline with the plugin's `inspect.js` and `outline: true`: its layers, instances and overrides.
3. Look up each instance's symbol in `lyra-kit.json`: its component's `selector` and inputs, its look's inputs from
   `layerStyles`, and its `notes`. [From design to code](#from-design-to-code) has the steps.
4. Lay the components out as the frames are, with the theme's CSS variables and typography classes for the design's
   own layers; **Lyra › Check design** lists what's the design's own.
5. Compare a screenshot of the result with the design.

---

## What's in it

- **Colour variables**: the theme's colours, named by what they're for. `Palette/Primary/500` is
  `--color-primary-500`, `State/Primary/Hover` is `--color-primary-hover`, `Background/Basic/2` is
  `--background-basic-color-2`, `Text/Hint` is `--text-hint-color`, and `Text/Control/Warning`, the text on a warning
  fill, is `--text-control-warning-color`.
- **Text styles**: the theme's typography in each text colour, such as `Heading/H1/Basic` or `Caption/C1/Hint`, a
  `Display` size above the headings and `Code` in the theme's third typeface, and components' own fonts, such as
  `Input Text/Medium/Hint`.
- **Symbols**: one for each layout a component has, named by the inputs that change its size or arrangement.
  `Button/Medium/Rectangle/Icon Start` is a medium, rectangular button with an icon before its text. Its texts have
  the fonts of its size.
- **Looks**: layer styles, named by the inputs that change them, such as `Button/Outline/Danger/Hover` for a button's
  `Body`, with the colours of its texts and icons, which are colour variables.
- **Starters**: a symbol with its look chosen, ready to place, such as `Button/Outline/Danger/Default`. Each
  component's board shows its starters by input, with every symbol below them.

Names read the way the inputs do in code: `size`, `shape`, `appearance`, `status`, then the state.

---

## Design with it

Place a starter for a medium component with its look ready, or the symbol for the size and shape you need, and
change it in its overrides:

- **Look**: choose the layer style for the part that has one, e.g. `Button/Ghost/Basic/Default` for a button's
  `Body`, and the colour variables for its texts and icons, e.g. `Text/Basic` for its `Label` and `Icon`. A starter
  shows which colours go with each style, and `lyra-kit.json` lists them as its `looks`, e.g. a filled warning tag's
  label in `Text/Control/Warning`.
- **Size and shape**: swap a symbol you placed for another, e.g. `Button/Small/Round`. Its look stays, and its texts
  take the new size's fonts. A starter's look is set inside it, so first choose **Lyra › Unwrap starters** with the
  starters, or the screens that hold them, selected: each becomes the symbol it holds, with the starter's look and
  your overrides set on it, and then keeps them when you swap it. Place every control of a size first, then unwrap
  them together: in a script, `unwrap.js` takes them all and the `symbol` for that size, e.g. primary and danger
  buttons to `Button/Large/Round` at once, each keeping its own look. A state is part of the look, so place the
  starter of the state you want: a toggle's `On` starter unwrapped to `Toggle/Medium/Off` still looks on.
- **Texts and icons**: override the text; an icon is its `Glyph`, any `Icon/Outline/…` or `Icon/Fill/…` symbol, and a
  phone input's flag its `Flag`, any `Flag/…` symbol, e.g. `Flag/GB`, which `lyra-kit.json`'s `flags` lists.
- **Components inside components**, such as a dialog's buttons or a table's paginator, are the kit's symbols too, with
  their own overrides.
- **Values**: swap a symbol for the one that shows yours, e.g. `Progress Bar/Bar/Medium/30%`, or
  `…/30%/Value` with its value in it, or
  `Slider/Medium/Single/70%`, a calendar's day for its `Calendar Cell/…/Selected`, `Today` or `Range Start`, and
  `…/Marked` for a day with a dot, e.g. an event, or a stepper's step for its `Stepper Step/…/Completed`, `Current` or
  `Upcoming`, or a page indicator for its current page, `Page Indicator/Page 1` to `/Page 5`. A row of calendar days of your own, e.g. a fortnight's strip, is an `nb-calendar` with `weeks` in code.
  A user with a picture is `User/…/Image`, whose `Image` takes yours. A picture covers its place whatever its shape,
  cropped as code crops it, as do a swatch's and a card's media.
- **Swatches**: `Swatch/…` for a colour, whose `Fill` colour is an override; `/Split` for two, `Fill` and `Second`;
  `/Picture` for a fabric or a pattern, whose `Image` takes yours; and `/Unavailable` for an option that's out of
  stock. The `Selected` look rings the chosen one. In code they're an `nb-swatch-group`, one choice or several.

Swapping keeps your overrides wherever the new symbol has a layer of the same name, as the kit's values do.

Components that take their container's width in code, such as inputs and alerts, stretch when you resize them; buttons,
tags and badges grow with their text, and texts that wrap in code, such as a toast's message, a field's hint or a
textarea's value, wrap at the width you give them; draw a textarea as tall as its text where it grows with its value,
`nbAutosize` in code, or taller, where it keeps its rows and scrolls a longer value. A button as wide as its container,
e.g. a phone's main action, is `Button/…/Full Width`, `fullWidth` in code. Where a component lays its content out by its
width in a way a resized symbol can't, the kit has it at a phone's width too, e.g. `Chat/Phone`, whose messages wrap as
they do there, and `Audio Player/Phone`, which keeps play, the position and mute, as a player narrower than 24rem does.
An audio player's position lengthens as you widen it. A `Chat`'s messages keep the widths they're drawn at, as an
instance can't widen them, and the chat grows down with them. For messages of your own lengths, compose the
conversation: `Chat Message/Message` and `/Reply` one below another in a frame, `chat-message-gap` apart (24 px; a theme
can set it closer), with a `Chat Form` under them, `Chat Message/Message/Image` where the sender has a picture, which its
`Image` takes as an override, each as wide as its text wraps at, its bubble wrapping and growing down as you resize it, as code's grows to its room, which the theme's
`chat-message-max-width` sets, e.g. `75%`. A chat takes the height you give it, as its messages scroll in code:
drawn shorter than its six messages, it shows those that fit. `Markdown Viewer` and `Markdown Editor` are pictures
of their sample content, for how they look: draw your own content in the kit's text styles, headings, paragraphs and
`Code`, which the viewer renders Markdown in, and an editor as a `Field/…/Textarea` under a row of ghost icon buttons
for its toolbar, which code shows as `nb-markdown-editor` with a form control. An alert as tall as its text is `Alert/Auto/<Appearance>/Plain` or `/Closable`, as the starters,
`Alert/<Appearance>/<Status>`, are, a file
drop as wide as its container `File Drop/…/Full Width`, and a horizontal stepper on a phone `Stepper/Horizontal/Phone/Step <n>`,
which shows the current step's label alone. An input with an icon before or after its text, e.g. a search's magnifier, is `Form Field/…/Prefix`, `/Suffix` or
`/Prefix and Suffix`, whose `Icon Glyph` takes the icon. A field with a textarea is `Field/…/Textarea`; a required field is
`Field/…/Required` in every state, as the app marks its label throughout. Keep instances attached: a detached copy no
longer maps to code.

Use the colour variables and text styles for your own layers too, so they map to the theme's variables. Hover, focus
and active looks show what a component looks like as people use it; in code they come with interaction.

Type your design needs beyond the kit's, e.g. an eyebrow, a second display size or a serif for names, is best a text
style of the design's own, its colour a colour variable: `theme-files.mjs` writes each as a class for the app, over the
theme's variables, the theme's ID and the name's words and levels joined by hyphens, e.g. `Eyebrow/Hint` in a theme
named Acme as `.acme-eyebrow-hint` and `Water Small/Primary` as `.acme-water-small-primary`, so the app's own classes keep
their names, and Lyra › Check design lists the texts that have none. A component's text
takes one as its `Text Style` override, e.g. a list item's description in a serif for names, which the app gives that
part as its class. A
colour variable of the design's own, e.g. `Scoreboard/Chalk`, is a CSS custom property for the app, `--scoreboard-chalk`,
which its classes and its own CSS use.
Styles named for a size, e.g. `Greeting/Laptop` and `Greeting/Phone`, are one class, `.acme-greeting`, that changes at
Lyra's breakpoints. The theme has one display size, `Display`: a headline bigger than it, e.g. a site's hero, is such a
style of your own, `Hero/Laptop` to `Hero/Phone`, named apart from the kit's styles, which `Display/…` is.

An instance of your own symbol drawn at another size scales its shapes but not their borders' widths, as Sketch does:
draw a symbol you place at several sizes, e.g. a show's artwork at 48 and 240 px, with fills rather than borders.

---

## Compose your screens

Menus, tabs, tables, lists, cards and the app's layout hold your content, so the kit also has the parts they're made
of. Stack them in a frame with auto layout to build your own. The recipes, in order: the app layout; phones, tablets
and laptops; menus; actions; tabs; tables; lists; cards; steppers; charts; dialogs.

- **App layout**: `Layout Header`, `Sidebar/Expanded` or `Sidebar/Compacted`, and `Layout Footer` around your
  content, on `Background/Basic/3`, each resized as your screen needs. The sidebar holds a menu. `Layout/Expanded`,
  `/Compacted` and `/Collapsed` show a whole one, whose `Brand`, `Layout/Brand`, you swap for your logo's symbol.
- **Phones, tablets and laptops**: `Adaptive Layout/Laptop`, `/Tablet` and `/Phone` show one layout at each size: a
  header with the sections as tabs, the actions and the user; on a phone, a top bar whose actions fold into a menu,
  `Route Tabset/Bar/…` with the sections along the bottom, and `/Phone/Drawer`, the drawer with the user and the
  account's links over the page. Their headers have four sections; `/Laptop/3 Tabs` and `/Laptop/5 Tabs`, and the
  same for `/Tablet`, have three or five, and the phone's bar swaps for as many, `Route Tabset/Bar/3 Tabs` to
  `/5 Tabs`, as does each of its tabs, e.g. to put the badge on another. Design each screen at the sizes it's used at, from these: a phone's is narrower than
  768 px, Lyra's `md` breakpoint, e.g. 390; a tablet's from 768, e.g. 834; a laptop's from 992, e.g. 1440. The
  header's `Brand` is `Adaptive Layout/Brand`: swap it for your logo's symbol, and the tabs make room for it. Build
  your logo's symbol as `Adaptive Layout/Brand` is: the symbol itself a stack sized to fit, holding one frame, also a
  stack sized to fit, with the mark and the wordmark in it; then the logo takes its own size in the slot, where a
  symbol that isn't a stack is squeezed to the slot's. The same goes for your own symbol in any slot, e.g. a picture
  in a `List Item`'s start. `helpers.js`'s `makeLogo` builds it from your layers. A longer user's name widens the user too. On a tablet the
  header's user is its picture alone, so five tabs with short titles fit beside the actions.
  The tabs' titles and their icons' `Glyph` are overrides too. A layout draws the page's colour over its board: a
  background of your own across the page, e.g. a texture, goes in a layer just above the layout and under your
  content, clear of its header and bar.
- **Websites**: `Site Layout/Laptop`, `/Tablet` and `/Phone` show a website's screen at each size: a header with the
  brand, the sections as links and the calls to action, which on a phone fold into a menu button; the page; and a
  footer with the brand, columns of links and a copyright line, lined up with the page's sides. Swap both `Brand`s for
  your logo's symbol; the sections' titles and the footer's texts are overrides, and a footer laid out otherwise is
  your own, in place of the layout's. Its notes in `lyra-kit.json` show the markup and the gutter that lines the
  header and the footer up with the page.
- **Menus**: `Menu Item/…` for each item, by kind: `Icon`, `Collapsed` and `Expanded` for items with children,
  `Child`, `Badge` and `Group`, each also `Selected`. Starters show them at rest, hovered and selected.
- **Actions**: `Action/…` side by side, by size, with an icon alone, a `Dot` or a `Badge`; the `Disabled` look. In
  code, actions after the first have a divider before them, as the `Actions` symbols show, unless it's turned off.
- **Tabs**: `Tab/Text`, `Tab/Icon` or `Tab/Badge` side by side, one of them with the `Active` look; a `Tabset`'s tabs
  are these too, `Tabset/2 Tabs` to `/5 Tabs`, with the content under them. Each tab of a tabset or a bar is its own symbol: swap any of them, e.g.
  to `…/Badge` for a badge on that tab, then give it its title and its title's colour again, e.g. `Title Text
  textColor` in a header, and the `Active` look below if it's the page's. Tabs that link to pages, e.g. a header's navigation, are `Route Tab/…`, or `Route Tabset/2 Tabs` to `/5 Tabs`, an
  `nb-route-tabset` with `outlet="false"` in code, and a phone's along the bottom are `Route Tabset/Bar/3 Tabs` to `/5 Tabs`,
  `appearance="bar"` in a fixed footer, whose tabs are `Route Tab/Bar/…`; one list of tabs serves both, with
  `showIcons="false"` on the header's where its tabs are text. Give the page's tab the `Active` look and
  the others `Default`: its `Link` and `Link Before` take `Route Tab Link/Active` and `Route Tab Link Before/Active`,
  its `Icon` and `Title Text` `Text/Primary/Default`, as the `Route Tab/Bar/Active` starter shows. In a script,
  `helpers.js`'s `setActiveTab` moves that look to another tab in one call. A tab's badge is drawn `danger`: give its
  `Badge` a `Badge/<Status>` style for another, e.g. `Badge/Primary`, its `badgeStatus` in code.
- **Tables**: a row of `Table Header Cell/…`, `Unsorted` or sorted by its column, above rows of `Table Cell`, or
  `Table Cell/Tag` for a status, whose tag you swap for its look. A
  column in another typography, e.g. dates in `Code/Hint`, takes that text style on its cells' `Text`. A row is as
  tall as its tallest cell, e.g. one whose text takes a taller line: place the rows that far apart, as code does.
- **Lists**: `List Item`, one below another, or `List Item/Actions` with what's at its end, a `Tag` you can swap for
  another of the kit's symbols, e.g. a badge or a button; `List Item/Start/…` has a part before its title, a user's
  picture you swap for anything, e.g. an icon or a symbol of your own. In a card, `List Item/In Card/…`, as wide as the card, line up with its
  header and their dividers reach its edges, as a list straight in a card does in code; `List Item/In Card Body/…`, in
  a frame padded as a `Card Body`, line up with its text, dividers too, as a list in a card's body does.
- **Cards**: a frame with a card's layer style, such as `Card/Outline`, holding a `Card Header` starter for its
  status, whose text is `Card Header Text/…`, the card header's own font, e.g. a serif the theme gives it through
  `card-header-text-font-family`, a frame with your content, padded as a `Card Body` is, and a `Card Footer`. The card's corners come with the
  theme, as a style can't hold them: each time you apply the theme in the design, as [Your brand](#your-brand) says, it
  rounds the cards composed since, which are square until then; apply it again after composing cards, a run of seconds
  that changes only them, or round the frame by `card-border-radius` yourself. An accent along
  its top is a rectangle in it, as wide as the card and `card-accent-height` tall, with a `Card Accent Top/…` style, as
  `Card/Plain/Accent` draws it. A picture in it is a `Card Media`, whose `Image` takes yours, as a layer with a kit
  style loses a fill you add each time the style syncs. In code, it's an `nb-card` with the inputs the styles stand for, e.g. `accent="info"`.
- **Steppers**: `Stepper/Horizontal/Step 1` to `/Step 4` have four steps, the one they're named for current and those
  before it completed, as `Stepper/Vertical/…` and `Stepper/Horizontal/Phone/…` do: swap the symbol to move along.
  Each step is a `Stepper Step` you can swap for its state too, except on a phone; it takes the width you give it, its
  connectors shorter or longer, as in code. For another number of steps, place `Stepper Step/…`
  symbols in a frame of their own, a row or a column, with rectangles in `Stepper Connector` between them, or `Stepper
  Past Connector` after a completed step, as far from each step as `stepper-horizontal-connector-margin`, 16 px in the
  default theme. A step's room beside its index, which its label takes, is `stepper-horizontal-step-margin`, 16 px too; a
  `Stepper Step` keeps its symbol's width, so give one with a longer label the label's width, its index centred over it.
  Its upcoming connectors are the page's colour, `background-basic-color-3`, as a progress bar's track is: on the page
  itself rather than a card, give them a colour of their own, e.g. `stepper-connector-background-color`. In code, it's an `nb-stepper`; one that only shows how far along something is has
  steps without content, and is its steps alone.
- **Charts**: draw them as you like, with Sketch's own tools, in a frame named `Chart`, e.g. `Chart: visits`.
  `Chart Mark/…` has a style for each mark in each status, which follows the theme's `chart-*` variables as code draws
  them: bars in `Chart Mark/Bar/Primary`, the area under a line in `Chart Mark/Area/…`, grid lines in
  `Chart Mark/Grid/Basic`, and labels in `Chart Mark Text/…`. A line, straight or curved, is a path in
  `Chart Mark/Line/…`, a border as wide as `chart-line-width`. The check says what code takes for the chart: Lyra's chart with the series'
  statuses, inputs for its grid, axes and points, and the theme's `chart-*` values for what you draw otherwise, e.g. a
  thinner line. In code, a chart is all of Chart.js: a second scale, a band or a label at a point is its options and
  plugins, so draw what the data needs. The `Chart` symbol shows Lyra's charts as Chart.js draws them, in shapes and texts, in the kit's own theme.
- **Dialogs**: `Dialog` is the one `NbDialogService.confirm()` opens, with a title, a message and its two buttons. For
  other content, a card on a layer filled with `Effect/Backdrop`, over the screen: in code, a component of your own
  that `open()` opens.

Each part maps to code as the components do: `lyra-kit.json` says what each part is in its component, e.g. a menu
item's kind is an `NbMenuItem` with `children` or a `badge`, and the table header cell's sort is its column's
`nbSortHeader`.

A screen shows one moment; what happens between screens isn't in it. Hand over with the design, e.g. on a page of its
own, how each screen is reached from another, who's viewing it where that changes what it shows, e.g. a treasurer or
a member, and what an element of your own does: its states and how it changes, e.g. a signature chart's past, current
and coming parts. Draw every screen from one set of sample data, the same people, times and figures, as the app has one;
screens that disagree, e.g. on who's in the water at 09:40, leave the developer to choose. An element of your own drawn on several screens is one component in the app: name it the same on
each, e.g. `Range: Sunday Pot`, or make it a symbol of your own.

### If something looks off

- **A stepper's upcoming connectors vanish**: they're the page's colour, as on a card they show. Put the stepper in a
  card, or set `stepper-connector-background-color` in your theme.
- **An alert has room under its text**: it's a sized one, `Alert/Medium/…`; `Alert/Auto/…`, as the starters are,
  grows with its text, as an alert without a `size` does in code.
- **A card you composed has square corners**: apply the theme again; it rounds the cards composed since.
- **What's in a frame scaled when a script resized it**: setting a frame's `frame` scales its layers; resize it with
  `helpers.js`'s `resizeLayer`, which keeps them as they are.
- **A text in a symbol of your own went back to a kit style's look**, e.g. centred initials, after the theme or an
  update: kit styles sync; give it a text style of your own.
- **The theme reset what you'd set**: `theme` is the whole theme each time; `merge: true` changes only what you pass.

### Right to left

Lyra lays a page out right to left with `dir="rtl"`: rows run from the right, parts sit at the other end, e.g. a
field's icon or a progress bar's value, and arrows that point along the line point the other way. Sketch has no
right-to-left layout, so design in the kit's direction and let the plugin mirror the screens that need checking:
select them and choose **Lyra › Mirror for right to left**.

- Each selected screen gets a mirrored copy beside the others, named like it with ` · RTL`.
- The kit's components in it become mirrored copies of their symbols, `Right to left/…`, made once on the design's
  **Right to left** page and reused on the next run, with your overrides kept. The design's own symbols, e.g. a logo,
  stay as they are: Lyra doesn't mirror what the app draws itself.
- Texts align to the right and keep their own direction, as Sketch draws them. On the page, English sample text in a
  right-to-left layout reads that way only where its element has `dir="auto"`, as the texts Lyra's components show
  do, e.g. a menu's or a tab's titles, a chat's messages and a toast's; in the app's own markup, without it, its
  punctuation moves to the start of the line. [Right to left](https://liquid-js.github.io/lyra/docs/usability/right-to-left-rtl.md) has a rule that marks the app's text
  elements all at once. Right-to-left text needs nothing.

The copies are for checking, not for handing over as a second design: the app takes one design and lays it out both
ways, and Lyra › Check design leaves them out. Mirror again after you change a screen: the new copy replaces the one
made before, where it was. Delete the Right to left page to mirror the kit's symbols afresh, e.g. after a kit update.

---

## Your brand

The kit follows Lyra's theme as the app does: its colours, fonts, corners, spacing and borders come from the theme's
variables, and the kit's plugin, **Lyra design kit.sketchplugin**, applies them. Install it by double-clicking it.

- **In your copy of the kit**, the **Theme** page lists every variable the kit follows: the colours a theme starts from,
  with the text on filled controls, also each status's own, e.g. dark text on a light warning fill, primary text and
  borders; the foundations; the typography and its text case, e.g. buttons' and tabs'; and each component's own, with
  its value or the formula it follows, e.g. `border-radius * 3` for a semi-round button's corners. Change a value or a
  colour's chip, then choose **Lyra › Apply theme**: everything that follows it changes with it, e.g. every button's
  corners with `border-radius`, and every danger shade and state with `color-danger-500`. Clear a value to follow the
  base theme again. Any other variable in `tokens.json` works too: give it to the theme script, as [For
  agents](#for-agents) shows, and the theme keeps it.
- **From the [Theme Editor](https://liquid-js.github.io/lyra/theme/theme-editor.md)**, its **Design kit** tab gives a script that applies the theme you
  made there in the same way: run it in the kit from Plugins › Run Script. From a script runner, set its
  `documentPath` and, if the plugin isn't installed, its `themeScript`, in its first lines.
- **In each design file you hand over**, apply the theme too. The design's symbols and styles come from the kit, as a
  library; the design records the theme, on its Theme page, which shows the theme's own values, and in its settings as
  `lyra-theme`, with its CSS and Sass for the app, which the plugin's `theme-files.mjs` writes to files, so the design
  and the app use one theme.

A theme starts from one of Lyra's themes, as in the Theme Editor: Default, Dark, Cosmic, Corporate, Material Light or
Material Dark. The base theme sets everything your theme doesn't, e.g. Dark's backgrounds, borders, text colours and
shadows, so a dark design starts from Dark and changes only what makes it yours. Pick the base in the Theme Editor:
its script applies your theme over it, and the Theme page names it. The starters boards take the theme's background.

The variables a brand changes most:

| What          | Variables                                                                                                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colours       | `color-primary-500`, and each status's, e.g. `color-danger-500`, from which their shades follow; the greys, `color-basic-100` to `color-basic-1100`                                                                                                     |
| Page and text | `layout-background-color`, `background-basic-color-1` to `-4`, `text-basic-color`, `text-hint-color`                                                                                                                                                    |
| Fonts         | `font-family-primary` for text, `font-family-secondary` for headings, `font-family-mono` for code                                                                                                                                                       |
| Type          | `text-heading-1-font-weight` to `-6`, `text-display-font-size`, `text-label-text-transform` and `text-label-letter-spacing` for labels in capitals                                                                                                      |
| Text case     | `button-filled-text-transform`, `button-outline-text-transform`, `button-ghost-text-transform`, `button-hero-text-transform`, `tabset-tab-text-transform` and `route-tabset-tab-text-transform`, which `tokens.json` keeps in its groups' `$extensions` |
| Shape         | `border-radius`, which buttons', inputs' and tags' corners follow; `card-border-radius`, `card-border-width`, `card-shadow`                                                                                                                             |
| Layout        | `header-background-color`, `header-shadow`, `layout-padding`, `layout-medium-padding` and `layout-small-padding`                                                                                                                                        |
| Cards         | `card-header-text-font-family`, e.g. headers in a serif                                                                                                                                                                                                 |

A progress bar's track is the page's own colour, `background-basic-color-3`, and in the Default theme filled basic
buttons and tags are too, `color-basic-300`: they show on cards, `background-basic-color-1`. Placed on the page itself,
they need colours of their own, e.g. `progress-bar-primary-background-color` or `button-filled-basic-background-color`.

Where the kit shows one value for parts the theme can set apart, e.g. buttons' text case in each appearance, Apply
theme says so, with the variables; it warns where the theme makes text hard to read, too. What you change in a design
beyond the theme is the design's own: the app builds it as custom CSS. Beside the Theme board, **For the app** has the
theme two ways, for the app to use one:

- **Sass**, a theme of its own: the app's `themes.scss`, with `provideNbTheme({ name: '<id>' })`, the name it
  registers, e.g. `drumroll` for a theme called Drumroll.
- **CSS**, variables over the base theme: loaded after the base theme's prebuilt CSS, with the base theme's name in
  `provideNbTheme`.

Install your theme's fonts first: Sketch draws text in the fonts installed on your Mac. Use the same fonts the app
loads, e.g. from Google Fonts; their static files, one per weight, work best. Each weight should show under the
family's own name in Sketch's font menu: a weight listed as a family of its own, e.g. "IBM Plex Mono Medium", isn't
one Sketch picks for the family, and the theme script warns of it. For a family with optical sizes or widths, e.g.
Newsreader, install the static files named after the family alone, its default size: the Google Fonts address the
theme files give asks for weights only, so the app draws that default size too, at every size, as Sketch does.
Install them for every script your content is written in, e.g. a family with Greek or Arabic letters where a text
has them: where a font lacks one, Sketch draws it in a font of the Mac's own, which the app doesn't have.

### Kit changes in your designs

When the kit changes, e.g. you apply a theme or take a new Lyra release, save it: Sketch offers the update in each
design that uses the kit as a library, under **Library Updates** at the top right. Accept it, or choose **Lyra ›
Update from kit**, which takes every symbol and style the design uses from the kit at once: instances keep their
overrides, as the kit keeps its layers' identities. Don't place a kit style again to update it, as that adds another
copy. Apply the theme in the design again, to record it for the app.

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
`layout-small-padding` below, which the theme can take. A frame with a component's style, e.g. a card composed as above, is that
component, with your content, and a layer with `Effect/Backdrop` is the backdrop Lyra draws under a dialog. Its Check page puts alike things together, e.g. a logo's shapes as one drawing, texts
that look alike as one style to make, and drawings in numbered groups, e.g. a chart's bars in `Station 01` to `Station 12`, as one; the design's `lyra-check` setting has every finding, and the page's `rows`. The
kit's document settings, e.g. `lyra-check` and `lyra-theme`, are objects, which Sketch can give a script back as their
JSON: parse one that's a string.

`tokens.json` has the theme's variables as design tokens, by group: `button` › `filled-primary-background-color` is
`--button-filled-primary-background-color`. Values tokens can't hold, e.g. a padding with several sides or a text
case, are in their group's `$extensions`, under `io.github.liquid-js.lyra` › `css`, by their CSS variable, e.g.
`--tabset-content-padding`.

---

## For agents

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
`var(--sodalite-wash)`, the design's own or the theme's, to write in their place so the drawing follows the theme. A script
can't write files, and a run-code tool returns at most what it can in time: a whole design can take longer than that,
so read it a screen at a time. Your
design tool's MCP server or plugin API reads the rest: the design's theme, in its document settings as `lyra-theme`
(`name`, `id`, `base`, `variables`, `css`, `scss`) and on its **Theme** page: use its Sass with `provideNbTheme({ name:
id })`, or its CSS over the base theme. To have them as files, run the plugin's `theme-files.mjs` with Node on the saved
design, `node "…/Contents/Sketch/theme-files.mjs" Design.sketch src/theme`, without Sketch: it writes
`<id>-theme.css`, `<id>-theme.scss` and `<id>-theme.json`; `<id>-colours.css`, the design's own colour variables as
custom properties, also the JSON's `colours`, and `<id>-typography.css`, its own text styles as classes, if it has any, each starting with the theme's ID. A class changes a text's case only where its style does, with the style's own capitals or
lower case: a text typed in capitals keeps them, as the app types them so too. Lyra ships no fonts: it names the families the theme uses, with the weights and italics the
design's texts take, in the CSS, the JSON's `fonts` and on the console, with a Google Fonts address for them, for the
app to load.

To apply a theme to the kit, run the plugin's theme script, `Contents/Sketch/theme.js` in the plugin, with the document,
the base theme, the theme's name and its variables: `require('…/theme.js')({ document: '<path>', base: 'dark', name:
'Drumroll', theme: { 'border-radius': '0.75rem' } })`. Without a `base`, the theme goes over Default; the `name` gives
the theme its `id`, e.g. `drumroll`, which `provideNbTheme` takes. A variable's name starts with its group, as
`tokens.json` has it, e.g. `text-heading-1-font-size` or `button-filled-primary-background-color`: a name that isn't a
variable stops the script before it applies anything, with the name it likely meant. A typography's case and letter
spacing are variables too, e.g. `text-heading-1-text-transform: uppercase` and `text-heading-1-letter-spacing:
0.04em` for headings in spaced capitals, which the kit's text styles and the app's headings follow. Values are CSS, as in the app:
another variable is `var(--text-basic-color)`. A status's `color-<status>-500` gives its other shades and transparencies, and
`color-basic-600` the greys, as the Theme Editor makes them, unless the theme sets them too. `theme` is the whole
theme each time: a variable left out goes back to the base's, which the result warns of. To change a few, e.g. the
contrast fixes its warnings name, pass them with `merge: true`, which applies them over the recorded theme. Name the
document by its path: copies of a file share its ID. The first theme applied to a document changes everything that follows it, which
takes several minutes for the whole kit; after that, it changes only what follows the variables whose values changed, in seconds, and `full: true`
changes everything again. It works in Sketch's turns: it returns a promise, so a run-code tool may return, or time out,
before it's done, and Sketch runs other scripts only after it, so they wait, or time out too. When it's done, the
document's `lyra-theme-result` setting has what changed, with `finished`, or the `error`, with the `phase` it was in,
e.g. `symbols`; read it before running other scripts on the document. A run started while another is still going, e.g.
one a tool runs again after it timed out, leaves it to finish and returns `alreadyRunning`; a run that changes nothing
keeps the result before it, with `checkedAgain`. Its `check.js` is Lyra › Check design:
`require('…/check.js')({ document: '<path>' })` lists what a design does beyond the kit and its theme, and puts it on
the design's Check page and every finding in its `lyra-check` setting. It returns, as JSON text, as the plugin's other
scripts do, the counts by kind and 50 rows at a time, as the Check page lists them, e.g. one row for a symbol of your
own on every screen, with its count, boards and first layers' IDs, so they fit a tool's reply: `kind` lists one kind's,
e.g. `'Own drawing'`, `offset` the page from the `next` it gave, `each: true` the findings one by one, and
`again: false` the last check's, without checking again. Its `mirror.js` is Lyra › Mirror for right to
left, for the screens you name: `require('…/mirror.js')({ document: '<path>', boards: ['Home · Phone'] })`. Its
`unwrap.js` is Lyra › Unwrap starters, for the layers you name, and swaps each for `symbol` with its look:
`require('…/unwrap.js')({ document: '<path>', layers: ['<ID>'], symbol: 'Tag/Small/Plain' })`; a starter without an
icon unwrapped to a symbol with one, e.g. `Icon Start`, gives the icon its label's colour. An instance that isn't a
starter is swapped for `symbol` with its overrides kept by layer name, e.g. a field for its `Field/…/Error` with its
label. Each is a new instance: its result is `{ unwrapped: [{ id, was, from, to }] }`, each one's `id`, the `was` of
the one it replaced and the symbols it went `from` and `to`. Its `update.js` is Lyra ›
Update from kit: `require('…/update.js')({ document: '<path>' })`. Its `helpers.js` has `placeSymbol`, which places a
symbol, e.g. a starter, in a frame at a place and size with its overrides by name, in one call: `placeSymbol({
document: '<path>', symbol: 'Button/Filled/Primary/Default', parent: '<frame ID>', frame: { x: 24, y: 24 }, overrides:
{ 'Label stringValue': 'Join' }, kit: '<kit path>' })`, `kit` for a symbol the design doesn't use yet, and
`placeSymbols`, which places many, e.g. a table's cells, in one call, `placeSymbols({ document: '<path>', kit: '<kit
path>', items: [{ symbol: 'Table Cell', parent: '<frame ID>', frame: { x: 0, y: 48, width: 160 } }, …] })`; it has
`resizeLayer`, which resizes
a board or frame without scaling what's in it, or any other layer, e.g. an instance, `require('…/helpers.js').resizeLayer({ document: '<path>', layer:
'<ID>', height: 1800 })`, and `setCalendarMonth`, which sets a calendar instance to a month, with its title,
weekdays and days, and the days in its other looks: `setCalendarMonth({ document: '<path>', layer: '<ID>', month:
'2026-11', firstDay: 1, selected: [28], today: 27, disabled: [30] })`, and `setActiveTab`, which makes another of an
instance's tabs the active one, e.g. a header's, by its title or its number from 1: `setActiveTab({ document:
'<path>', layer: '<ID>', tab: 'Shed' })`, and `setPressed`, which presses another of a button group's toggles, by its
text or its number from 1, as code presses any of them: `setPressed({ document: '<path>', layer: '<ID>', toggle: '60 min' })`. `setCalendarMonth`'s `marked` days get a dot, e.g. those with an event,
and a month whose days take six weeks the calendar's `…/6 Weeks` symbol, as code shows it.
`setOverrides` sets an instance's overrides by the layers' names, as `inspect.js` names them, rather than by the IDs
Sketch keeps: `setOverrides({ document: '<path>', layer: '<ID>', overrides: { 'Tabs/Tab 2/Title Text
stringValue': 'Inbox', 'Tag/Body layerStyle': 'Tag/Filled/Warning/Default' } })`, with a style, symbol or colour
variable by its name, and a picture, e.g. a `Card Media`'s or a swatch's `Image image`, by its file's path. A name
can be the end of the layers' way where one override alone ends so, e.g. `'Label Text stringValue'` for a checkbox
starter's `Checkbox/Medium/Checked/Label Text`, whichever look it has. `text` sets the text of an instance with
one, e.g. a button's, a tag's or a starter's label, whatever its layer is named: `{ text: 'Join' }`. A component's
layer names are its `parts` in `lyra-kit.json`. It lists what it couldn't find, and the
overrides there are. With `list: true` and no `overrides`, it returns the instance's
overrides by those names, with their values. `makeLogo` makes your logo's
symbol from its layers, as the layouts' `Brand` slot takes it: `makeLogo({ document: '<path>', layers: ['<mark ID>',
'<wordmark ID>'], name: 'Brand/Saltwake' })` returns its `symbolId`, to swap into `Brand`. An instance of it takes its
symbol's size, so a smaller logo, e.g. a tablet header's, is a symbol of its own at that `height`: `makeLogo({ …, name:
'Brand/Saltwake Small', height: 24 })`. Then, with
`lyra-kit.json`:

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

### Scripting the kit

Sketch's plugin API, as a run-code tool uses it, has a few traps:

- Resizing a frame scales what's in it, unless it's a stack or its layers are pinned: size a board before you place
  layers in it, or resize it after with `helpers.js`'s `resizeLayer`, which keeps its layers as they are.
- Find a document by its path, never by what's selected or its ID: a copy of a file has the same ID, so with the
  design and a copy of it open, an ID names either. Sketch gives a path encoded, e.g. a space as `%20`, so decode it,
  `decodeURIComponent(String(doc.path))`, and a file in `/tmp` as `/tmp/…` or `/private/tmp/…`; the kit's scripts
  take either, and your own should compare paths so too.
- Sketch reads a text override as Markdown: `*` and `_` make emphasis, and `[` and `]` a link, e.g. a transcription's
  `[...]` shows as an underlined `...`. `helpers.js` writes them with a backslash before each, which Sketch shows as
  they are, unless you pass `markdown: true`; give an override of your own its text so too, e.g. `'CHOL\\[ERA\\]'` in a script.
- Set a layer's size as a whole frame, `layer.frame = { x, y, width: 358, height }`: setting `frame.width` alone
  doesn't take on some layers, e.g. an instance just unwrapped.
- Open a document before the kit's scripts work on it, `sketch.Document.open(path, (error, doc) => …)`: they find
  the open one by its path.
- A script can't read files: give it the theme's variables, or anything else it needs, in the script. It can
  `require()` a module of your own by its absolute path, as it does the plugin's, e.g. helpers you write for your
  screens, which Sketch reads again each time, so you can change them between calls.
- A text style's look changes through a text: setting its `style`'s properties, e.g. `textTransform`, doesn't take,
  and reading them gives nothing. Set them on a text in that style, and give the style that text's look,
  `shared.style = text.style`.
- In a stack, a frame sizes to its content, so one whose layers are placed on their own collapses: set its
  `horizontalSizing` and `verticalSizing` to `sketch.FlexSizing.Fixed`; they read back `null`, whatever they are.
- To see a layer as it is, export the board it's on: a frame or an instance exported alone loses what clips it, e.g.
  a card's corners on its picture, which the board shows.
- Link a colour to a colour variable with `fill.swatch = swatch`, a text's with `style.textSwatch = swatch`, or an
  override's with `swatchValue = swatch`. A library swatch's `referencingColor` throws where Sketch takes a colour,
  e.g. an override's value or a board's background: give the board a fill linked to the swatch instead.
- Swap an instance's symbol with `unwrap.js` and the `symbol` to swap to, which keeps its overrides, its texts, styles
  and colours, wherever the new symbol has a layer of the same name, e.g. a progress bar's `Track` and `Value` as it
  goes to another size, and gives it the new symbol's width unless you'd resized it. `instance.symbolId =
  master.symbolId` keeps some of them alone, and a starter swapped so loses its look and label, which are inside it.
- Give an instance its `parent` before you set its overrides: one that isn't in the document yet has no `overrides`
  to set.
- A stack lays out its top layer first, and a layer you add goes on top: add a stack's layers last to first, or set
  each one's `index`, else they come out in reverse.
- Make a text style of your own with `sketch.SharedStyle.fromStyle({ name, style: text.style, document })`; pushing
  one onto `document.sharedTextStyles` throws, yet can leave it made, or made twice.
- A script that times out at a run-code tool still runs to its end, and what it logs can come with the next call's
  result.
- An instance doesn't resize to its overrides by itself: after changing a text in a tag or a button, call
  `instance.resizeWithSmartLayout()` so it grows with it; a text of your own with a fixed width wraps again after
  `text.adjustToFit()`, which can move it too: set its `frame.x` and `frame.y` again after.
- An empty text override goes back to the symbol's own text, e.g. a user's title to "Designer": to leave a text out,
  use a symbol without it where the kit has one, e.g. `User/Picture/…` for the picture alone, or a single space, which
  keeps its line.
- A group's frame follows its layers: moving or resizing a layer can move the group's origin, and the other layers'
  places in it. Use a frame for layers you place yourself.
- An override that swaps a symbol holds the master's `symbolId`, not its layer `id`, which Sketch takes and ignores:
  the design's `getSymbols()` names the kit's symbols it uses.
- Add the kit as a library once, with `Library.getLibraryForDocumentAtPath`, then find it in `Library.getLibraries()`;
  `remove()` it when you're done. After the kit changes, e.g. its theme, save it and run `update.js` on the design a
  few seconds later, as Sketch reads a changed library again after a moment: if nothing updated, run it again. It
  syncs the kit's symbols, whose layers carry its looks, and the colour variables your own layers use, e.g. a
  backdrop's. The styles your own layers and overrides use, e.g. a starter's unwrapped look, sync only with Sketch
  the active app, not behind a terminal, and the Mac's screen unlocked: it brings the design's window forward, gives
  a style it couldn't sync another copy of it that's up to date where the design has one, and counts those that still
  differ from the kit's in `stylesFromMenu`. Bring Sketch to the front, `osascript -e 'tell application "Sketch" to
  activate'`, and run it again, or accept Library Updates in the design's window. It returns a promise, and keeps
  its result in the design's `lyra-update-result` setting, with when it `finished`: a big design takes half a minute,
  which a run-code tool may time out before. Don't import a library style again to update it:
  Sketch adds another copy, and the layers stay on the old one.
- Import a kit style where a layer takes it, not ahead of it: Sketch keeps a library's style in the design only while
  a layer uses it, so one imported for later can be gone by the next script, and a lookup by its name then fails.
- A text's `style.fontWeight` is on Sketch's scale, 0 to 12, not CSS's 100 to 900: 5 for 400, 6 for 500, 8 for 600 and 9 for 700. It
  may read `null` and not change the font, e.g. for a variable font, and a font's
  PostScript name as its `fontFamily` falls back to Helvetica: for a weight the API doesn't set, start from a text
  style that has it, e.g. a heading's, and change its size, line height and case.
- A text with one of the kit's text styles goes back to the style's font, size, line height, spacing and alignment when Sketch
  syncs the style, after the script: to change them on one text, take it off the style first, `text.sharedStyle =
  null`, or give it a text style of the design's own, which `theme-files.mjs` writes as a class.
- A shape's kind is set as it's made, e.g. `new sketch.ShapePath({ shapeType: sketch.ShapePath.ShapeType.Oval, … })`:
  setting `shapeType` afterwards leaves it a rectangle.
- Closing a document from a script saves it: to read a design without changing it, open a copy.
- The kit has thousands of layers: read what you need into plain objects in one script, rather than the whole
  document, and save as you go.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/design-kit/
