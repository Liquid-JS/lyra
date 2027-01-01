# Android Look

The Android look makes a Lyra app feel at home on current Android (Material 3 Expressive, Android 16 and later): its
colour scheme from the brand's colour, its type scale and densities, segmented lists with accent section titles, the
navigation bar's pill, pill buttons, outlined fields, Material's dialogs, bottom sheets and snackbars, and Android's
motion. It keeps the product's colour, display face and content. See [Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md) for
setting it up.

It draws Lyra's components in Android's style; it doesn't replace Jetpack Compose. The components keep Lyra's behaviour, some Android patterns have no Lyra component, and an app needs design work of its own to feel right on Android: see [What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#what-a-look-isn-t).

* * *

## Themes

`nb-android-theme($brand, $scheme, $roles)` gives the light theme with `$scheme: light` (the default), to register over Lyra's
`default` theme, and the dark one with `$scheme: dark`, over its `dark` theme:

```scss
@use '@liquid-js/lyr-native/styles/android';

$brand: (primary: #0f8b8d, display-font: ('Fraunces', serif), brand-surfaces: (header));

$nb-themes: nb-register-theme(android.nb-android-theme($brand), android, default);
$nb-themes: nb-register-theme(android.nb-android-theme($brand, dark), android-dark, dark);
```

The themes set:

-   **Colour**: Material's colour roles from the brand's `primary`, as Android derives a scheme from a seed colour:
    the tonal-spot scheme of Material's 2021 colour spec, with tonal palettes in HCT and each role at its tone, the
    same colours as [Material's colour library](https://github.com/material-foundation/material-color-utilities) to
    within one step of each channel. The one difference: in light, `primary` is the brand's colour itself, not its
    tone 40. Pages sit on the low surface container in light and the surface in dark; rows, cards and lists on the
    lowest container in light and the high one in dark; the navigation bar on the container, as Android's settings
    and Google's apps draw them. Danger is the scheme's error; success, info and warning are Material's tones for
    each scheme.
-   **Type**: Material's type scale in Roboto, the system font (the brand's `text-font` instead). The brand's
    `display-font` goes where Material puts a brand typeface: on the display, headline and title large styles, Lyra's
    `display` and `heading-1` to `heading-5`, and so on the top app bar's title and dialogs' headlines; `heading-6`
    (title medium) and smaller text stay in the text face. The brand's `display-font-on` picks other roles. Buttons
    aren't in capitals.
-   **Shapes and sizes**: pill buttons 40dp high with 18dp icons, icon buttons' icons 24dp (20dp at `small`), as
    Material's icon buttons, fields 56dp, a 64dp top app bar, 28dp corners on dialogs and sheets, 16dp on menus, Material's switch, checkbox (its check mark larger in the box than Lyra's) and radio button, and
    round ends on the progress ring, as Material 3's circular progress indicator has.
-   **Snackbars**: the inverse surface, one block of text, the title over the message, with the action at its end in
    the inverse primary colour. On a tablet or desktop they're as wide as their text, from 320dp to 576dp, as
    Material's are from 600dp up, 24dp from the window's edges; on a phone they span the screen less 8dp at each
    side.
-   **Forms**: an `nb-form-layout` puts each label above its field, 16dp from the next.
-   **Menus**: a menu item's `shortcut` is trailing text in on-surface-variant, label large, 12dp after the title, as
    Android's menus show shortcuts with a hardware keyboard. A menu item's badge count is plain text at the row's end,
    label large in the row's colour, as a navigation drawer's badge label; a dot stays the small badge.
-   **Badges**: an `nb-badge` elsewhere, e.g. on a tab or an icon button, is Material 3's: a count 16dp high and at
    least as wide, in label small with round ends; a dot 6dp across.
-   **Focus and scrims**: a 3dp focus ring in the secondary colour, and a 32% black scrim behind dialogs and sheets.
-   **Motion**: see [Motion](#motion).

### A scheme of your own

An app with a Material scheme of its own, e.g. from Material Theme Builder, passes its roles as `$roles`, by Material's
names in kebab case; every surface, text colour and control follows them, and roles it leaves out are derived as above.
`android.$role-names` lists the names; any other name is an error:

```scss
$roles: (
  primary: #056b5c,
  secondary-container: #cde8e0,
  surface-container-low: #eff5f2,
  surface-container: #e9efec,
  on-surface-variant: #3f4946,
);

$nb-themes: nb-register-theme(android.nb-android-theme($brand, $roles: $roles), android, default);
```

### Brand surfaces

`brand-surfaces` takes `header`, the top app bar, and `tab-bar`, the navigation bar at the bottom. A listed surface
takes the brand's container tone (the primary container) instead of the surface colour, e.g. for a product whose header
has always been its colour. Without them both stay neutral, as most Android apps have them. Any other surface is an
error.

* * *

## Structure

Include the look's structure CSS after `nb-install`; it applies only under themes whose `look` is `android`:

```scss
@include android.nb-android-look;
```

It works on the markup an app writes anyway, with a few patterns:

-   **Lists are segmented groups**: an `nb-list`'s rows are separate tiles 2dp apart, with 20dp corners on the group's
    first and last rows, as Android's settings have them, and 4dp ones in between, and no dividers. An app sets the
    outer corners with `--nb-android-list-radius`, e.g. `nb-list.content { --nb-android-list-radius: 1rem; }`. On a
    sheet the tiles keep the page's tile colour, a step off the sheet's.

-   **A section's title is the heading right before its list**: a heading, `h1` to `h6`, or an element with the
    `subtitle`, `subtitle-2` or `label` class, right before an `nb-list` or an `nb-card`, or one marked
    `nbSectionHeader` before anything else, e.g. a grid of cards, takes the primary colour and the section title's
    type, 8dp in from the group's edge, 24dp below what's above it (8dp when it starts its container) and 8dp above the
    group. Its colour and padding are `android-section-title-text-color` and
    `android-section-title-padding`:

    ```html
    <h2 class="subtitle-2">Notifications</h2>
    <nb-list>
      <nb-list-item>Email</nb-list-item>
    </nb-list>
    ```

-   **A card that holds a list is a titled group**: an `nb-card` with an `nb-card-header` and an `nb-list` loses its
    own background, and its header becomes the section's title. Its rows are padded as a list's, by
    `list-item-padding-inline`, not a card's.

-   **Rows have no disclosure chevron**: Android doesn't show one, so an `nb-icon` with the static attribute
    `nbLookIcon="disclosure"` is hidden. Write it as a static attribute, not a binding, for the look to find it.

-   **The navigation bar** is an `nb-route-tabset` with `appearance="bar"` in a fixed `nb-layout-footer`, 64dp high
    as Material 3 Expressive's: the active tab's icon gets Material's pill, and is the filled one where the icon pack
    has it (`selectedIconStyle: 'filled'`). A tab's badge is Material 3's: a count 16dp high and round, its start
    12dp before the icon's end and 2dp above it; a dot 6dp across in the icon's top end corner. Snackbars then show
    above it. An `nbTabBarAccessory` before it in the footer, e.g. a mini player, is a 64dp strip on the bar's
    surface right above it, as Google's own players draw one; Material 3 has no part for it.

-   **Connected button groups**: an `nb-button-group` that isn't `separate` or `segmented` draws its buttons as
    Material's connected group, 2dp apart with pill ends and small inner corners; the pressed button keeps its shape
    and shows by its colour.

-   **The top app bar** is the layout's header with an `nb-page-header-outlet` in it: the page's `nb-page-header` puts
    the back button in its start and the page's `h1` in its title, in title large (22sp), and a `*nbPageHeaderSubtitle`
    under it in label medium (12sp), as Material 3 Expressive's subtitle. The bar is 64dp below the status bar, its
    colour reaching under it.

-   **Dialogs** are Material's: a card in an `nb-dialog-container` takes 28dp corners (through `--card-border-radius`,
    so what fills its first or last part keeps to them), the dialog surface and a 24sp headline. A sheet's card has
    square bottom corners, its title starts right under the drag handle, and its content clears the gesture bar. The
    look's padding of a dialog's header, body and footer is weak: a dialog component's own styles on its card win. A
    confirm dialog is at least 280dp wide; with an `icon`, the icon, 24dp, stands centred over a centred headline, as
    Material's hero icon does. One the app shows in a sheet has its title and text centred.

-   **Navigation drawer**: an `nb-menu` in an `nb-sidebar` has pill items.

-   **Split buttons** are Material 3 Expressive's: the two buttons 2dp apart, their inner corners small, the trailing
    one round while its menu is open, its chevron turned over. **Spin buttons**, which Material has no component for,
    are − and + round icon buttons at the field's end.

-   **Menus**: a checked item's check is at its start, where Material 3's selectable menu items show it. A context
    menu item's `children` cascade beside the menu, on a card of their own at the item's row, past the menu's end or,
    where there's no room there, its start, as Material's menus open their submenus on a tablet or desktop. On a phone,
    where there's no room beside the menu, they open in place of it, sliding in, headed by a row to go back as
    Material's navigation heads a page: the back arrow, the item's title in title small, a divider under it. A
    navigation drawer's or a page's `nb-menu` opens them under their items, as a drawer expands them; set
    `submenus="drill"` on it to drill in there too.

* * *

## Variables to override

What an app is most likely to change, as theme variables in `map.merge` over the look's theme, or as CSS custom
properties at runtime:

| Variable                                                       | The look's value                         | What it is                                                                  |
| -------------------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------- |
| `color-primary-default`                                        | the brand's colour; its tone 80 in dark  | the accent: filled buttons, the switch, focused fields                      |
| `layout-background-color`, `header-background-color`           | surface container low; surface in dark   | the page and the top app bar                                                |
| `card-background-color`                                        | surface container lowest; high in dark   | rows of lists and cards                                                     |
| `footer-background-color`, `route-tabset-bar-background-color` | surface container                        | the navigation bar                                                          |
| `tab-bar-accessory-background-color`                           | surface container                        | the bar above the navigation bar, `nbTabBarAccessory`, e.g. a mini player   |
| `route-tabset-tab-selected-background-color`                   | secondary container                      | the navigation bar's pill                                                   |
| `button-filled-basic-background-color`                         | secondary container                      | tonal buttons: filled buttons of the `basic` status                         |
| `datepicker-background-color`                                  | surface container high                   | dialogs and the date picker                                                 |
| `background-basic-color-2`                                     | surface container low; container in dark | sheets                                                                      |
| `android-section-title-text-color`                             | `text-primary-color`, the primary        | section titles: a heading before a list, a titled group's header            |
| `android-section-title-padding`                                | 1.5rem 0.5rem 0.5rem                     | their padding; 0.5rem at the top when a title starts its container          |
| `font-family-primary`, `font-family-secondary`                 | Roboto; the brand's display font         | text; display, headings 1--5 and the top app bar's title                    |
| `page-header-title-text-font-size`                             | 1.375rem (title large)                   | the top app bar's title                                                     |
| `control-medium-height`, `control-large-height`                | 2.5rem, 3.5rem                           | 40dp buttons; 56dp fields and large buttons, M3 Expressive's medium button  |
| `card-border-radius`                                           | 1.5rem                                   | cards; dialogs take 1.75rem                                                 |
| `toggle-medium-width`, `toggle-medium-height`                  | 3rem, 1.75rem                            | the switch's track inside its 2dp border: 52 × 32dp                         |
| `toggle-basic-switcher-background-color`                       | outline                                  | the switch's thumb when off, shrunk to 16dp by the structure CSS            |
| `toggle-basic-checked-switcher-background-color`               | on primary                               | the switch's thumb when on; `toggle-primary-*` for a `primary` switch       |
| `input-basic-border-color`, `input-basic-focus-border-color`   | outline; primary                         | a field's outline, and with focus; there's no `input-outline-*`             |
| `select-outline-basic-border-color`                            | outline                                  | a select's outline: the look's selects are `outline`                        |
| `progress-bar-basic-background-color`                          | secondary container                      | the default (`basic`) progress bar's or ring's track, as Material's         |
| `progress-bar-basic-filled-background-color`                   | primary                                  | its value; other statuses keep their colours                                |
| `progress-bar-primary-background-color`                        | secondary container                      | a `primary` progress bar's or ring's track                                  |
| `progress-bar-primary-filled-background-color`                 | primary                                  | its value                                                                   |
| `dialog-sheet-handle-margin`, `dialog-sheet-handle-color`      | 1.375rem, on-surface variant             | the drag handle, 32 × 4dp in a 48dp strip, as Material's                    |
| `header-height`, `header-safe-area-overlap`                    | 4rem, 0px                                | the 64dp bar, all of it below the status bar                                |
| `toastr-min-width`, `toastr-max-width`                         | 20rem, 36rem                             | a snackbar's width on a tablet or desktop, as wide as its text between them |
| `toastr-margin`                                                | 1.5rem                                   | 24dp from the window's edges on a tablet or desktop                         |
| `toastr-small-min-width`, `toastr-small-margin`                | 100vw, 0.5rem                            | on a phone, the screen's width less 8dp at each side                        |
| `toastr-message-position`, `toastr-actions-position`           | below, end                               | the snackbar's title over its message, its action at their end              |
| `progress-bar-ring-line-cap`                                   | round                                    | the progress ring's ends                                                    |
| `form-layout-row-gap`                                          | 1rem                                     | the space between a form's fields                                           |
| `menu-item-shortcut-text-color`                                | on-surface variant                       | a menu item's shortcut                                                      |
| `list-item-padding`, `list-item-padding-inline`                | 0.75rem 1rem, 1rem                       | a row's padding, a titled group's too; the inline one wins over the first's |
| `--nb-android-list-radius` (CSS only)                          | 1.25rem                                  | a segmented group's outer corners                                           |
| `tag-outline-basic-background-color`                           | transparent                              | an outline tag, Material's chip; `-border-color`, outline variant           |
| `tag-outline-basic-selected-background-color`                  | secondary container                      | a selected one, as a selected filter chip                                   |
| `button-group-segmented-thumb-background-color`                | surface container lowest; high in dark   | a segmented group's thumb; `-thumb-shadow` its shadow                       |
| `badge-padding`, `badge-border-radius`                         | 0 0.25rem, 0.5rem                        | a badge's count, Material 3's; `badge-text-*` its type, `-dot-mode-` a dot  |
| `route-tabset-bar-badge-horizontal-offset`, `-vertical-offset` | calc(100% - 1.75rem), 0.125rem           | where a count sits on its icon; the `-dot-mode-` pair for a dot             |

To change them for one part of a page rather than the whole app, set them on an element around it, e.g.
`app-filter-chips nb-tag { --tag-outline-basic-background-color: transparent; }`, and the badge variables on a bar, a
tabset or a badge: see [Restyling a look's parts](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#restyling-a-look-s-parts).

Colours are easier to change as roles, through `$roles`, than one variable at a time. As in Material, one role colours
several parts: the secondary container fills the navigation bar's pill, tonal buttons, a progress track and the
selected item of menus, option lists and the navigation drawer, so `$roles: (secondary-container: …)` changes them
all, and a part's own variable only that part.

* * *

## Defaults

`nbAndroidLook` gives:

-   **Components**: round buttons and button groups, large inputs, and large outlined selects; the selected tab's or
    menu item's icon filled (`selectedIconStyle: 'filled'`), as Material's navigation draws the selected destination.
-   **Spin buttons**: `inline`, − and + side by side.
-   **Progress bars**: thin lines (`progressBar.shape: 'line'`), as Material's linear progress indicator: 4dp at
    `medium`, the thick 8dp one at `large` and 3dp at `small`, with the value or text after the line.
-   **Confirm dialog**: Material's basic dialog, on a phone too (`sheet: false`), as Material's confirmations are
    dialogs: text buttons at the end, Cancel first and the action last, with the focus on the action, or on Cancel
    when it's `destructive`, which keeps Material's primary colour. `ask()` with three responses puts Cancel first and
    the action last in a row (Cancel, Don't save, Save), and the action on top when they stack, as Material's dialogs
    do. A confirmation the app wants in a sheet passes `{ sheet: true }`.
-   **Dialogs**: on a phone, bottom sheets with a handle that close on a tap outside them. A dialog's `anchor` is where
    it grows from and gives the focus back to; it shows in the middle all the same (`anchored: false`), as Material's
    dialogs do.
-   **Toasts**: Material's snackbars, for 4 seconds, without an icon, closed by their action or timeout rather than a
    tap, centred at the bottom on a phone, a tablet and a desktop, as Material's are.

* * *

## Icons

The look names Lyra's own icons for each role, e.g. `arrow-back-outline` for `back` and `more-vertical-outline` for
`more`, Android's vertical dots. For Android's own icons, load [Material Symbols](https://fonts.google.com/icons)
(Apache-2.0), register it as a ligature font pack and use `nbAndroidMaterialSymbols()`, which names its icon for each
role:

```ts
import { NbIconLibraries } from '@liquid-js/lyr-core';
import { nbAndroidLook, nbAndroidMaterialSymbols } from '@liquid-js/lyr-native/android';

providers: [
  provideEnvironmentInitializer(() =>
    inject(NbIconLibraries).registerFontPack('material-symbols', {
      packClass: 'material-symbols-outlined',
      ligature: true,
    }),
  ),
  provideNbPlatformLooks({ ...nbAndroidLook, icons: nbAndroidMaterialSymbols() }),
];
```

Material Symbols fills an icon with its font's `FILL` axis, not by another name, so `selectedIconStyle` can't fill its
icons; fill the selected ones in CSS instead, e.g.
`nb-route-tabset .route-tab.selected nb-icon { font-variation-settings: 'FILL' 1; }`.

* * *

## Motion

-   **Page transition**: the new page slides in 96px from the end and fades in, over 450ms on Material's emphasized
    curve; going back reverses it.
-   **Menus, popovers and selects** grow from their anchor (from 80%) over 150ms, and leave over 100ms.
-   **Dialogs** grow from 90% and fade in; **sheets** rise over 300ms and leave over 200ms.
-   **Snackbars** rise a little from the bottom as they fade in, over 150ms, and fade out over 100ms.
-   **States**, e.g. hover, press and the switch's thumb, change over 150ms.

All of it follows the system's reduced motion setting.

* * *

## Fonts off Android

The look's text font is Roboto, Android's system font. Other systems don't have it and fall back to their own, e.g. in
a preview on a desktop; an app that shows the look off Android can bundle Roboto (Apache-2.0) or set `text-font`.

* * *

## Known gaps

-   **No ripple**, and no press morph of a button's shape: a press only changes colour.
-   **No floating action button**: Lyra has none, so a page's main action is a button in its header or content.
-   **Progress bars and rings have no gap** between their value and their track, and a bar no stop indicator at its
    end, as Material 3's have.
-   **Menu shortcuts show without a keyboard too**: Android shows them only with a hardware keyboard, which a page
    can't tell; an app that runs only on phones can leave `shortcut` out.
-   **The top app bar doesn't change colour as the page scrolls**.
-   **No filled fields or floating labels**: fields are outlined, with their label above.
-   **Springs**: Material's spring motion is approximated with cubic curves.

This page on the web: https://liquid-js.github.io/lyra/docs/guides/android-look/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
