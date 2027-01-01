# KDE Look

The KDE look makes a Lyra app feel at home on the Plasma desktop: Breeze's colours, 5 px corners, 32 px controls,
Noto Sans at 10 pt, tinted highlights with the accent's 1 px line, Kirigami's section headers, dialogs and passive
notifications. The product keeps its own colour as the accent, where Plasma puts the user's accent colour, and its
display face for headings. See [Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md) for setting it up.

It draws Lyra's components in KDE's style; it doesn't replace Qt with Kirigami. The components keep Lyra's behaviour, some KDE patterns have no Lyra component, and an app needs design work of its own to feel right on KDE: see [What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#what-a-look-isn-t).

```scss
@use '@liquid-js/lyr-native/styles/kde';

$brand: (primary: #0f8b8d, display-font: ('Fraunces', serif));

$nb-themes: nb-register-theme(kde.nb-kde-theme($brand), kde, default);
$nb-themes: nb-register-theme(kde.nb-kde-theme($brand, dark), kde-dark, dark);

// After nb-install:
@include kde.nb-kde-look;
```

```ts
import { nbKdeLook } from '@liquid-js/lyr-native/kde';
import { provideNbPlatformLooks } from '@liquid-js/lyr-native/looks';

provideNbPlatformLooks(nbKdeLook);
```

* * *

## The themes

`nb-kde-theme($brand, $scheme)` gives Breeze Light for `light` and Breeze Dark for `dark`:

-   **Surfaces**: the window's grey (#eff0f1, dark #202326) behind white views (dark #141618), headers in Breeze's
    header colour, menus and popups on the window's colour, tooltips in the opposite scheme.
-   **Type**: the system font, Noto Sans first, 13.33 px (10 pt) on 18 px lines, captions at 8 pt; page titles and
    dialog titles at 18 px, as Kirigami's level 1 heading, a page's title in the text font.
-   **Controls**: 32 px high at `small`, the look's default size, Breeze's regular controls; the other sizes are Lyra's,
    24 px at `tiny` and 40, 48 and 56 px above, so a `medium` control is as tall as Lyra's medium one; 5 px corners, 1
    px frames mixed from the text's colour, a 1 px focus line in the accent; icon-only buttons square, as Breeze's tool
    buttons; a ghost `control` button, for a coloured surface, in `text-control-color`; the switch a 36 px track 12 px high, its 18 px knob reaching the track's ends; a progress ring's ends
    round, as Breeze rounds a progress bar's; tags with sides in step with their height, 10 px at `small`.
-   **Highlights**: the accent at 30 % over the surface with its 1 px line for hover (solid in menus, 80 % in lists and
    the sidebar), the default button at 20 % with a 60 % line, the current item and the pressed row solid in the accent
    with white text. Plasma keeps the accent the same in Breeze Dark, so the look does too.
-   **Statuses**: Breeze's positive, neutral, negative and information colours (#27ae60, #f67400, #da4453, #3daee9).
-   **Scrims**: black at 30 % behind dialogs, 45 % in dark.

### The brand

| Key              | What the look does with it                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `primary`        | The accent: highlights, the current item, checked controls, focus, links and the default button |
| `display-font`   | The largest titles (`display`, `heading-1`), dialog titles and a section's root page title      |
| `text-font`      | All other text; Noto Sans, then the system's font, without it                                   |
| `brand-surfaces` | `header` and `sidebar`, which then carry the brand's colour with white text                     |

Without `brand-surfaces` both stay Breeze's: the header in the header colour and the sidebar in the view's white. A
section's root page title is one with no back button before it; the smaller headings keep the text font, as Kirigami's
do, unless the brand's `display-font-on` names them.

* * *

## Markup the look styles

The look's structure CSS only styles markup an app writes anyway:

-   **Page titles**: a page's `nb-page-header`, shown in the header's `nb-page-header-outlet`, is Kirigami's toolbar:
    the back button, then the title at 18 px, its actions at the end. A page with nothing before its title, a
    section's root, takes the brand's display font; a page pushed over it, with a back button, keeps the text font.
-   **Section headers**: a heading (`h2` to `h6`) right before an `nb-list` or an `nb-card`, or one marked
    `nbSectionHeader` before anything else, e.g. a grid of cards, is drawn as Kirigami's section header, bold and a
    little lighter, with a line to the end.
-   **Rows that open something**: an `nb-list-item` with an `nbListItemLink` gets a rounded highlight under the pointer
    and turns solid in the accent while pressed. Desktop lists have no chevrons, so an `nb-icon` with
    `nbLookIcon="disclosure"` is hidden.
-   **Destructive actions**: Breeze marks them by a red icon, not red text. A menu item with `status: 'danger'` and a
    `danger` button with an icon keep the text's colour with a red icon, and a confirm dialog's destructive button is
    a plain one with a red bin.
-   **Dialogs**: the title as a page's, no lines between header, body and footer, buttons at least 80 px wide. A
    dialog's `anchor` is only where it grows from and gives the focus back to (`anchored: false`).
-   **Menus**: an item's `shortcut` at its end, in the text's colour at 70 %, as Breeze draws it. A check item
    (`checked`) shows Breeze's check box at its start, and a radio (`ariaRole: 'radio'`) its radio, checked or not.
    Submenus open under their items; on a phone, a window narrower than the `md` breakpoint, a context menu's open in
    place of the menu, with a row at the top to go back.
-   **Spin boxes**: `nb-spin-buttons` are stacked, as Breeze draws a QSpinBox: two small arrows inside the field's end,
    in the text's colour, the accent's under the pointer, without a fill; an arrow at its limit is dimmed. A split
    button is a button with a menu arrow past a separator, as a tool button with a popup menu.
-   **Forms**: an `nb-form-layout` is Kirigami's FormLayout: the labels beside the fields, aligned to their end, the
    form centred and 30rem wide at most, 4 px between rows and 8 px between a label and its field; the labels go above
    the fields when the form is narrower than 20rem.
-   **Empty states**: an `nb-empty-state` is Kirigami's PlaceholderMessage: a 96 px icon, a demibold heading and the
    explanation, 8 px apart, at 75 % opacity until it has an action, which shows them whole.
-   **The sidebar**: items 4 px in from its edge with 8 px between them, as Kirigami's global drawer.

Two KDE patterns need the app's own markup:

-   **Button order**: KDE puts the affirmative button first, e.g. `Save` then `Cancel`, at the end of the footer. The
    look does so in the confirm dialog; in its own dialogs the app should put the buttons in that order when the KDE
    look is shown (`NbPlatformLookService` tells which look is).
-   **Form labels**: KDE's form labels end in a colon, e.g. `Name:`. Kirigami doesn't add it; each app writes it in
    the label's text, translated with it, since languages write it differently. Do the same in the label's text when
    the KDE look is shown.

* * *

## Theme variables

The themes set Lyra's variables to Breeze's values. These are the ones an app most often changes, merged over the theme
it registers, e.g. `nb-register-theme(map.merge(kde.nb-kde-theme($brand), (sidebar-width: 15rem)), kde, default)`. The
accent comes from the brand's `primary`.

| Variable                             | Light               | Dark                | What it is                               |
| ------------------------------------ | ------------------- | ------------------- | ---------------------------------------- |
| `layout-background-color`            | `#eff0f1`           | `#202326`           | The window and the page                  |
| `sidebar-background-color`           | `#ffffff`           | `#141618`           | The sidebar, a view as Kirigami's drawer |
| `header-background-color`            | `#dee0e2`           | `#2a2e32`           | The toolbar band                         |
| `card-background-color`              | `#ffffff`           | `#141618`           | Cards and dialogs                        |
| `context-menu-background-color`      | `#eff0f1`           | `#202326`           | Menus; option lists and popovers match   |
| `toastr-basic-background-color`      | `#2a2e32` at 90 %   | `#31363b` at 90 %   | Toasts, with every status's              |
| `form-layout-label-position`         | `start`             | `start`             | Labels beside a form layout's fields     |
| `form-layout-max-width`              | `30rem`             | `30rem`             | A form layout's width, centred           |
| `menu-item-shortcut-text-color`      | text at 70 %        | text at 70 %        | A menu item's shortcut                   |
| `border-radius`                      | `0.3125rem`         | `0.3125rem`         | Buttons, fields, items and cards         |
| `control-small-height`               | `2rem`              | `2rem`              | Buttons, fields and selects at `small`   |
| `header-height`                      | `2.875rem`          | `2.875rem`          | The toolbar band                         |
| `sidebar-width`                      | `13.75rem`          | `13.75rem`          | The sidebar                              |
| `sidebar-menu-items-padding`         | `0.4375rem 0.25rem` | `0.4375rem 0.25rem` | Room around the sidebar's items          |
| `sidebar-menu-items-gap`             | `0.5rem`            | `0.5rem`            | Room between the sidebar's items         |
| `text-paragraph-font-size`           | `0.833125rem`       | `0.833125rem`       | Body text, 10 pt                         |
| `text-paragraph-line-height`         | `1.125rem`          | `1.125rem`          | Its line                                 |
| `page-header-title-text-font-size`   | `1.125rem`          | `1.125rem`          | A page's title                           |
| `page-header-title-text-font-family` | the text font       | the text font       | A pushed page's title                    |
| `sidebar-header-height`              | `2.875rem`          | `2.875rem`          | The sidebar's header, at least           |
| `sidebar-header-padding`             | `0.25rem`           | `0.25rem`           | Room around the sidebar header's content |
| `sidebar-header-divider-width`       | `1px`               | `1px`               | The line under the sidebar's header      |

Set them on an element to change one part rather than the whole app, e.g. a sidebar header of the app's own as tall as
the toolbar band, `nb-sidebar { --sidebar-header-padding: 0; --sidebar-header-divider-width: 0; }`, or pushed pages'
titles in smaller type on the outlet that shows them,
`nb-page-header-outlet:has(> .page-header-start:not(:empty)) { --page-header-title-text-font-size: 0.833125rem; }`: see
[Restyling a look's parts](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#restyling-a-look-s-parts).

Parts the table doesn't name, and what draws them:

-   **The default button**, a filled `primary` button: `button-filled-primary-background-color`, the accent at 20 % over
    the button colour (`#fcfcfc`; `#292c30`), and `button-filled-primary-border-color`, the accent at 60 % over it, its
    text in `text-basic-color`; pressed, `button-filled-primary-active-background-color`, the accent at 30 %.
-   **The sidebar's selected row**: `sidebar-menu-item-selected-background-color`, the accent, with
    `sidebar-menu-item-selected-text-color`, `text-control-primary-color`; the row under the pointer,
    `sidebar-menu-item-hover-background-color`, the accent at 30 % over the view, outlined by the structure CSS.
-   **A list's selected row**: the menu's selected colours, the accent with `text-control-primary-color`, which
    `list-item-selected-description-text-color` gives its description too.
-   **A section's root page title**: the structure CSS sets it in `font-family-secondary`, the brand's display font;
    a pushed page's title stays in `page-header-title-text-font-family`.
-   **Dialog titles**: the structure CSS sets them in the look's own type for them, Kirigami's level 1 heading, apart
    from the app's headings: `kde-dialog-title-font-size` (`1.125rem`), `kde-dialog-title-font-weight` (400),
    `kde-dialog-title-line-height` (`1.5625rem`) and `kde-dialog-title-font-family` (`font-family-secondary`, the
    brand's display font).
-   **Form labels**, `label.label` and `nbLabel`: `text-label-font-size` (`0.833125rem`), `text-label-font-weight`
    (400) and `text-label-color`, the text's colour.

* * *

## Defaults

`nbKdeLook` gives:

-   **Size**: `small`, Breeze's regular controls, for every control the app doesn't size; an app's own `size` in
    `provideNbComponentDefaults` wins, e.g. `medium` for Lyra's 40 px controls.
-   **Alerts**: outlined, as Kirigami's inline messages, with their type's icon (`alert.statusIcons`): an information
    sign, a check, a warning triangle or an error sign; a plain alert has none.
-   **Spin buttons**: `stacked`, as a QSpinBox's arrows.
-   **Progress bars**: thin lines (`progressBar.shape: 'line'`), 6 px at `small`, Breeze's, the size they take as the
    controls do, with the percentage or text after the line, at its end, as Breeze shows a bar's text.
-   **The confirm dialog**: the confirming button first, both at the end, push buttons, the one with the focus tinted
    as Breeze's default button: the action, or Cancel when the action is `destructive`, as KMessageBox's `Dangerous`
    option does. Each button has its role's icon, as KDE's standard buttons do (`responseIcons`): a check on a
    confirming one, a cross on Cancel, and a red bin on a destructive one, which stays a plain push button without red
    text, as Breeze marks it by its icon. A response's own `icon` wins, e.g. a disk on Save; `''` leaves it without
    one. `ask()` puts three responses as KDE does: Save, Discard, Cancel.
-   **Toasts**: Kirigami's passive notifications, centred at the bottom of the window in the complementary colours,
    as wide as their text up to 450 px or two thirds of the window, the text wrapping beside the action, four at most,
    for 7 seconds, paused under the pointer, gone on a click, with no close button; plain and primary messages without
    an icon, a status's message with its icon in its colour.

* * *

## Icons

The look uses Lyra's own icons, with Breeze's choices for its roles: `more` is the vertical ⋮ (overflow menus),
`settings` the gear, `delete` the bin in red, and `info`, `warning` and `error` the status icons in their status's
colour. Breeze's own icons are under the LGPL, so the look doesn't ship them; an app whose licence fits can register
them with `provideNbSvgIcons` and name them in its own `NbPlatformLook`.

* * *

## Motion

-   **Pages**: a new page rises from half its height and fades in, in 200 ms, as Kirigami pushes a layer; switching
    between the sidebar's pages is instant.
-   **Menus, popovers and combo lists**: fade in 100 ms.
-   **Dialogs**: fade and rise 36 px in 200 ms, the scrim fading with them.
-   **Toasts**: rise a little as they fade in, in 200 ms, as Kirigami's passive notifications.
-   **States**: hover and press change in 100 ms.

With reduced motion, Lyra's own reduced-motion rules apply.

* * *

## Known gaps

-   **Fonts**: the look asks for Noto Sans, Plasma's default; on a system without it the system's sans-serif is used.
    The look doesn't follow the user's own Plasma font or accent colour, which a browser can't read.
-   **Scrollbars**, **submenus** and **window chrome** stay the browser's and Lyra's own.
-   **Inline messages at a page's top**, **lists beside their details** and **bottom toolbars** are no parts of their own:
    [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md#a-banner) shows each with Lyra's parts.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/kde-look/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
