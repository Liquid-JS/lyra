# Design kit

Lyra's design kit has the components as symbols for design tools, made from the components themselves in the default
theme: every size, shape, appearance, status and state they have in code, with the theme's colours as colour
variables and its typography as text styles. It's for Sketch; Figma and Penpot follow.

`lyra-kit.json` comes with it and maps everything in the kit to code: each symbol to its component and inputs, each
style to the inputs it stands for, each colour variable to its CSS variable. Developers and agents use it to turn a
design into Angular.

## Get the kit

<p><a class="download" href="https://github.com/Liquid-JS/lyra/releases/download/v22.0.0/Lyra-design-kit.zip">Download the design kit</a></p>

`Lyra-design-kit.zip` is one folder with everything the kit needs, and a README that says what each file is and where
to start:

-   **Lyra design kit.sketch**: the kit, for Sketch 2026.3 or later. Save it where you keep your designs, open it, and
    add it as a library in Sketch's Settings › Libraries.
-   **Lyra design kit.sketchplugin**: the kit's plugin, with **Lyra › Apply theme**, **Check design**, **Mirror for right
    to left**, **Unwrap starters**, **Update from kit** and **Swap kit copy**. Double-click it to install it.
-   **lyra-kit.json**: the map to code, for developers and agents.
-   **tokens.json**: the default theme's variables as design tokens, in the W3C format, for other tools.
-   **LICENSE.txt**: the licence.

Each Lyra release has the kit as it is at that version, on its [GitHub release](https://github.com/Liquid-JS/lyra/releases),
with `lyra-kit.json` and `tokens.json` on their own too, for tools that fetch them. The button downloads the kit for
22.0.0, the version these docs are for, from [v22.0.0](https://github.com/Liquid-JS/lyra/releases/tag/v22.0.0).

The kit is free to use under the MIT License, as Lyra is. The Lyra name and icon aren't part of it: a kit or product
made from it may say it's based on Lyra, but not use them as its own. `LICENSE.txt` has the licence in full, with the
notices for Eva Icons and Nebular, which the kit's icons and components come from.

**A first screen, in short:**

1.  Apply your theme to your copy of the kit, as [Your brand](#your-brand) says, and add the kit as a library.
2.  Place the layout for the screen's size, e.g. `Adaptive Layout/Laptop`, or `Site Layout/Laptop` for a website, and
    swap its `Brand` for your logo's symbol.
3.  Place starters for the controls, e.g. `Button/Filled/Primary/Default`, then unwrap them to the size and shape you
    need, as [Design with it](#design-with-it) says. `lyra-kit.json` names a component's starters and symbols, e.g.
    `jq -r '.components.alert | (.starters, .symbols) | keys[]' lyra-kit.json`.
4.  Compose cards, lists and tables from their parts, as [Compose your screens](#compose-your-screens) says.
5.  Apply the theme in the design, and run **Lyra › Check design**: it lists what's the design's own. Save the design
    after it: the file keeps the check, which `theme-files.mjs` writes out for whoever builds it without Sketch.

Read the sections below as you need them. Note how each screen is reached, e.g. from which tab or button, where the
design doesn't show it: the app's flows need it.

Developers and agents that build a design find how in [Design kit in code](https://liquid-js.github.io/lyra/docs/guides/design-kit-in-code.md), and
agents that design through Sketch's plugin API the kit's scripts in [Scripting the design kit](https://liquid-js.github.io/lyra/docs/guides/scripting-the-design-kit.md).

* * *

## What's in it

-   **Colour variables**: the theme's colours, named by what they're for. `Palette/Primary/500` is
    `--color-primary-500`, `State/Primary/Hover` is `--color-primary-hover`, `Background/Basic/2` is
    `--background-basic-color-2`, `Text/Hint` is `--text-hint-color`, and `Text/Control/Warning`, the text on a warning
    fill, is `--text-control-warning-color`. A colour with states names them, e.g. `Text/Primary/Default` and
    `Text/Primary/Hover`, where `Text/Basic` and `Text/Hint` have none: `jq -r '.variables | keys[]' lyra-kit.json`
    lists them all, and `.variables["Text/Hint"].css` gives one's CSS variable.
-   **Text styles**: the theme's typography in each text colour, such as `Heading/H1/Basic` or `Caption/C1/Hint`, a
    `Display` size above the headings and `Code` in the theme's third typeface, and components' own fonts, such as
    `Input Text/Medium/Hint`, or a menu's `Menu Text/…`, which `menu-text-*` sets apart, e.g. in a site's display font.
-   **Symbols**: one for each layout a component has, named by the inputs that change its size or arrangement.
    `Button/Medium/Rectangle/Icon Start` is a medium, rectangular button with an icon before its text. Its texts have
    the fonts of its size.
-   **Looks**: layer styles, named by the inputs that change them, such as `Button/Outline/Danger/Hover` for a button's
    `Body`, with the colours of its texts and icons, which are colour variables.
-   **Starters**: a symbol with its look chosen, ready to place, such as `Button/Outline/Danger/Default`. Each
    component's board shows its starters by input, with every symbol below them.

Names read the way the inputs do in code: `size`, `shape`, `appearance`, `status`, then the state.

* * *

## Design with it

Place a starter for a medium component with its look ready, or the symbol for the size and shape you need, and
change it in its overrides:

-   **Look**: choose the layer style for the part that has one, e.g. `Button/Ghost/Basic/Default` for a button's
    `Body`, and the colour variables for its texts and icons, e.g. `Text/Basic` for its `Label` and `Icon`. A starter
    shows which colours go with each style, and `lyra-kit.json` lists them as its `looks`, e.g. a filled warning tag's
    label in `Text/Control/Warning`. On a dark or coloured surface, e.g. a card in `Background/Alternative/1`, controls
    take their `Control` look, light on it: `Checkbox/Control/…`, `Radio/Control/…`, `Toggle/Control/…` and
    `Button/…/Control/…`, `status="control"` in code, rather than a label recoloured by hand.
-   **Size and shape**: swap a symbol you placed for another, e.g. `Button/Small/Round`. Its look stays, and its texts
    take the new size's fonts. A starter's look is set inside it, so first choose **Lyra › Unwrap starters** with the
    starters, or the screens that hold them, selected: each becomes the symbol it holds, with the starter's look and
    your overrides set on it, and then keeps them when you swap it. Place every control of a size first, then unwrap
    them together: in a script, `unwrap.js` takes them all and the `symbol` for that size, e.g. primary and danger
    buttons to `Button/Large/Round` at once, each keeping its own look. A state is part of the look, so place the
    starter of the state you want: a toggle's `On` starter unwrapped to `Toggle/Medium/Off` still looks on. A state's
    style alone, e.g. a checkbox's `Box` given the checked style, changes its colours, not what it shows, e.g. the check
    mark, which only the `…/Checked` symbol has.
-   **Texts and icons**: override the text; a component's icon is the symbol of its layer named `… Glyph`, e.g. a
    button's `Icon Glyph`, any `Icon/Outline/…` or `Icon/Fill/…` symbol, and a phone input's flag its `Flag`, any
    `Flag/…` symbol, e.g. `Flag/GB`, which `lyra-kit.json`'s `flags` lists. An icon placed on its own is drawn in
    `Text/Basic`: the colour of its one layer, `Icon`, is an override, any colour variable, e.g. `Text/Primary/Default`,
    as an `<nb-icon>` takes the colour of the text around it; in a script, `setOverrides`' `'Icon color:fill-0':
    'Text/Primary/Default'`. A checkbox, radio or toggle without a label, e.g. one in a table's row, hides its `Label`
    in its overrides, which takes the room around the label with it; code names it with an `aria-label`, which the
    check asks for.
-   **Components inside components**, such as a dialog's buttons or a table's paginator, are the kit's symbols too, with
    their own overrides.
-   **Values**: swap a symbol for the one that shows yours, e.g. `Progress Bar/Bar/Medium/30%`, or
    `…/30%/Value` with its value in it, or
    `Slider/Medium/Single/70%`, a calendar's day for its `Calendar Cell/…/Selected`, `Today` or `Range Start`, and
    `…/Marked` for a day with a dot, e.g. an event, or a stepper's step for its `Stepper Step/…/Completed`, `Current` or
    `Upcoming`, or a page indicator for its current page, `Page Indicator/Page 1` to `/Page 5`. A row of calendar days of your own, e.g. a fortnight's strip, is an `nb-calendar` with `weeks` in code.
    A user with a picture is `User/…/Image`, whose `Image` takes yours. A picture covers its place whatever its shape,
    cropped as code crops it, as do a swatch's and a card's media.
-   **Swatches**: `Swatch/…` for a colour, whose `Fill` colour is an override; `/Split` for two, `Fill` and `Second`;
    `/Picture` for a fabric or a pattern, whose `Image` takes yours; and `/Unavailable` for an option that's out of
    stock. The `Selected` look rings the chosen one. In code they're an `nb-swatch-group`, one choice or several.

Swapping keeps your overrides wherever the new symbol has a layer of the same name, as the kit's values do.

Components that take their container's width in code, such as inputs, list items and alerts, stretch when you resize
them: give each the width of its column as you place it, its `frame.width` in `placeSymbols` in a script. Buttons, tags and badges
grow with their text, so resizing one doesn't widen it: a button as wide as its container, e.g. a phone's main action,
is `Button/…/Full Width`, `fullWidth` in code, which you unwrap a starter to with a `width`. A button group across a row
is `Button Group/…/Full Width`, or toggles of your own set side by side, each `Button Group Toggle/…/Full Width` an equal
share of the row, as code shares it: the group's `fullWidth`. Texts that wrap in code,
such as a toast's message, a field's hint or a textarea's value, wrap at the width you give them; draw a textarea as
tall as its text where it grows with its value, `nbAutosize` in code, or taller, where it keeps its rows and scrolls a
longer value. Where a component lays its content out by its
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
which shows the current step's label alone. An alert's `Icon`, `Title Text` and `Actions` are hidden in its symbols:
show those you need in its overrides, as code shows its `icon`, `<nb-alert-title>` and `<nb-alert-actions>`. `Actions`
holds a small ghost button to retitle or swap, and a closable alert puts it on a line of its own under its text. A
tooltip's `Shortcut`, hidden until you show it, ends its text with its host's shortcut in parentheses, e.g. `Bold
(⌘B)`, as code shows its host's `nbKeys` where shortcuts show: its `Shortcut Text` starts with the space before them. An input with an icon before or after its text is `Form Field/…/Prefix`, `/Suffix` or
`/Prefix and Suffix`, whose `Icon Glyph` takes the icon. A search field in place, e.g. in a toolbar, is `Search/Field`,
`nb-search type="field"` in code; the strip a search bar opens under the header is `Search/Bar`, its field in the
middle as you widen it, or `Search/Bar/Phone`, whose field takes its width, placed under the `Layout Header`, and its
button in the header a ghost `Icon Button` with `search-outline`. A field without a hint is `Field/…/Plain`, as code gives it no
room for one, and a field with a textarea is `Field/…/Textarea`; a required field is
`Field/…/Required` in every state, as the app marks its label throughout; a form that marks none of its fields, e.g.
one where every field is needed, draws them all `Optional` and says so in the hand-over, as the app then leaves the
marker out. Keep instances attached: a detached copy no
longer maps to code.

Use the colour variables and text styles for your own layers too, so they map to the theme's variables. A layer in a
surface's colour, e.g. a panel the sidebar's grey, is `Surface/Sidebar`, and likewise `Surface/Layout`, `/Header`,
`/Footer`, `/Card`, `/Window`, `/Popover` and `/Context Menu`: a theme, or a platform look, sets each apart from the
backgrounds, so it follows the surface, not `Background/Basic/1`. Hover, focus and active looks show what a component
looks like as people use it; in code they come with interaction.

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
Lyra's breakpoints: `Greeting/Tablet` is that text on a tablet's screen, not a size to use anywhere. Without one, a
tablet's screen has the laptop's size, so the check lists `Greeting/Phone` there as a `Missing text size`. A text that keeps
one look on every screen has a style without a size, e.g. `Price`, and one that's smaller on a laptop than a hero is,
e.g. a page's title, a family of its own, e.g. `Page Title/Laptop` to `/Phone`. The theme has one display size, `Display`: a headline bigger than it, e.g. a site's hero, is such a
style of your own, `Hero/Laptop` to `Hero/Phone`, named apart from the kit's styles, which `Display/…` is.

An instance of your own symbol drawn at another size scales its shapes but not their borders' widths, as Sketch does:
draw a symbol you place at several sizes, e.g. a show's artwork at 48 and 240 px, with fills rather than borders.

Screens of one app show one set of sample data: the same people, numbers and choices on each, e.g. a ballot's total
on the page that adds to it and on the page that sends it. Say in the hand-over what each screen shows, e.g. who's
signed in and what's chosen, so the app reaches each screen by doing what the design shows.

* * *

## Compose your screens

Menus, tabs, tables, lists, cards and the app's layout hold your content, so the kit also has the parts they're made
of. Stack them in a frame with auto layout to build your own. The recipes, in order: the app layout; phones, tablets
and laptops; menus; actions; tabs; tables; lists; cards; steppers; charts; dialogs.

-   **App layout**: `Layout Header`, `Sidebar/Expanded` or `Sidebar/Compacted`, and `Layout Footer` around your
    content, on `Background/Basic/3`, each resized as your screen needs. The sidebar holds a menu. `Layout/Expanded`,
    `/Compacted` and `/Collapsed` show a whole one, whose `Brand`, `Layout/Brand`, you swap for your logo's symbol.
-   **Phones, tablets and laptops**: `Adaptive Layout/Laptop`, `/Tablet` and `/Phone` show one layout at each size: a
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
    The tabs' titles and their icons' `Icon Glyph` are overrides too. A layout draws the page's colour over its board: a
    background of your own across the page, e.g. a texture, goes in a layer just above the layout and under your
    content, clear of its header and bar.
-   **Websites**: `Site Layout/Laptop`, `/Tablet` and `/Phone` show a website's screen at each size: a header with the
    brand, the sections as links and the calls to action, which on a phone fold into a menu button; the page; and a
    footer with the brand, columns of links and a copyright line, lined up with the page's sides. Swap both `Brand`s for
    your logo's symbol; the sections' titles and the footer's texts are overrides, and a footer laid out otherwise is
    your own, in place of the layout's. They have four sections; `/Laptop/3 Tabs` and `/Laptop/5 Tabs`, and the
    tablet's, have three and five. `Site Layout/Phone/Menu Open` shows the phone's menu open, as its button opens it: a
    menu of the sections, the first one selected, over your page, which the theme's backdrop dims. Each row is a
    `Context Menu Item`: swap the current page's row for `…/Text/Selected`, and the first for `…/Text/Default`, or none
    on a page that isn't a section, e.g. the home page, as code selects none there. It draws no page or footer of its
    own: draw your page with `Site Layout/Phone`, then place `Menu Open` over it, the same size and place. For more
    sections, swap its last row for `…/Text/Default` and place rows of your own under it, the last one `…/Last`, on a
    rectangle with the `Site Layout Menu` layer style, as wide as the menu and as tall as they are.
    The header is as tall on every size, the theme's `header-height`, 72 px in Default, even where it has the page's
    colour and no shadow, which hides where it ends: start the page under the layout's `Header` layer, whose frame
    shows it, as the check's `Page padding` reports a page drawn closer.
    On a phone, the menu button follows the calls to action, at the header's end, as it does in code. The header's parts keep their sizes, so a wide logo on a
    tablet runs the sections into the actions: give the tablet a smaller logo, a symbol of its own made with
    `makeLogo`'s `height`, or shorter titles. The footer grows with its texts, e.g. links that wrap in your font, and
    takes that room from the page above it, under your content: measure the footer in your screens, not in the kit's
    symbols, and make a board taller by as much, with `helpers.js`'s `resizeLayer`. Its notes in `lyra-kit.json` show the
    markup and the gutter that lines the header and the footer up with the page.
-   **Menus**: `Menu Item/…` for each item, by kind: `Icon`, `Collapsed` and `Expanded` for items with children,
    `Child`, `Badge` and `Group`, each also `Selected`; `Icon` and `Text` also `…/Danger`, an item in the `danger`
    status, e.g. Delete. Starters show them at rest, hovered and selected. A context menu's rows, e.g. a phone's open
    menu's, are `Context Menu Item/Text/…` or `/Icon/…`, plain or `…/Danger/…`, `Default`, `Hover` or `Selected`, the
    last one `…/Last`, without a divider below it. A row's shortcut is its `Shortcut`, hidden until you show it, whose
    `Shortcut Text` takes the keys, e.g. Ctrl+E, as code shows an item's `keys` or `shortcut`. Code makes a menu as wide
    as its widest item, while the kit's rows keep the width they're drawn at, so widen the menu where a title and its
    shortcut need more room. `Context Menu Item/Divider` is a line between groups of rows, the row above it `…/Last`. A
    `Menu Item/Badge`'s badge is a `Badge`: give its `Body` another status's style, e.g. `Badge/Success`, and its `Text`
    that status's colour, e.g. `Text/Control/Success`.
-   **Actions**: `Action/…` side by side, by size, with an icon alone, a `Dot` or a `Badge`; the `Disabled` look. In
    code, actions after the first have a divider before them, as the `Actions` symbols show, unless it's turned off.
-   **Tabs**: `Tab/Text`, `Tab/Icon` or `Tab/Badge` side by side, one of them with the `Selected` look; a `Tabset`'s tabs
    are these too, `Tabset/2 Tabs` to `/5 Tabs`, with the content under them. Each tab of a tabset or a bar is its own symbol: swap any of them, e.g.
    to `…/Badge` for a badge on that tab, then give it its title and its title's colour again, e.g. `Title Text
    textColor` in a header, and the `Selected` look below if it's the page's. Tabs that link to pages, e.g. a header's navigation, are `Route Tab/…`, or `Route Tabset/2 Tabs` to `/5 Tabs`, an
    `nb-route-tabset` with `outlet="false"` in code, and a phone's along the bottom are `Route Tabset/Bar/3 Tabs` to `/5 Tabs`,
    `appearance="bar"` in a fixed footer, whose tabs are `Route Tab/Bar/…`; one list of tabs serves both, with
    `showIcons="false"` on the header's where its tabs are text. Give the page's tab the `Selected` look and
    the others `Default`: its `Link` and `Link Before` take `Route Tab Link/Selected` and `Route Tab Link Before/Selected`,
    its `Icon` and `Title Text` `Text/Primary/Default`, as the `Route Tab/Bar/Selected` starter shows. In a script,
    `helpers.js`'s `setSelectedTab` moves that look to another tab in one call, or takes it off, for a page that isn't
    one of the tabs, e.g. a home page. A tab's badge is drawn `danger`: give its
    `Badge` a `Badge/<Status>` style for another, e.g. `Badge/Primary`, its `badgeStatus` in code.
-   **Tables**: a row of `Table Header Cell/…`, `Unsorted` or sorted by its column, above rows of `Table Cell/…`, or
    `Table Cell/Tag/…` for a status, whose tag you swap for its look, each by its place in the row: `First`, as many
    `Middle` as there are columns between, and `Last`, which pad the table's edges as code does, and the cells between
    by `table-cell-padding`, side by side at the widths the columns take. A
    column in another typography, e.g. dates in `Code/Hint`, takes that text style on its cells' `Text`. A row is as
    tall as its tallest cell, e.g. one whose text takes a taller line: place the rows that far apart, as code does.
    `Table Cell/Loading`, stretched across the row under the last, is what a table that loads more rows as it scrolls
    shows while they load.
-   **Lists**: `List Item`, one below another, or `List Item/Actions` with what's at its end, a `Tag` you can swap for
    another of the kit's symbols, e.g. a badge or a button; `List Item/Start/…` has a part before its title, a user's
    picture you swap for anything, e.g. an icon or a symbol of your own. In a card, `List Item/In Card/…`, as wide as the card, line up with its
    header and their dividers reach its edges, as a list straight in a card does in code; `List Item/In Card Body/…`, in
    a frame padded as a `Card Body`, line up with its text, dividers too, as a list in a card's body does. Each has a
    `…/Title Only` one, a row of one line without the description. `List Item/Loading`, in each place, is the item a list that loads more as it scrolls shows while they load: last,
    or first while earlier items load.
-   **Cards**: a frame with a card's layer style, such as `Card/Outline`, holding a `Card Header` starter for its
    status, whose text is `Card Header Text/…`, the card header's own font, e.g. a serif the theme gives it through
    `card-header-text-font-family`, a frame with your content, padded as a `Card Body` is, and a `Card Footer`. The card's corners come with the
    theme, as a style can't hold them: each time you apply the theme in the design, as [Your brand](#your-brand) says, it
    rounds the cards composed since, which are square until then; apply it again after composing cards, a run of seconds
    that changes only them, or round the frame by `card-border-radius` yourself. An accent along
    its top is a rectangle in it, as wide as the card and `card-accent-height` tall, with a `Card Accent Top/…` style, as
    `Card/Plain/Accent` draws it. A picture in it is a `Card Media`, whose `Image` takes yours, as a layer with a kit
    style loses a fill you add each time the style syncs. In code, it's an `nb-card` with the inputs the styles stand for, e.g. `accent="info"`.
-   **Steppers**: `Stepper/Horizontal/Step 1` to `/Step 4` have four steps, the one they're named for current and those
    before it completed, as `Stepper/Vertical/…` and `Stepper/Horizontal/Phone/…` do: swap the symbol to move along.
    Each step is a `Stepper Step` you can swap for its state too, except on a phone; it takes the width you give it, its
    connectors shorter or longer, as in code. Its steps keep their width as their labels change, so a longer label runs
    past its step, and the first's and the last's past the stepper's sides, where code makes the step wider: for longer
    labels, or another number of steps, place `Stepper Step/…`
    symbols in a frame of their own, a row or a column, with rectangles in `Stepper Connector` between them, or `Stepper
    Past Connector` after a completed step, as far from each step as `stepper-horizontal-connector-margin`, 16 px in the
    default theme. A step's room beside its index, which its label takes, is `stepper-horizontal-step-margin`, 16 px too; a
    `Stepper Step` keeps its symbol's width, so give one with a longer label the label's width, its index centred over it.
    Its upcoming connectors are a line's colour, `border-basic-color-4`, on a card or the page, and
    `stepper-connector-background-color` gives them another. In code, it's an `nb-stepper`; one that only shows how far along something is has
    steps without content, and is its steps alone.
-   **Accordions, page indicators and button groups**: as many items as you need, from their parts. Stack
    `Accordion Item/Open`, `/Closed` or `/Disabled` one below another in a frame with the `Accordion` style, whose
    corners, `accordion-border-radius`, the theme gives it as it gives a card's; set
    `Page Indicator Dot` side by side, one of them `/Current`; and set button group toggles side by side in a stack
    with a gap of −1, as each overlaps the one before by its border in code: a `…/First` starter, as many `…/Middle` as
    you need and a `…/Last`, e.g. `Button Group Toggle/Filled/Primary/Pressed/Default/First` and
    `Button Group Toggle/Filled/Primary/Unpressed/Default/Last` for a two-way switch, then unwrapped to the size and
    shape you need, e.g. `Button Group Toggle/Medium/Round/First`, keeping its place, as its dividers are its place's. The
    `Accordion`, `Page Indicator` and `Button Group` symbols show one of each. In code, the accordion draws its items' corners and
    dividers, the indicator its dots, and the group joins its buttons: the check names each with its inputs. Anything
    else, e.g. a strip of dates, draw as your design needs: the check names the Lyra components closest to it.
-   **Charts**: draw them as you like, with Sketch's own tools, in a frame named `Chart`, e.g. `Chart: visits`. A
    drawing that shows data but isn't a chart, e.g. a pictogram of a hundred tiles or a progress track, is one of your
    own: name it for what it is, e.g. `Roof: standings`, not `Chart`, and the check lists it as your own drawing.
    `Chart Mark/…` has a style for each mark in each status, which follows the theme's `chart-*` variables as code draws
    them: bars in `Chart Mark/Bar/Primary`, the area under a line in `Chart Mark/Area/…`, grid lines in
    `Chart Mark/Grid/Basic`, and labels in `Chart Mark Text/…`. A line, straight or curved, is a path in
    `Chart Mark/Line/…`, a border as wide as `chart-line-width`, and a dashed one, e.g. a target, in
    `Chart Mark/Dashed/…`, as a series' `dashed` draws it. The check says what code takes for the chart: Lyra's chart with the series'
    statuses, inputs for its grid, axes and points, and the theme's `chart-*` values for what you draw otherwise, e.g. a
    thinner line. In code, a chart is all of Chart.js: a second scale, a band or a label at a point is its options and
    plugins, so draw what the data needs. The `Chart` symbol shows Lyra's charts as Chart.js draws them, in shapes and texts, in the kit's own theme.
-   **Dialogs**: `Dialog` is the one `NbDialogService.confirm()` opens, with a title, a message and its two buttons. For
    other content, a card on a layer filled with `Effect/Backdrop`, over the screen: in code, a component of your own
    that `open()` opens. A sheet along a phone's bottom is `Sheet`, `sheet: true` in code: place it at the screen's
    bottom, as wide as the screen and as tall as the height it rests at, its `sheetDetents`, and draw your content over
    it, below its handle, as on a card, e.g. a `Card Header` and a frame padded as a `Card Body`. A sheet resizes to any
    height, so draw one screen for each height it rests at. Its `Handle`, shown, is the one a sheet that rests at two or
    more heights has, or `sheetHandle: true`: hide it for a sheet without. Under a sheet that dims the page, a layer
    filled with `Effect/Backdrop` covers the screen.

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

-   **An alert has room under its text**: it's a sized one, `Alert/Medium/…`; `Alert/Auto/…`, as the starters are,
    grows with its text, as an alert without a `size` does in code.
-   **A card or an accordion you composed has square corners**: apply the theme again; it rounds the cards and accordions
    composed since.
-   **A control can't be seen on the page**, e.g. a filled basic select or button: its fill and border are
    `color-basic-default`, which is the page's colour in the default theme, as in code. Use its `Outline` look, put it
    on a card, or give the page or the look another shade in the theme; Lyra › Check design lists those it finds as
    `Not seen`.
-   **What's in a frame scaled when a script resized it**: setting a frame's `frame` scales its layers; resize it with
    `helpers.js`'s `resizeLayer`, which keeps them as they are.
-   **A text in a symbol of your own went back to a kit style's look**, e.g. centred initials, after the theme or an
    update: kit styles sync; give it a text style of your own.
-   **The theme reset what you'd set**: `theme` is the whole theme each time; `merge: true` changes only what you pass.

### Right to left

Lyra lays a page out right to left with `dir="rtl"`: rows run from the right, parts sit at the other end, e.g. a
field's icon or a progress bar's value, and arrows that point along the line point the other way. Sketch has no
right-to-left layout, so design in the kit's direction and let the plugin mirror the screens that need checking:
select them and choose **Lyra › Mirror for right to left**.

-   Each selected screen gets a mirrored copy beside the others, named like it with ` · RTL`.
-   The kit's components in it become mirrored copies of their symbols, `Right to left/…`, made once on the design's
    **Right to left** page and reused on the next run, with your overrides kept. The design's own symbols, e.g. a logo,
    stay as they are: Lyra doesn't mirror what the app draws itself.
-   Texts align to the right and keep their own direction, as Sketch draws them. On the page, English sample text in a
    right-to-left layout reads that way only where its element has `dir="auto"`, as the texts Lyra's components show
    do, e.g. a menu's or a tab's titles, a chat's messages and a toast's; in the app's own markup, without it, its
    punctuation moves to the start of the line. [Right to left](https://liquid-js.github.io/lyra/docs/usability/right-to-left-rtl.md) has a rule that marks the app's text
    elements all at once. Right-to-left text needs nothing.

The copies are for checking, not for handing over as a second design: the app takes one design and lays it out both
ways, and Lyra › Check design leaves them out. Mirror again after you change a screen: the new copy replaces the one
made before, where it was. Delete the Right to left page to mirror the kit's symbols afresh, e.g. after a kit update.

* * *

## Your brand

The kit follows Lyra's theme as the app does: its colours, fonts, corners, spacing and borders come from the theme's
variables, and the kit's plugin, **Lyra design kit.sketchplugin**, applies them. Install it by double-clicking it.

-   **In your copy of the kit**, the **Theme** page lists every variable the kit follows: the colours a theme starts from,
    with the text on filled controls, also each status's own, e.g. dark text on a light warning fill, primary text and
    borders; the foundations; the typography and its text case, e.g. buttons' and tabs'; and each component's own, with
    its value or the formula it follows, e.g. `border-radius * 3` for a semi-round button's corners. Change a value or a
    colour's chip, then choose **Lyra › Apply theme**: everything that follows it changes with it, e.g. every button's
    corners with `border-radius`, and every danger shade and state with `color-danger-500`. Clear a value to follow the
    base theme again. Any other variable in `tokens.json` works too: give it to the theme script, as [Scripting the design
    kit](https://liquid-js.github.io/lyra/docs/guides/scripting-the-design-kit.md) shows, and the theme keeps it.
-   **From the [Theme Editor](https://liquid-js.github.io/lyra/theme/theme-editor.md)**, its **Design kit** tab gives a script that applies the theme you
    made there in the same way: run it in the kit from Plugins › Run Script. From a script runner, set its
    `documentPath` and, if the plugin isn't installed, its `themeScript`, in its first lines.
-   **In each design file you hand over**, apply the theme too. The design's symbols and styles come from the kit, as a
    library; the design records the theme, on its Theme page, which shows the theme's own values, and in its settings as
    `lyra-theme`, with its CSS and Sass for the app, which the plugin's `theme-files.mjs` writes to files, so the design
    and the app use one theme.

A theme starts from one of Lyra's themes, as in the Theme Editor: Default, Dark, Cosmic, Corporate, Material Light or
Material Dark. The base theme sets everything your theme doesn't, e.g. Dark's backgrounds, borders, text colours and
shadows, so a dark design starts from Dark and changes only what makes it yours. Pick the base in the Theme Editor:
its script applies your theme over it, and the Theme page names it. The starters boards take the theme's background.

A design for one of Lyra's [platform looks](docs/native/platform-looks) can start from the look's theme instead:
`android`, `gnome`, `ios`, `kde`, `macos` or `windows`, or its dark theme, e.g. `gnome-dark`, as the theme script's
`base`. The kit then takes the look's colours, sizes, corners and type, and the theme records only what you change
over them, with Sass for the app that registers the look's theme from your brand. The kit's symbols stay Lyra's: the
look's own drawing, e.g. GNOME's boxed lists or iOS's glass bars, is its structure CSS in the app, which the kit
doesn't have, and the Android look's colours, which Material makes from the primary, are only near the app's.
A look's base sets its own neutrals, surfaces and type, not from `color-basic-*`: e.g. the Windows base's greys are
WinUI's own colours, which `color-basic-600` doesn't move. Each look's page lists the variables apps change most, with
the look's values, e.g. [Windows](docs/native/look-windows)' `windows-content-layer-background-color`; a kit copy
themed over the base shows every colour variable's value on its Colors page, and the look's Sass in lyr-native,
`styles/_<look>.scss` and its `styles/<look>/` folder, has them all. Where the look's code makes a colour from your
primary in a way the kit can't, e.g. the Windows look's text on the accent, black or white, **Apply theme** names the
variables for you to set. Over the macOS, iOS and Windows bases, popovers, menus and glass surfaces, e.g.
`Surface/Popover` and `Surface/Context Menu`, are see-through colours, which the look's code blurs what's behind:
the kit doesn't, so give your layers over content a background blur, as the app shows them.
The starters draw the controls in the size the look gives them where an app sets none, as the Theme page says: tiny
on macOS, small on Windows, GNOME and KDE, large fields and selects on Android. In code, leave their `size` to the
look; the sized symbols, e.g. `Button/Medium/…`, are still each size.

The kit holds one theme. For light and dark screens, keep a second copy of the kit themed dark beside it: Sketch tells
libraries apart by their documents' IDs, so a copy made in Finder is the same library as the kit. Copy it with the
plugin's `kit-copy.mjs`, which gives the copy an ID of its own, `node "…/Contents/Sketch/kit-copy.mjs" "Lyra design
kit.sketch" "Lyra design kit Dark.sketch"`, apply your dark theme to the copy over Dark, or a look's dark theme, under a
name of its own, e.g. Drumroll Dark, and add it as a library too. Give your own colours, e.g. a brand ink, the same
names in both copies, each copy its scheme's value, as the kit's colours have. Lyra › Swap kit copy then moves the
selected boards to the other copy, by name: their symbols, the symbols, styles and colours their overrides choose,
and their styles and colours, or Sketch's Swap Library moves the whole document. `theme-files.mjs --dark` writes both
themes in one Sass file for the app, and your colours' dark values under the dark theme, as
[Design kit in code](https://liquid-js.github.io/lyra/docs/guides/design-kit-in-code.md) shows.

The variables a brand changes most:

| What          | Variables                                                                                                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colours       | `color-primary-500`, and each status's, e.g. `color-danger-500`, from which their shades follow; the greys, `color-basic-100` to `color-basic-1100`                                                                                                     |
| Page and text | `layout-background-color`, `background-basic-color-1` to `-4`, `text-basic-color`, `text-hint-color`                                                                                                                                                    |
| Text on fills | `text-control-color`, the `…/Control` text styles' colour, and each status's, e.g. `text-control-primary-color` for a filled primary button's label: a light fill, e.g. a yellow primary, takes dark ones                                               |
| Fonts         | `font-family-primary` for text, `font-family-secondary` for headings, `font-family-mono` for code                                                                                                                                                       |
| Type          | `text-heading-1-font-weight` to `-6`, `text-display-font-size`, `text-label-text-transform` and `text-label-letter-spacing` for labels in capitals                                                                                                      |
| Text case     | `button-filled-text-transform`, `button-outline-text-transform`, `button-ghost-text-transform`, `button-hero-text-transform`, `tabset-tab-text-transform` and `route-tabset-tab-text-transform`, which `tokens.json` keeps in its groups' `$extensions` |
| Shape         | `border-radius`, which buttons', inputs' and tags' corners follow, a tag's six times over, `tag-border-radius`, a pill unless it's 0; `card-border-radius`, `card-border-width`, `card-shadow`                                                          |
| Layout        | `header-background-color`, `header-shadow`, `layout-padding`, `layout-medium-padding` and `layout-small-padding`                                                                                                                                        |
| Cards         | `card-header-text-font-family`, e.g. headers in a serif                                                                                                                                                                                                 |

A progress bar's track is the page's own colour, `background-basic-color-3`, and in the Default theme filled basic
buttons and tags are too, `color-basic-300`: they show on cards, `background-basic-color-1`. Placed on the page itself,
they need colours of their own, e.g. `progress-bar-primary-background-color` or `button-filled-basic-background-color`.

Where the kit shows one value for parts the theme can set apart, e.g. buttons' text case in each appearance, Apply
theme says so, with the variables; it warns where the theme makes text hard to read, too. What you change in a design
beyond the theme is the design's own: the app builds it as custom CSS. Beside the Theme board, **For the app** has the
theme two ways, for the app to use one:

-   **Sass**, a theme of its own: the app's `themes.scss`, with `provideNbTheme({ name: '<id>' })`, the name it
    registers, e.g. `drumroll` for a theme called Drumroll.
-   **CSS**, variables over the base theme: loaded after the base theme's prebuilt CSS, with the base theme's name in
    `provideNbTheme`.

Install your theme's fonts first: Sketch draws text in the fonts installed on your Mac when it started, so quit it and
open it again after installing one; a text style can't take a family Sketch doesn't have, which the theme script warns of. Use the same fonts the app
loads, e.g. from Google Fonts; their static files, one per weight, work best. Each weight should show under the
family's own name in Sketch's font menu: a weight listed as a family of its own, e.g. "IBM Plex Mono Medium", isn't
one Sketch picks for the family, and the theme script warns of it. For a family with optical sizes or widths, e.g.
Newsreader, install the static files named after the family alone, its default size: the Google Fonts address the
theme files give asks for weights only, so the app draws that default size too, at every size, as Sketch does.
Install them for every script your content is written in, e.g. a family with Greek or Arabic letters where a text
has them: where a font lacks one, Sketch draws it in a font of the Mac's own, which the app doesn't have.

Over the iOS, macOS and Windows bases, the kit draws text in the first font of the look's stack that Sketch has and
can name: the platforms' own, SF Pro behind `-apple-system` and Segoe UI Variable, aren't, so it shows e.g. Helvetica
Neue, and the theme script warns of a font Sketch doesn't have. Install SF Pro and SF Mono from Apple's developer site
where their licence allows your use, and name them after the system's names in `font-family-primary`, e.g.
`-apple-system, "SF Pro Text", sans-serif`, or name a stand-in there, e.g. Inter for SF Pro, Noto Sans or Selawik for
Segoe UI Variable: on its platform, the app still shows the system's font first. Don't name `.SF NS`, the Mac's hidden
system face: Sketch has no weights of it, and a design that imports its styles shows Times New Roman.

### Kit changes in your designs

When the kit changes, e.g. you apply a theme or take a new Lyra release, save it: Sketch offers the update in each
design that uses the kit as a library, under **Library Updates** at the top right. Accept it, or choose **Lyra ›
Update from kit**, which takes every symbol and style the design uses from the kit at once: instances keep their
overrides, as the kit keeps its layers' identities. Sketch updates the text and layer styles a design's layers use
only with its window in front and the Mac's screen unlocked: with the screen locked, they keep their old look, e.g. a
label still white on a fill a theme made light, until it's unlocked and the update runs again. Don't place a kit style
again to update it, as that adds another copy. Apply the theme in the design again, to record it for the app.

* * *

This page on the web: https://liquid-js.github.io/lyra/docs/guides/design-kit/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
