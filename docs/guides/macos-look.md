# macOS Look

The macOS look makes a Lyra app read as a current Mac app, the way Finder, System Settings, Notes and Photos look on
macOS 27, while the product keeps its colour and its display face. It has two themes, light and dark, the structure
CSS for what no theme variable says, and `nbMacosLook`, the defaults for components, dialogs, toasts and icons. See
[Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md) for setting it up.

It draws Lyra's components in macOS's style; it doesn't replace AppKit or SwiftUI. The components keep Lyra's behaviour, some macOS patterns have no Lyra component, and an app needs design work of its own to feel right on macOS: see [What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#what-a-look-isn-t).

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/globals' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';
@use '@liquid-js/lyr-native/styles/macos';

$brand: (primary: #0f8b8d, display-font: ('Fraunces', serif));

$nb-themes: nb-register-theme(macos.nb-macos-theme($brand), macos, default);
$nb-themes: nb-register-theme(macos.nb-macos-theme($brand, dark), macos-dark, dark);

@include nb-install {
  @include nb-theme-global;
}

@include macos.nb-macos-look;
```

```ts
import { nbMacosLook } from '@liquid-js/lyr-native/macos';
import { nbPlatformThemes, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks';

bootstrapApplication(AppComponent, {
  providers: [
    provideNbTheme({ name: 'macos', themes: nbPlatformThemes('macos') }),
    provideNbPlatformLooks(nbMacosLook),
  ],
});
```

* * *

## What the look does

-   **Type**: the system font (San Francisco, through `-apple-system`) at the Mac's sizes: 13px body text and labels,
    11px captions, 15px bold titles in the toolbar and 26px for a page's large title, macOS's Large Title style
    (`h1`). Buttons and tabs aren't uppercase.
-   **Controls**: 24px with 13px text at `tiny`, the look's default size, macOS's regular controls; the other sizes
    are Lyra's, 32, 40, 48 and 56px, so a `medium` control is as tall as Lyra's medium one and larger than any Mac
    control. Fields in popovers and sheets are regular on a Mac, so leave them at the default size. Buttons are push
    buttons, a grey fill that darkens when pressed, with the default button in the brand's colour.
    Fields are white with a hairline edge, selects are pop-up buttons in a push button's fill with up-and-down
    chevrons, ⌃⌄, and switches, checkboxes and radios take the accent when on.
-   **Steppers and split buttons**: `nb-spin-buttons` are stacked, as NSStepper: a narrow push button of two halves at
    the field's end, up over down, a hairline between them. A split button is NSComboButton's split style: a push
    button with a small chevron past a hairline, which stays still while the menu is open.
-   **Neutrals and surfaces**: a white window, light grey groups of rows (dark grey in dark), a grey sidebar, and
    translucent menus, pop-ups and pickers that blur what's behind them. Separators are hairlines.
-   **Corners**: 6px on controls, 10px on groups, 16px on sheets and 22px on alerts.
-   **Statuses**: the system's green, blue, orange and red, each in its light and dark shade. A destructive button is
    red text on a push button's fill, not a red button.
-   **Focus**: the accent's ring, 3px wide, around the control; a text field also takes the accent on its edge.
-   **Lists and settings**: rows in rounded groups, hairlines between rows inset from the group's edges, and a group's
    title above it rather than in it, as in System Settings. A list's selected row is grey, and the accent while the
    list has the focus, as the sidebar's.
-   **Window**: on a desktop, the sidebar runs to the top of the window, beside the toolbar, and its icons take the
    accent. The selected row is grey, and the accent while the sidebar has the focus. A count beside a row is plain
    grey text, as Mail's are; a badge in a status, e.g. `danger`, stays a coloured capsule.
-   **Toolbar**: the window's colour, a bold title, its buttons as round glass capsules, and a hairline under it once
    the page scrolls under it. The buttons of an `nb-button-group` in it are one toolbar item group: a capsule of
    segments with a hairline between them.
-   **Tables**: `nbTable` is a Mac table view: a 28px header of small grey titles with a hairline under it and short
    hairlines between the columns, the sorted column's title in bold, 24px rows without lines between the cells, and
    every other row on a stripe with rounded ends.
-   **Tabs**: a tabset and a joined button group of toggles are segmented controls: a grey track with the selected segment
    raised in white.
-   **Menus**: dense rows of 13px text, the row under the pointer in the accent with white text, and icons in the
    text's colour. A menu item's keyboard shortcut, e.g. `⌘E`, sits at the row's end in 13px grey, white on the
    highlighted row, as macOS's key equivalents do. Submenus open under their items; on a phone, a window narrower
    than the `md` breakpoint, a context menu's open in place of the menu, with a row at the top to go back.
-   **Forms**: an `nb-form-layout` is an AppKit form: its labels end-aligned in a column of their own beside their
    controls, on the line of the controls' text, the form at most 40rem wide and centred. Narrower than 26rem, the
    labels go above their controls. A checkbox or radio beside a label that wraps sits by its first line, as AppKit's
    do; a switch stays in the middle of its label.
-   **Empty states**: an `nb-empty-state` is laid out as ContentUnavailableView: a 48pt icon in the secondary colour, a
    bold 17pt title and the description in the body's type, secondary.
-   **Progress rings** have round ends, as a circular progress indicator's.
-   **Dialogs**: dialogs hang under the toolbar as sheets do; the confirm dialog is an alert: 260px wide, its bold
    title and its message in 13px text 22px from its edges, an icon, if it has one, 48px above the title, and two
    buttons side by side, sharing its width, or three or more stacked at its full width.

* * *

## The brand

`nb-macos-theme($brand, $scheme)` takes the `$brand` every look takes (see [Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md)):

-   `primary` is the accent, as a Mac app's own accent colour: the default button, the selection in the sidebar and
    menus, switches, checkboxes and radios, focus rings, links and the sidebar's icons. Lyra's blue without it.
-   `display-font` sets the large title (`h1`, `text-heading-1`) and `text-display`; the toolbar's title, the other
    headings, dialog and card titles and all other text keep the system font, as a Mac app does. `display-font-on`
    names other type roles for it, e.g. `(display, heading-1, heading-2)`.
-   `text-font` replaces the system font for all other text. A Mac app rarely does this: leave it out unless the
    product's own text face is part of its identity.
-   `brand-surfaces` are the surfaces that carry the brand's colour, besides the accent:
    -   `sidebar`: the sidebar in a deep shade of the brand's colour, its text and icons in white, as some Mac apps
        draw their source list;
    -   `header`: the toolbar in the brand's colour, its title and buttons in white.

An unknown surface is a Sass error. `$scheme` is `light` or `dark`; register the light theme over Lyra's `default`
theme and the dark one over its `dark` theme.

```scss
$brand: (primary: #6b3fa0, brand-surfaces: (sidebar));
```

* * *

## Markup the look expects

The look styles the markup a Lyra app writes anyway. These patterns get the most out of it:

-   **A window with a sidebar**: a fixed `nb-layout-header` and an `nb-sidebar` at the start with an `nb-menu`. Leave
    the sidebar without `fixed`, which would lay it over the content as a drawer. On a desktop the sidebar takes the
    full height and the header becomes the toolbar of the content beside it. A sidebar with an `nb-sidebar-header`
    keeps it at its top; without one, its content starts below the toolbar's height, where a desktop wrapper puts the
    window's controls.

    ```html
    <nb-layout>
      <nb-layout-header fixed>
        <nb-page-header-outlet />
      </nb-layout-header>
      <nb-sidebar>
        <nb-menu [items]="sections" />
      </nb-sidebar>
      <nb-layout-column>
        <nb-page-header>
          <h1 *nbPageHeaderTitle>Projects</h1>
        </nb-page-header>
        …
      </nb-layout-column>
    </nb-layout>
    ```

-   **The toolbar**: each page's `nb-page-header`, shown in the header's `nb-page-header-outlet` (see
    [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md)): its title in 15px bold at the start, with a `*nbPageHeaderSubtitle` under
    it in 11px grey, a back button in its start and its actions in its end, as ghost or outline buttons; an icon alone
    gets a round button. Name icons by role, e.g. `<nb-icon nbLookIcon="back" />`.

-   **A group of rows**: an `nb-list` outside a card is a group. A row that starts with an `nb-user` insets the
    hairline below it to where the text starts.

-   **A list to pick from**, e.g. a list--details window's: an `nb-list` with `arrowKeys`, its rows' `nbListItemLink`s
    selecting. The arrow keys move through it, as through a Mac's lists, and a clicked row takes the focus, so its
    selection shows the accent. Without `arrowKeys`, Safari and WKWebView (Tauri's) don't focus a button that's
    clicked, so the list doesn't get the focus and the selection stays grey.

    ```html
    <nb-list arrowKeys>
      @for (note of notes; track note.id) {
        <nb-list-item [selected]="note === current()">
          <nb-list-item-title><button nbListItemLink (click)="current.set(note)">{{ note.title }}</button></nb-list-item-title>
        </nb-list-item>
      }
    </nb-list>
    ```

-   **A settings group**: an `nb-card` whose `nb-card-header` is followed straight by an `nb-list`. The header becomes
    the group's title above it. Put the label at the start of each row and its control at the end. A heading marked
    `nbSectionHeader` is a group's title too, bold at the body's size, before anything else, e.g. a grid of cards.

    ```html
    <nb-card>
      <nb-card-header>Notifications</nb-card-header>
      <nb-list>
        <nb-list-item>Task reminders <nb-toggle [(checked)]="reminders" aria-label="Task reminders" /></nb-list-item>
      </nb-list>
    </nb-card>
    ```

-   **A segmented control**: an `nb-button-group` of filled `nbButtonToggle`s, joined (not `separate`), or an
    `nb-tabset`.

-   **A table**: `nbTable`, with `nbSort` and `nbSortHeader` for sorting by a column. The look draws its rows' stripes
    whether or not it's `striped`.

-   **A form**: an `nb-form-layout` with each control's label before it: `label[nbLabel]` with `[for]` set to the
    control's `nbValidation`, or a plain `label.label` with the field's id. macOS ends such labels with a
    colon, "Name:"; write it in the label's text, where each language can write its own (French puts a space before
    it), rather than have the look add it.

    ```html
    <nb-form-layout>
      <label class="label" for="name">Name:</label>
      <input nbInput fullWidth id="name" />
      <label class="label" id="owner">Owner:</label>
      <nb-select fullWidth aria-labelledby="owner">…</nb-select>
    </nb-form-layout>
    ```

-   **Menu shortcuts**: an `NbMenuItem`'s `shortcut` in Apple's symbols, e.g. `⌘E` or `⇧⌘S`, and `keyShortcuts` in
    ARIA's syntax, e.g. `Meta+E`, for assistive tech. The menu shows them; the app binds the keys.

-   **A destructive action**: a button with `status="danger"`, which the look draws as red text on a push button's
    fill.

* * *

## Defaults

`nbMacosLook` gives:

-   **Size**: `tiny`, AppKit's regular controls, for every control the app doesn't size; an app's own `size` in
    `provideNbComponentDefaults` wins, e.g. `medium` for Lyra's 40px controls.
-   **Selects**: the `filled` appearance, a pop-up button.
-   **Progress bars**: thin lines (`progressBar.shape: 'line'`), as a bar progress indicator, 6px at `tiny`, the size
    they take as the controls do, and 2px thicker each size up, with the value or text after the line.
-   **The confirm dialog**: an alert, as macOS 11 and later lay one out: two buttons side by side, sharing its width,
    Cancel on the leading side; three or more (`stackFrom: 3`) one above the other at its full width, the one that
    confirms on top, any others below it, Cancel at the bottom. Push buttons, the default one (with the focus, so
    Return presses it) in the accent: the action, or Cancel when the action is `destructive`, whose label is then red.
    `ask()` stacks Save, Don't Save, Cancel.
-   **Dialogs**: shown under the toolbar, as a sheet hangs from it; a click beside one doesn't close it, Escape does.
    A dialog's `anchor` is only where it grows from and gives the focus back to: an alert stays an alert
    (`anchored: false`).
-   **Toasts**: at the top end of the window, as macOS's notifications are, for five seconds: 344px wide, the title
    above the message and the actions at the end, sliding in from the side.

The app's own defaults and each component's inputs win, as with every look.

* * *

## Theme variables to change

The look sets many of Lyra's theme variables. These are the ones an app most often sets over it, with
`map.merge(macos.nb-macos-theme($brand), (...))`:

| What                 | Variables                                                                                               | The look's value                              |
| -------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Accent               | `color-primary-*`, from `$brand`'s `primary`                                                            | Lyra's blue without a brand                   |
| Window and groups    | `layout-background-color`, `card-background-color`                                                      | white and `#f5f5f7`; `#1e1e1e` and `#2a2a2c`  |
| Neutral shades       | `background-basic-color-1` to `background-basic-color-4`                                                | white to `#e3e3e5`; `#2c2c2e` to `#161617`    |
| Sidebar              | `sidebar-background-color`, `sidebar-width`, `sidebar-menu-item-icon-color`                             | `#efeff1`; `#28282a`; 220px; the accent       |
| Toolbar              | `header-background-color`, `header-height`, `macos-toolbar-button-background-color`, the look's own     | the window's colour; 52px; white, `#2c2c2e`   |
| Toolbar title        | `page-header-title-text-font-size`, `page-header-title-text-font-weight`                                | 15px bold                                     |
| Menus and pop-ups    | `context-menu-background-color`, `popover-background-color`                                             | translucent near-white; translucent `#28282a` |
| Table stripes        | `macos-table-stripe-color`, the look's own                                                              | black at 4 %; white at 5 %                    |
| Corners              | `border-radius`, `card-border-radius`, `window-border-radius`                                           | 6px, 10px, 16px                               |
| Control heights      | `control-tiny-height`, `control-small-height`, `control-medium-height`                                  | 24, 32, 40px                                  |
| Text sizes           | `text-paragraph-font-size`, `text-paragraph-2-font-size`, `text-heading-1-font-size`                    | 13, 11 and 26px                               |
| Rows                 | `list-item-padding`, `list-item-padding-inline`, `table-row-min-height`                                 | 10px, 12px, 24px                              |
| Notifications        | `toastr-width`, `toastr-message-position`, `toastr-actions-position`                                    | 344px; `below`; `end`                         |
| Notification colours | `toastr-<status>-background-color`, `toastr-<status>-border-color`                                      | `#f6f6f8` at 92 %; `#28282a` at 92 %          |
| Forms                | `form-layout-label-position`, `form-layout-max-width`, `form-layout-row-gap`, `form-layout-stack-width` | `start`; 40rem; 8px; 26rem                    |
| Menu shortcuts       | `menu-item-shortcut-text-color`, `menu-item-shortcut-text-font-size`                                    | the secondary grey; 13px                      |
| Progress rings       | `progress-bar-ring-line-cap`                                                                            | `round`                                       |
| Motion               | `dialog-enter-animation-duration`, `overlay-leave-animation-duration`                                   | 180ms, 200ms                                  |

The window, groups, sidebar and menus take the colours above, not the neutral shades, which draw other parts, e.g. the
toolbar's buttons, whose `macos-toolbar-button-background-color` is `background-basic-color-1`. A notification is the
same translucent material, with a hairline edge, whatever its status, its text in `text-basic-color`; the status shows
only in its icon. A design with coloured notifications sets each status's `toastr-<status>-*` colours.

* * *

## Icons

The look uses Lyra's own icons, as the closest open-licensed match for SF Symbols' outlines: chevrons for `back`
and `forward`, a pencil for `edit` and a gear for `settings`; Lyra's icon for every other role.

SF Symbols can't ship with an app that isn't Apple's. For icons closer to them, e.g. a share icon that's a box with
an arrow, register an open-licensed pack such as [Lucide](https://lucide.dev) (ISC licence) and give the roles its
icons:

```ts
provideNbPlatformLooks({ ...nbMacosLook, icons: { ...nbMacosLook.icons, share: { icon: 'share', pack: 'lucide' } } });
```

* * *

## Motion

The look follows the motion measured on macOS 27 rather than Lyra's:

-   Pages change at once, with no transition, as a Mac app's content does.
-   Presses, hovers, selection and segmented controls change at once.
-   Menus, pop-ups, pickers and tooltips appear at once and fade out over 200ms (tooltips 150ms).
-   Dialogs and alerts grow from 90% as they fade in, over 180ms, and the window dims over 250ms.
-   Toasts come in over 250ms and go over 200ms.
-   The toolbar's hairline fades in over the first few pixels the page scrolls, where the browser supports
    scroll-driven animations.

With reduced motion, Lyra's own reductions apply, e.g. overlays close without fading.

* * *

## Known gaps

-   **No window chrome**: the look draws no title bar or traffic lights; a desktop wrapper gives them. The sidebar
    leaves room for them at its top.
-   **Selects**: a select's menu opens below it, not over it with the chosen item on the pop-up button as macOS's
    does.
-   **The switch** moves its knob with Lyra's timing, not the platform's spring.
-   **The sidebar's selection**, and a list's, takes the accent while the sidebar or the list has the focus, not while
    the window is active. In Safari and WKWebView, a list's takes it after a click only with `arrowKeys` (see
    "A list to pick from").
-   **The confirm dialog** always focuses a button; macOS can show an alert where no button is the default.
-   **Materials** blur only where the browser supports `backdrop-filter`; elsewhere they're nearly opaque.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/macos-look/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
