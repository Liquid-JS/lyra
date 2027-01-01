# iOS Look

The iOS look makes a Lyra app read as a current iOS app, iOS 26 and 27 with Liquid Glass, while it keeps the
product's colour and type: grouped backgrounds and inset cards with large corners, capsule controls, controls that
float over the content as glass, iOS's alert and action sheet, sheets on phones, and its motion. See
[Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md) for setting it up; this page says what the look does and what it asks of
the app's markup.

It draws Lyra's components in iOS's style; it doesn't replace SwiftUI or UIKit. The components keep Lyra's behaviour, some iOS patterns have no Lyra component, and an app needs design work of its own to feel right on iOS: see [What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#what-a-look-isn-t).

* * *

## What it does

-   **Its themes**, `nb-ios-theme($brand)` and `nb-ios-theme($brand, dark)`, give the app iOS's semantic colours: the
    grouped background (`#f2f2f7`, black in dark) under white cards (`#1c1c1e` in dark), labels and their secondary and
    tertiary greys, translucent fills for controls, hairline separators, and the system colours for statuses (green
    success, blue info, orange warning, red danger). Type is the system font, SF Pro on Apple devices, at iOS's text
    sizes: body 17 pt, subheadline 15 pt, footnote 13 pt, headings from the large title's 34 pt down, with SF's
    tracking. Controls are 44 pt tall at the medium size, fields and selects filled and borderless, buttons without
    upper case. Switches are iOS 26's wide ones, on in the app's tint (green with `status="success"`, as Settings'
    are), checkboxes round, as Reminders' are. Tags' sides are in step with their height, 12 pt at the medium size,
    and grey tags' text is the label colour, black in light and white in dark.
-   **Its structure CSS**, `nb-ios-look()`, draws the header's and the tab bar's controls as glass floating over the
    content, which fades out under them; lists as inset grouped cards with separators from the text to the end; a
    switch's knob as a pill; groups of toggles and tabs as segmented controls; selects in rows as menu pickers; menus,
    pickers and toasts as glass; and the confirm dialog as iOS's alert. Progress rings have round ends, as Fitness's
    and a circular progress view's do.
    `nb-spin-buttons` are a UIStepper: − and + halves of a grey rounded rectangle, a short divider between them, at
    the field's end.
-   **`nbIosLook`** makes controls capsules and selects filled; lays out spin buttons `inline`, as a stepper; draws
    progress bars as thin lines (`progressBar.shape: 'line'`), as a progress view, 4pt at `medium`; lays out
    the confirm dialog as an alert, Cancel on the leading side, the action on the trailing side, both sharing the
    width, the action focused unless it's destructive (red), when Cancel is, three or more responses stacked
    (`stackFrom: 3`), and on a phone as an action sheet along the bottom, the action on top; shows a dialog with an `anchor` by it as a popover with an arrow; shows dialogs on
    a phone as sheets floating half a rem off the screen's edges, with iOS 27's 57 × 4 pt grabber only on a sheet that
    resizes, one with `sheetDetents` (`sheetHandle: true` adds it to any other); shows toasts centred at the top, one at a time,
    without an icon; gives each icon role the glyph iOS uses; and fills the selected tab's or menu item's icon
    (`selectedIconStyle: 'filled'`), as a tab bar does.

* * *

## The brand

| Key               | In the iOS look                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| `primary`         | The app's tint: filled buttons, links, the selected tab, checkboxes, radios, switches, the focus ring, picks  |
| `display-font`    | The large title (`text-heading-1`, `h1`) and `text-display`, where iOS apps put a brand's face                |
| `display-font-on` | The type roles in the display font, `(display, heading-1)` by default, e.g. `(display, heading-1, heading-2)` |
| `text-font`       | All other text; SF Pro (the system font) without it                                                           |
| `brand-surfaces`  | Either or both of `title` and `tab-bar`, below                                                                |

The other headings, the header's title, dialog and card titles stay in the text font, as an iOS app keeps its brand's
face for its large titles and SF for the rest.

The surfaces that can carry the brand's colour, as iOS's own apps put an app's colour on them:

-   `title`: the header's title, as Reminders shows a list's title in the list's colour;
-   `tab-bar`: the tab bar's glass, tinted with the brand, as iOS's tinted glass is.

```scss
$brand: (primary: #0f8b8d, display-font: ('Fraunces', serif), brand-surfaces: (title));

$nb-themes: nb-register-theme(ios.nb-ios-theme($brand), ios, default);
$nb-themes: nb-register-theme(ios.nb-ios-theme($brand, dark), ios-dark, dark);
```

Everything else keeps iOS's colours: the grouped greys and the system colours for statuses, so a `success` switch is
the system green and a `danger` button the system red.
Any theme variable can still be set over the look's, e.g.
`nb-register-theme(map.merge(ios.nb-ios-theme($brand), (card-border-radius: 1rem)), ios, default)`.

* * *

## The markup it expects

The look styles the markup an app writes with Lyra anyway. These patterns get iOS's layout:

-   **The header**: a fixed `nb-layout-header` holding an `nb-page-header-outlet`, and in each page an
    `nb-page-header` with the page's title in an `h1` and, on a pushed page, a back button at its start (see
    [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md) and the [Layout](https://liquid-js.github.io/lyra/components/global/layout.md) page). The title is centred on
    the screen in the Headline style (17 pt semibold, the text font), also when only the start has a button; ghost and
    outline buttons in the header are glass circles (an icon) or capsules (a label), and the buttons of an
    `nb-button-group` there share one capsule, as iOS's grouped bar buttons do; give the group an `aria-label`. A
    `*nbPageHeaderSubtitle` is a line under the title in Footnote (13 pt) and the secondary label's grey, as iOS 26's
    navigation subtitle. The content scrolls under the header, which fades it out.

    ```html
    <nb-layout-header fixed>
      <nb-page-header-outlet />
    </nb-layout-header>

    <!-- in a pushed page -->
    <nb-page-header>
      <a nbButton ghost edge="start" *nbPageHeaderStart routerLink=".." aria-label="Back">
        <nb-icon nbLookIcon="back" />
      </a>
      <h1 *nbPageHeaderTitle>Website refresh</h1>
    </nb-page-header>
    ```

-   **The tab bar**: on a phone, `<nb-route-tabset appearance="bar">` in a fixed `nb-layout-footer`, which floats as a
    glass capsule above the content, the selected tab on a lighter pill in the tint. Each tab is 88 pt wide, as in
    iOS 27's apps: three tabs sit in the middle of the screen, four or five span it between its margins. It floats
    over the home bar, 20 pt from the screen's bottom, as `footer-tab-bar-safe-area-overlap` lets it. On a desktop or
    a tablet, a sidebar with `nb-menu`. An `nbTabBarAccessory` before it in the footer, e.g. a mini player, is iOS 26's
    bottom accessory: a glass capsule 48 pt high, as wide as a four-tab bar, 8 pt above it.

-   **Grouped lists**: an `nb-list` on its own is an inset card with large corners; a heading just before it, e.g.
    `<h2 class="subtitle">Pinned</h2>`, is its section's header, bold and lined up with the rows' text. So is a heading
    just before an `nb-card`, and one marked `nbSectionHeader` before anything else, e.g. a grid of cards. Separators start
    at the text, past a leading `nb-user`, `nb-icon` or `nb-checkbox`. A row's chevron is
    `<nb-icon nbLookIcon="disclosure" />`.

-   **Lists in a card and in a sheet**: in an `nb-card` on a page, a list is the card's rows. In a dialog, e.g. a sheet,
    a list is an inset card of its own, and the dialog takes iOS's grouped background around it, as a sheet's form does.

-   **Settings-style sections**: an `nb-card` whose `nb-card-header` comes right before an `nb-list` shows the header
    above the card, small and grey, as the Settings app's section headers are.

-   **Rows with controls**: a toggle that fills its row, `<nb-toggle fullWidth labelPosition="start">` in an
    `nb-list-item`, puts its switch at the row's end; an `nb-select` in an `nb-list-item` is a menu picker, its value grey
    with no field around it, as wide as the value at the row's end, and the row as tall as one without it. A select's
    options are a menu at least 250 pt wide, and its chevron is iOS's up-and-down pair, ⌃⌄, which stays still while
    it's open.

-   **Destructive menu items**: an `NbMenuItem` with `status: 'danger'`, e.g. Delete, has red text and a red icon, as
    iOS's destructive items do. Put it last in the menu.

-   **Submenus**: a context menu item's `children` open on a glass card that grows over the menu from the item's row
    (`submenus: 'stack'`), as iOS's context menus open theirs. The card is headed by the item, in semibold, with its
    chevron turned down at the end and a separator under it; the menu is dimmed and drawn back behind it. Tapping the
    header or the dimmed menu, or pressing Escape, folds it back. A sidebar's or a page's `nb-menu` opens them under
    their items, as an iPad's sidebar expands its sections; set `submenus="stack"` or `"drill"` on it to open them
    there too.

-   **Forms**: an `nb-form-layout` keeps its labels above their fields, as section headers above a SwiftUI form's
    cards: the labels line up with the fields' text, half a line above them, with a header's height and a half between
    one field and the next label. For rows of settings, values at their end, use the grouped list pattern above (see
    [Form Layout](https://liquid-js.github.io/lyra/components/forms/form-layout.md)).

-   **Empty states**: an `nb-empty-state` is laid out as ContentUnavailableView: a 48pt icon in the secondary colour, a
    bold Title 2 and the description in Subheadline, secondary.

    ```html
    <nb-form-layout>
      <label class="label" for="name">Name</label>
      <input nbInput fullWidth id="name" />
      <label class="label" for="notes">Notes</label>
      <textarea nbInput fullWidth id="notes" rows="3"></textarea>
    </nb-form-layout>
    ```

-   **Menu shortcuts**: an `NbMenuItem`'s `shortcut`, e.g. `⌘E`, shows at the row's end in grey on a tablet or a
    desktop, as iPadOS's menus show a keyboard's shortcuts; on a phone it's hidden, as an iPhone's menus never show
    them. Give `keyShortcuts` too, e.g. `Meta+E`, so assistive tech gets them on any screen.

-   **Segmented controls**: an `nb-button-group` of `nbButtonToggle`s is drawn as iOS's segmented control, and so are
    an `nb-tabset`'s tabs: iOS has no tabs inside a page. Set `segmented` on the group for its sliding thumb. A group
    of plain buttons stays a group of buttons. A segmented control, `segmented` or not, is a step below a button of its
    size, as iOS's 32 pt control sits beside a 44 pt button: as tall and as narrow at the sides as a button a size
    smaller, and a tiny one as a tiny button. Its labels stay in the text colour, the selected one semibold, whatever
    the toggles' status. With `fullWidth` the segments share the width equally while their labels fit.

* * *

## Toasts

Toasts are glass capsules centred at the top of the screen, as wide as their text, as the status pills iOS apps show
there (Music's "Added to Library"): the title over the message and an action, e.g. Undo, at the end. They come down
from the top edge. A toast can still go elsewhere with its own `position`, e.g. `bottom-center` above a tab bar.

* * *

## Confirmations

`NbDialogService.confirm()` is iOS's alert on a tablet or a desktop: a title and message aligned to the start, Cancel
on the leading side, the action on the trailing side. With `destructive: true` the action is red and Cancel has the
focus; otherwise the action has it. An `ask()` with three or more responses stacks them, as UIAlertController does:
the action on top, e.g. Save, Don't Save, Cancel. On a phone it's an action sheet along the bottom, the action on top and Cancel
under it. That follows Apple's guidelines: a destructive action the person chose, e.g. Delete from a page's button or
from a menu, is confirmed with an action sheet (iOS's confirmation dialog), as Calendar's Delete Event and Mail's
Delete Draft are; an alert is for something the person didn't ask for, e.g. an error or a permission.

Given the button that asked as its `anchor`, a confirmation on a tablet or a desktop shows by it as a popover with an
arrow, as iPadOS 26's action sheets do; a tap beside it cancels, so its Cancel button is out of sight, kept for screen
readers and shown while it has the keyboard's focus. On a phone it stays an action sheet along the bottom, where iOS
26 anchors it to the button too.

```ts
const deleted = await this.dialogService.confirm(
  { title: 'Delete the draft?', confirmText: 'Delete Draft', destructive: true },
  { anchor: button },
);
```

To ask with an alert on a phone too, give that confirm the alert's layout and no sheet:

```ts
await this.dialogService.confirm(
  {
    title: 'Turn on notifications?',
    message: 'Reminders for tasks due today.',
    confirmText: 'Turn On',
    buttonOrder: 'cancel-first',
    buttonLayout: 'fill',
  },
  { sheet: false },
);
```

* * *

## Theme variables to change

The look sets many of Lyra's theme variables. These are the ones an app most often sets over it, with
`map.merge(ios.nb-ios-theme($brand), (...))`:

| What                      | Variables                                                                                 | The look's value                               |
| ------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Accent                    | `color-primary-*`, from `$brand`'s `primary`                                              | Lyra's blue without a brand                    |
| Page and cards            | `layout-background-color`, `card-background-color`                                        | `#f2f2f7` and white; black and `#1c1c1e`       |
| Menus, popovers, pickers  | `popover-background-color`, `context-menu-background-color`                               | white, near-white glass; `#2c2c2e`, dark glass |
| A dialog holding a list   | `ios-sheet-grouped-background-color`, the look's own                                      | `#f2f2f7`; `#1c1c1e`                           |
| Tab bar glass             | `route-tabset-bar-background-color`                                                       | white at 74 %; `#2c2c30` at 66 %               |
| Tab bar's selected pill   | `route-tabset-bar-tab-selected-background-color`                                          | a grey a little darker than the glass          |
| Scroll edge               | `ios-scroll-edge-color`, `ios-scroll-edge-style`: `soft`, `hard` or `hidden`              | the page's colour; `soft`                      |
| Header buttons' glass     | `ios-control-glass-color`                                                                 | the popover's colour at 72 %                   |
| Section headers           | `ios-section-header-text-font-size`, `-font-weight`, `-line-height`, `-letter-spacing`    | Title 3, bold                                  |
| Tab bar over the home bar | `footer-tab-bar-safe-area-overlap`                                                        | all of it, 34 pt                               |
| Tab bar accessory         | `tab-bar-accessory-background-color`, `-min-height`, `-margin`, `-border-radius`          | the tab bar's glass; 48 pt; 8 pt above; round  |
| Switches when on          | `toggle-basic-checked-background-color`, `toggle-<status>-checked-background-color`       | the tint; the status's colour                  |
| Corners                   | `card-border-radius`, `context-menu-border-radius`, `popover-border-radius`               | 26 pt                                          |
| Control heights           | `control-small-height`, `control-medium-height`, `control-large-height`                   | 34, 44, 52 pt                                  |
| Header                    | `header-height`, `page-header-title-text-font-size`, `page-header-title-text-font-weight` | 52 pt; 17 pt semibold                          |
| Text sizes                | `text-paragraph-font-size`, `text-paragraph-2-font-size`, `text-heading-1-font-size`      | 17, 15 and 34 pt                               |
| Rows                      | `list-item-padding`, `list-item-padding-inline`, `list-item-divider-color`                | 11 pt, 16 pt, the separator grey               |
| Toasts                    | `toastr-width`, `toastr-max-width`, `toastr-border-radius`, `toastr-actions-position`     | as wide as the text up to 30 rem; 32 pt; end   |
| Forms                     | `form-layout-row-gap`, `label-margin`                                                     | 28 pt; 8 pt under a label                      |
| Progress rings            | `progress-bar-ring-line-cap`                                                              | `round`                                        |
| Motion                    | `page-transition-duration`, `dialog-sheet-enter-animation-duration`                       | 450 ms, 500 ms                                 |

The scroll edge is iOS 26's `scrollEdgeEffectStyle`: `soft` blurs and fades the content under the header and over the
tab bar, `hard` puts a nearly opaque bar on a separator line, as iOS 18's bars, for dense pages, and `hidden`, as
`scrollEdgeEffectHidden`, draws none, for a page where nothing scrolls under the bar, e.g. a picture filling its top.

The neutrals are iOS's semantic colours, set as fixed colours in each scheme rather than from Lyra's basic palette, so
a palette (`color-basic-*`) merged over the look doesn't move them. These are the variables that draw each part, with
the look's light and dark values:

-   **Page**: `layout-background-color`, `background-basic-color-2` and `background-basic-color-3`: `#f2f2f7`; black.
-   **Cards, rows and the sidebar**: `background-basic-color-1`, which `card-background-color` takes, and
    `sidebar-background-color`: white; `#1c1c1e`.
-   **A pressed row**: `list-item-active-background-color` and `background-basic-color-4`: `#d1d1d6`; `#3a3a3c`.
-   **Text**: `text-basic-color`: black; white. `text-hint-color` and `text-label-color`: `rgb(60, 60, 67, 0.6)`;
    `rgb(235, 235, 245, 0.6)`. `text-disabled-color`: the same at 0.3.
-   **Separators**: `divider-color`, `list-item-divider-color`, `menu-divider-color`, `border-basic-color-3` and
    `border-basic-color-4`: `rgb(60, 60, 67, 0.29)`; `rgb(84, 84, 88, 0.6)`.
-   **Control fills**: `input-basic-background-color`, `select-filled-basic-background-color`,
    `select-outline-basic-background-color` and `button-group-segmented-background-color`:
    `rgb(118, 118, 128, 0.12)`; the same at 0.24. `toggle-basic-background-color` and
    `button-outline-basic-background-color`: `rgb(120, 120, 128, 0.16)`; the same at 0.32.
-   **Knobs and thumbs**: `toggle-basic-switcher-background-color` and `toggle-basic-checked-switcher-background-color`:
    white in both. `button-group-segmented-thumb-background-color` and `tabset-tab-selected-background-color`: white;
    `#636366`.
-   **Pickers and toasts**: `option-list-background-color` and `calendar-background-color`: white; `#2c2c2e`.
    `toastr-basic-background-color`: the menus' glass, `rgb(250, 250, 252, 0.96)`; `rgb(37, 37, 40, 0.95)`.
-   **Avatars**: `user-picture-box-background-color` and `user-initials-basic-background-color`: `#9a9fa9`; `#6e717a`,
    the initials (`user-initials-text-color`) white in both.

* * *

## Icons

The look gives each icon role the glyph from Lyra's own icons (`@liquid-js/lyr-icons`) that is closest to the SF
Symbol iOS uses:

| Role         | Icon                         | Role       | Icon                     |
| ------------ | ---------------------------- | ---------- | ------------------------ |
| `back`       | `arrow-ios-back-outline`     | `share`    | `upload-outline`         |
| `forward`    | `arrow-ios-forward-outline`  | `search`   | `search-outline`         |
| `close`      | `close-outline`              | `settings` | `settings-outline`       |
| `more`       | `more-horizontal-outline`    | `check`    | `checkmark-outline`      |
| `menu`       | `menu-outline`               | `info`     | `info-outline`           |
| `add`        | `plus-outline`               | `warning`  | `alert-triangle-outline` |
| `edit`       | `edit-outline`               | `error`    | `alert-circle-outline`   |
| `delete`     | `trash-outline`              | `calendar` | `calendar-outline`       |
| `disclosure` | `arrow-ios-forward-outline`  | `person`   | `person-outline`         |
| `expand`     | `arrow-ios-downward-outline` | `filter`   | `funnel-outline`         |
| `collapse`   | `arrow-ios-upward-outline`   | `sort`     | `swap-outline`           |

SF Symbols can't be shipped with an app that isn't native. For icons closer to them,
[Framework7 Icons](https://github.com/framework7io/framework7-icons) (MIT) are drawn after iOS's and named after SF
Symbols. Register the ones the app uses as a pack, and give the look's roles their names:

```ts
import { provideNbSvgIcons } from '@liquid-js/lyr-core';
import { nbIosLook } from '@liquid-js/lyr-native/ios';
import { provideNbPlatformLooks } from '@liquid-js/lyr-native/looks';
import chevronLeft from 'framework7-icons/svg/chevron_left.svg' with { loader: 'text' };
import ellipsis from 'framework7-icons/svg/ellipsis.svg' with { loader: 'text' };
import share from 'framework7-icons/svg/square_arrow_up.svg' with { loader: 'text' };

providers: [
  provideNbSvgIcons('f7', { chevron_left: chevronLeft, ellipsis, square_arrow_up: share }),
  provideNbPlatformLooks({
    ...nbIosLook,
    icons: {
      ...nbIosLook.icons,
      back: { icon: 'chevron_left', pack: 'f7' },
      more: { icon: 'ellipsis', pack: 'f7' },
      share: { icon: 'square_arrow_up', pack: 'f7' },
    },
  }),
];
```

The other roles' names are `xmark` (close), `line_horizontal_3` (menu), `plus`, `pencil` (edit), `trash`, `search`,
`gear`, `chevron_right` (disclosure, forward), `checkmark`, `chevron_down`, `chevron_up`, `info_circle`,
`exclamationmark_triangle`, `exclamationmark_circle`, `calendar`, `person`, `line_horizontal_3_decrease` (filter) and
`arrow_up_arrow_down` (sort). Under `ng serve`, leave the package out of the dev server's prebundling, as
[Register Icon Packs](https://liquid-js.github.io/lyra/icons/register-icon-packs.md) shows.

Framework7 names a filled icon with `_fill`, e.g. `house_fill` for `house`. Give the pack `nbFramework7StyledName` as
its `styledName`, so the selected tab's icon finds its filled one, registering both:

```ts
import { nbFramework7StyledName } from '@liquid-js/lyr-native/ios';
import house from 'framework7-icons/svg/house.svg' with { loader: 'text' };
import houseFill from 'framework7-icons/svg/house_fill.svg' with { loader: 'text' };

provideNbSvgIcons('f7', { house, house_fill: houseFill }, { styledName: nbFramework7StyledName });
```

* * *

## Motion

The themes set the motion measured on iOS 27:

| What            | Motion                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| Pushes and pops | The page slides in on a critically damped spring (450 ms); the page under it moves a third and dims a little |
| Menus, pickers  | Grow from what opened them with a little bounce (300 ms), close in 180 ms                                    |
| Alerts          | Settle from 1.1 times their size as they fade in (300 ms), fade out in 200 ms; the dim fades in 250 ms       |
| Sheets          | Rise on a spring (500 ms), go down in 320 ms                                                                 |
| Toasts          | Come in on a spring with a little bounce (300 ms), go in 200 ms                                              |
| State colours   | 100 ms, as a row's press shows at once                                                                       |

Lyra's handling of reduced motion applies as with any theme. With Reduce Transparency, the glass is opaque.

* * *

## Known gaps

-   **Split buttons**: iOS has none; a button with a menu is a pull-down button, or a menu on a long press. Lyra's
    split button shows as a capsule of two buttons, a divider between them; for an iOS-only design, a button with an
    `nbContextMenu` of its own is closer to the platform.
-   **Large titles**: the header's title is always the centred inline title. A root page's large title, which
    collapses into it on scroll, is the app's to draw.
-   **Anchored confirmations on a phone**: iOS 26 anchors a phone's action sheet to the button that asked; Lyra's is a
    sheet along the bottom.
-   **Context-menu previews**: a long press opens the menu, but no lifted preview of the row.
-   **Gestures and feel**: no swipe actions on rows, no interactive edge swipe back, no tab bar that shrinks on scroll,
    no haptics; the glass doesn't refract or take the colour of the content behind it as Liquid Glass does.
-   **Pickers**: a select opens a list rather than a menu with checkmarks; the date picker is Lyra's calendar, not
    iOS's compact chips or wheels.
-   **Inline pickers**: radios stay radios; iOS lists the choices with a checkmark on the chosen one.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/ios-look/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
