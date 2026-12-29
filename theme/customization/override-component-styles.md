# Override Component Styles

Most changes to a component's look need no CSS of your own. Reach for them in this order:

1.  **Inputs and defaults**: `appearance`, `status`, `size`, `shape`, `fullWidth` and the like on the component, or for
    the whole app with [Component Defaults](https://liquid-js.github.io/lyra/theme/customization/component-defaults.md).
2.  **Theme variables**: every colour, size, padding, corner and font a component draws with is a variable, listed on
    its page's Theme tab with its default and what it follows. Set them in your
    [theme](https://liquid-js.github.io/lyra/theme/customization/create-custom-theme.md) for the whole app.
3.  **CSS custom properties on an element**: the same variables, set in CSS on a part of the page, change the
    components inside it alone, with no selector to win against:

    ```css
    .toolbar {
      --button-ghost-basic-text-color: var(--text-hint-color);
      --button-medium-icon-size: 1rem;
    }
    ```

    Set the variable the component reads, e.g. `--menu-item-padding`, not one it follows, e.g. `--border-radius`: a
    variable that follows another is worked out where the theme sets it, on the `body`, so changing the other one
    lower down doesn't reach it. Change the one it follows on the theme's class, as
    [CSS Custom Properties](https://liquid-js.github.io/lyra/theme/customization/css-custom-properties.md) does, to change both everywhere.
4.  **CSS rules**, for what no variable covers, as below.

* * *

## Where Lyra's styles are

A component has up to two kinds of rules:

-   **Theme rules**, written once into the app's global styles by `nb-install`: plain selectors of the component's
    element or attribute and its classes, e.g. `[nbButton].appearance-filled.status-primary:hover`, specificity
    (0,4,0). States add to it: `:hover`, `:focus-visible`, `[disabled]` and `:not(…)` each count as a class.
-   **Its own styles**, scoped by Angular: each part of the selector gets an attribute, `[_nghost-…]` or
    `[_ngcontent-…]`, which counts as a class. `:host .text` becomes `[_nghost-a] .text[_ngcontent-a]`, (0,3,0).

Your browser's developer tools show which rule sets a property, and its selector.

* * *

## Win without `!important`

-   **Write overrides in a global stylesheet**, e.g. `styles.scss`, after `nb-install`. A component's parts aren't in
    your component's template, so its scoped styles don't reach them (`::ng-deep` does, but is deprecated).
-   **Match Lyra's selector, then add one class of your own**, e.g. on the container: a radio's circle takes its
    colour from `nb-radio.status-basic .native-input:enabled + .outer-circle`, (0,4,1), which
    `.sort-menu nb-radio.status-basic .native-input:enabled + .outer-circle` overrides; a rule of equal specificity
    wins when it comes later. Against a component's own styles, count each `[_nghost-…]`/`[_ngcontent-…]` as a class:
    the sidebar's `[_nghost-a] nb-sidebar-header`, (0,1,1), loses to `.app-sidebar nb-sidebar-header`, (0,1,1) later,
    but not to `nb-sidebar nb-sidebar-header`, (0,0,2).
-   **Include the state** you're changing: a rule for `[nbButton].appearance-ghost` doesn't change its `:hover`, which
    Lyra writes separately with one class more.
-   **Keep overrides out of cascade layers.** Rules outside any layer beat rules in one, whatever their specificity, so
    Lyra's rules beat yours if yours are in a `@layer`, e.g. CSS frameworks' utility classes.
-   **The focus ring is a `box-shadow`**, `0 0 0 <width> <colour>` from the component's `*-outline-width` and
    `*-outline-color` variables; outline and ghost buttons add an inset tint, `button-*-focus-inset-shadow-color`. A
    `box-shadow` of your own replaces it: scope yours to `:not(:focus-visible)`, or include the ring in it.

* * *

## Parts and classes

The elements inside each component, and the classes it sets, that a rule can target. `status-<status>` stands for
`status-basic`, `status-primary` and the others; `size-<size>` for `size-tiny` to `size-giant`. Components get
`nb-transition` once they've shown, which turns their transitions on.

The current or chosen item has the class `selected`: a menu's selected item, the selected tab and route tab, a table
of contents' current entry and a page indicator's current dot. Before, it was `active`, which they still have as well;
it's deprecated and goes in the next major version, so select `.selected` in new rules.

### Button

`[nbButton]` on a `button`, `a` or `input`, with no parts of its own: its content is yours.

-   Classes: `appearance-<filled|outline|ghost|hero>`, `status-<status>`, `size-<size>`, `shape-<shape>`, and
    `full-width`, `icon-start`/`icon-end` (an icon first or last; both is an icon button), `edge-start`/`edge-end`,
    `btn-inline`, `btn-disabled`, `btn-loading`.
-   Theme: `[nbButton].appearance-filled.status-primary:hover` (0,4,0); icons as `[nbButton].size-medium nb-icon`.

### Button group

`nb-button-group`, classes `separate`, `full-width`; its buttons are `[nbButtonToggle]`, with the button's classes. A
pressed one has `aria-pressed="true"` (a link `aria-current="page"`), not a class, and its status class: `status-basic`
until pressed, then its status, `status-primary` for `basic`.

-   Theme: `nb-button-group [nbButtonToggle].appearance-outline:is([aria-pressed=true], [aria-current=page])` (0,3,1);
    joined buttons' corners and borders by `nb-button-group:not(.separate) [nbButtonToggle]…` rules up to (0,7,1).

### Menu and context menu

`nb-menu`, class `horizontal`:

```text
ul.menu-items
  li.menu-item (.menu-group)
    a (.selected)
      nb-icon.menu-icon
      span.menu-title
      nb-icon.expand-state (.expanded)        a parent's chevron
    div.menu-item-row                         a parent with a link of its own: the link, then
      button.menu-toggle > nb-icon.expand-state
    ul.menu-items (.collapsed | .expanded)    its submenu
```

-   Theme: `nb-menu .menu-item a.selected` (0,2,2). Its own styles are `[_nghost-…] .menu-items` and the like, (0,2,0)
    and up.
-   `nb-context-menu` holds an `nb-menu.context-menu`, in the overlay (`.cdk-overlay-pane`, with your
    `nbContextMenuClass`); its position is a class, `nb-overlay-bottom` and the like, and it has `nb-overlay-enter` /
    `nb-overlay-leave` while it opens and closes. Its trigger has `context-menu-host`.

### Popover

`nb-popover`, in the overlay pane (with your `nbPopoverClass`), with `nb-overlay-<position>` and the enter and leave
classes: `span.arrow`, then `nb-overlay-container`, which holds your content, or `div.primitive-overlay` for text.

-   Theme: `nb-popover .primitive-overlay` (0,1,1), `nb-popover.nb-overlay-bottom .arrow` (0,2,1).

### Dialog and sheet

`nb-dialog-container`, classes `sheet` and `full-screen`, in the overlay pane (with the config's `dialogClass`), over
a backdrop with the config's `backdropClass`, `overlay-backdrop` by default. It holds your component or template
alone, so style your own. `confirm()` shows `nb-confirm-dialog`:
`nb-card > nb-card-header, nb-card-body, nb-card-footer.actions > [nbButton] [nbButton]`.

### Tabs

`nb-tabset`, classes `full-width`, `nowrap`, `overflow-more`, `clip-start`, `clip-end`:

```text
div.scroll-row > ul.tabset
  li.tab (.selected .disabled .responsive .overflowed)
    a.tab-link > nb-icon, span.tab-text, nb-badge.tab-count
div.more > button.tab-link.more-button        tabs that don't fit
button[nbButton].scroll-button (.start | .end)
nb-tab (.content-active .disabled)            the panels
```

-   Theme: `nb-tabset .tab.selected .tab-link` (0,3,1).

`nb-route-tabset`, classes `full-width`, `appearance-bar`, `collapsed` (a `button.menu-button` instead of the tabs),
`nowrap`, `overflow-more`, `clip-start`, `clip-end`: as the tabset's, with `ul.route-tabset > li.route-tab` and the
icon in `span.tab-icon`.

-   Theme: `nb-route-tabset .route-tab.selected .tab-link` (0,3,1),
    `nb-route-tabset.appearance-bar .tab-link .tab-icon nb-icon` (0,3,2).

### List

`nb-list > nb-list-item`, which hold your content: `nb-list-item-title`, `nb-list-item-description`,
`nb-list-item-actions`, and links with `nbListItemLink`, class `list-item-link`. No classes of their own.

-   Theme: `nb-list-item` (0,0,1), `nb-list-item:has(.list-item-link)` (0,1,1).

### Toggle and checkbox

`nb-toggle`, classes `status-<status>`, `size-<size>`, `toggle-label-<left|right|start|end>`, `full-width`:

```text
label.toggle-label
  input.native-input                          hidden, takes the focus
  div.toggle (.checked) > span.toggle-switcher > nb-icon
  span.text                                   the label
```

`nb-checkbox`, classes `status-<status>`, `size-<size>`, `full-width`:

```text
label.checkbox-label
  input.native-input
  span.custom-checkbox (.checked .indeterminate) > nb-icon.custom-checkbox-icon
  span.text
```

-   Theme: `nb-toggle.status-primary .toggle.checked` (0,3,1); focus as
    `nb-checkbox .native-input:focus-visible:checked + .custom-checkbox` (0,4,1).

### Select

`nb-select`, classes `appearance-<outline|filled|ghost|hero>`, `status-<status>`, `size-<size>`, `shape-<shape>`,
`full-width`, `open`:

```text
button.select-button (.placeholder .empty .top .bottom)    top or bottom: where its list is open
  span (.select-label-chips) > nb-select-label | span.select-chips > nb-tag | span
  nb-icon                                                   the chevron
```

Its list, `nb-option-list` (`size-<size>`, `position-top`/`position-bottom`, your `optionsListClass`), in the overlay
pane (with `optionsPanelClass`): `ul.option-list` of `nb-option` (`selected`, `active`, `multiple`), `nb-option-group`
(`span.option-group-title`) and `nb-option-nested` (`div.option-nested-row`), with `div.select-search` above a
searchable one.

-   Theme: `nb-select:is(.appearance-outline, .appearance-ghost).status-primary .select-button:focus` (0,4,1),
    `nb-option.selected.active` (0,2,1).

### Input

`[nbInput]` on an `input` or `textarea`, classes `status-<status>`, `size-<size>`, `shape-<shape>`, `input-full-width`,
`input-ghost`; no parts. `nb-form-field`, around it with `nbPrefix`/`nbSuffix` content, has
`div.nb-form-field-addon` around each, and `div.nb-form-control-container` around the input.

-   Theme: `[nbInput].status-primary:focus` (0,3,0), `[nbInput].input-ghost.status-primary:not(:hover, :focus)`
    (0,4,0).

### Layout and sidebar

`nb-layout`, classes `window-mode`, `with-scroll`, `with-subheader`:

```text
div.scrollable-container > div.layout
  nb-layout-header (.fixed .subheader) > nav
  div.layout-container
    nb-sidebar
    div.content
      nb-layout-header.subheader
      div.columns > nb-layout-column (.start)
      nb-layout-footer (.fixed) > nav
```

These are plain class names, so a global rule of yours for `.content`, `.layout` or `.columns` styles the layout too.
Give such rules a class of your own, or put them in your component's styles.

`nb-sidebar`, classes `fixed`, `start`/`end` (`left`/`right`), `expanded`/`compacted`/`collapsed`, `drawer` while it
lies over the page:

```text
div.drawer-backdrop
div.main-container
  nb-sidebar-header
  div.scrollable                              your content
  nb-sidebar-footer
```

-   Theme: `nb-layout-header:not(.subheader) > nav` (0,1,2), `nb-sidebar.expanded` (0,1,1),
    `nb-sidebar nb-sidebar-header` (0,0,2). Their own styles reach `nb-sidebar-header` and `nb-sidebar-footer` as
    `[_nghost-…] nb-sidebar-header`, (0,1,1).

* * *

## Related Articles

-   [CSS Custom Properties](https://liquid-js.github.io/lyra/theme/customization/css-custom-properties.md)
-   [Create Custom Theme](https://liquid-js.github.io/lyra/theme/customization/create-custom-theme.md)
-   [Component Defaults](https://liquid-js.github.io/lyra/theme/customization/component-defaults.md)
-   [Style Other Elements](https://liquid-js.github.io/lyra/theme/customization/style-other-elements.md)

This page on the web: https://liquid-js.github.io/lyra/theme/customization/override-component-styles/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
