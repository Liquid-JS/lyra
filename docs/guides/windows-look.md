# Windows Look

The Windows look makes a Lyra app read as a current Windows 11 app, one built with WinUI, while it keeps the product's
colour and display face. Its themes come from `@liquid-js/lyr-native/styles/windows`, its defaults and icons from
`nbWindowsLook` in `@liquid-js/lyr-native/windows`. See [Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md) for setting it up.

It draws Lyra's components in Windows's style; it doesn't replace WinUI. The components keep Lyra's behaviour, some Windows patterns have no Lyra component, and an app needs design work of its own to feel right on Windows: see [What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#what-a-look-isn-t).

```scss
@use '@liquid-js/lyr-native/styles/windows';

$brand: (primary: #0f8b8d, brand-surfaces: (header));

$nb-themes: nb-register-theme(windows.nb-windows-theme($brand), windows, default);
$nb-themes: nb-register-theme(windows.nb-windows-theme($brand, dark), windows-dark, dark);

@include nb-install;
@include windows.nb-windows-look;
```

```ts
import { nbWindowsLook } from '@liquid-js/lyr-native/windows';

providers: [provideNbPlatformLooks(nbWindowsLook)];
```

* * *

## What the look does

The themes, `nb-windows-theme($brand, $scheme, $accent)`, light and dark:

-   **Neutrals**: Mica's base for the window (`#f3f3f3` light, `#202020` dark), cards a layer lighter with a hairline
    border and no shadow, WinUI's control fills, strokes and text shades, and acrylic menus and flyouts.
-   **The brand's colour** where Windows puts the accent: filled buttons, checked checkboxes, radios and switches, the
    selection pill of the navigation pane, tabs and lists, the focus line of text fields, links and progress. In the
    dark scheme the accent is lighter, with dark text on it, as Windows draws it. See [The accent](#the-accent).
-   **Type**: Segoe UI Variable, WinUI's type ramp (Body 14/20, Caption 12/16, Subtitle 20/28, Title 28/36, Display
    40/52, semibold headings). The ramp's titles, which Windows sets in Segoe UI Variable Display, take the display
    face, Segoe UI Variable Display or the brand's `display-font`: Title Large (`display`), Title (`heading-1`, and so
    the page title) and Subtitle (`heading-2`). Smaller headings, Body Large and Body Strong sizes, are in the text
    face; the brand's `display-font-on` picks other roles. Dialog titles stay in the text face, 20px semibold, as
    ContentDialog's do, whatever the app's headings. On other systems the text falls back to the system font.
-   **Sizes**: 32px controls at `small`, the look's default size, WinUI's standard controls; the other sizes are Lyra's,
    24px at `tiny` and 40, 48 and 56px above, so a `medium` control is as tall as Lyra's medium one; 4px corners on
    controls and cards, as on everything in the page, and 8px on menus, flyouts, dialogs and toasts, which float over
    it; 20px checkboxes and radios, 40×20 switches; tags with sides in step with their height, 10px at `small`; a 48px
    header with the page title in Title, 28px; ProgressRing's round ends on the progress ring.
-   **Forms**: an `nb-form-layout` puts each control's header above it, 8px away, and 12px between one control and
    the next header, as Windows spaces a header from its control and content areas from each other. A checkbox or
    radio beside a label that wraps sits by its first line, as WinUI's do; a switch stays in the middle of its label.
-   **Empty states**: WinUI has no control for them; an `nb-empty-state`'s title is in Subtitle, 20px semibold, and the
    rest is Lyra's.
-   **Menus**: a menu item's `shortcut` is MenuFlyout's keyboard accelerator text: Caption, in the secondary text
    colour, 24px after the label, at the item's end. A checked item shows a check at its start, as
    ToggleMenuFlyoutItem does, and a checked radio (`ariaRole: 'radio'`) a dot, as RadioMenuFlyoutItem does.
    Submenus open under their items; on a phone, a window narrower than the `md` breakpoint, a context menu's open in
    place of the menu, with a row at the top to go back.
-   **Status colours**: Windows' success, caution and critical colours for `success`, `warning` and `danger`; `info`
    is the accent, as in an InfoBar, wherever the accent comes from.
-   **Focus**: a 2px ring in the text colour, black in light and white in dark; text fields show focus with their 2px
    accent bottom line instead.
-   **Scrims**: the smoke behind dialogs, black at 30%.

Its structure CSS, `nb-windows-look`, draws what no theme variable says, only under the look's themes:

-   the page on a content layer, as a NavigationView puts it: the outermost layout's content, under its header and
    beside its sidebar, a shade lighter than Mica with a hairline along its top and, beside an open sidebar, along that
    side, the corner between them rounded 8px; under a header alone, as in a top navigation view, edged along its top
    only and square; a layout with neither has none, the page on Mica;
-   lists on the page as settings cards, each row a card of its own 4px from the next, as in Windows Settings;
-   lists right in a card as a list view's: rows inset 4px from the card's edges with 4px corners, so the fill under
    the pointer is rounded inside the card, divided by lines inset to their content;
-   alerts in the outline appearance as InfoBars: a leading `strong` or heading in the message semibold before it on
    the same line, the severity's background and the card's hairline, 48px high on one line;
-   the 3×16px accent pill of the selected item in the navigation pane, menus, option lists and lists, and a 16px pill
    under the selected tab;
-   the darker bottom edge of buttons, combo boxes and text fields;
-   acrylic menus, option lists, popovers and date pickers, blurred over what's behind them;
-   switches with a 12px knob that grows under the pointer;
-   toasts as app notifications: a status's 16px InfoBar icon at the start of the title's line, and the actions as
    standard buttons sharing a row under the text;
-   content dialogs: 8px corners, a title 20px semibold in the text face, 24px inside, and the buttons on a band under a
    hairline.
-   spin buttons as NumberBox's inline ones: an up and a down chevron at the box's end, 32px wide, 4px in from its
    edges and apart, with subtle fills under the pointer and pressed;
-   split buttons as SplitButton: the chevron small, past a divider, still while the flyout is open;
-   accordions as Expanders: each item a card of its own, 4px from the next, its header 48px in Body text, the
    chevron in a 32px box at its end with subtle fills under the pointer and pressed, and the content 16px inside, on
    the card's secondary fill under the header's line;
-   breadcrumbs as a BreadcrumbBar: no underline under the pointer, only lighter text.

`nbWindowsLook` gives the components their defaults:

-   **Size**: `small`, WinUI's standard controls, for every control the app doesn't size; an app's own `size` in
    `provideNbComponentDefaults` wins, e.g. `medium` for Lyra's 40px controls.
-   **Components**: rectangular shapes, with the theme's small corners; cards drawn as outlines; round avatars; line
    icons (`iconStyle: 'outline'`), the selected tab's or menu item's filled (`selectedIconStyle: 'filled'`), as
    Fluent 2 shows a selected state; alerts in the outline appearance, the look's InfoBar, each with its severity's
    16px icon at the start (`alert.statusIcons`): a filled disc, the accent's for a plain or informational one, as
    the InfoBar's are.
-   **Confirm dialogs**: as a ContentDialog, the confirm button first and filled with the accent, Cancel beside it,
    both sharing the footer's width, the focus on the confirm button, or on Cancel when it's `destructive`, so Enter
    doesn't delete by mistake. `ask()` orders three responses as ContentDialog's primary, secondary and close
    buttons: Save, Don't save, Cancel.
-   **Dialogs**: modal: a click beside one doesn't close it; Escape does. Given the button that asked as its
    `anchor`, a confirmation shows by it as a Flyout laid out as a TeachingTip: 320px wide, 16px inside, the question
    in Body Strong over its message, the button under them with no band, no arrow. A click beside it cancels, and its
    Cancel button is out of sight, kept for screen readers and shown while it has the keyboard's focus.
-   **Spin buttons**: `inline`, NumberBox's inline placement, which the structure CSS draws as its up and down
    chevrons.
-   **Breadcrumbs**: BreadcrumbBar's chevron between them (`breadcrumbs.separatorIcon`), 12px, pointing the other way
    in right-to-left text; the theme sets them in Body text, every item in the primary text colour.
-   **Progress bars**: thin lines (`progressBar.shape: 'line'`), as a ProgressBar: 3px at `small`, WinUI's, the size
    they take as the controls do, 2px at `tiny` and 4px at `medium`, with the value or text after the line.
-   **Toasts**: app notifications, at the bottom end, where Windows shows them, for 5 seconds, with a close button and
    an InfoBar's status icons (each a filled disc, as the InfoBar's are); a toast without a status has no icon. See
    [Toasts](#toasts).

* * *

## The brand

The look takes the `primary`, `display-font` and `text-font` of `$brand` as every look does; without a `primary` the
accent is Lyra's blue. Keep `text-font` out unless the product's text face matters more than feeling at home:
Windows apps set their text in Segoe UI.

`brand-surfaces` can name:

| Surface    | What it does                                                                                                                      |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `header`   | The header in the accent, with text on it in black or white, as Windows' title bars with the accent colour shown                  |
| `backdrop` | The window's backdrop under the header, the sidebar and the page, tinted 6% with the brand, as Mica takes on the wallpaper's tint |

Without them the window is Windows' own grey, and the brand shows in the accent only, which is what most Windows apps
do.

* * *

## The accent

The accent is set once, in the theme's `color-primary-default`; every part that shows it names that variable, and
its hover and pressed states mix it with the window's colour, 90% and 80%, as WinUI's secondary and tertiary accent
fills do. In the dark scheme the look derives a lighter shade of the brand's colour, as WinUI's Light2.

To use an accent of your own for a scheme, e.g. one a designer picked for dark, pass it as `$accent`; the look takes
it as it is and works out the accent text and the text on it from it:

```scss
$nb-themes: nb-register-theme(windows.nb-windows-theme($brand, dark, $accent: #4cc2ff), windows-dark, dark);
```

To change it at run time, set the variables in the theme's class; set the accent text with it, as the look works that
out in Sass:

```css
.nb-theme-windows-dark {
    --color-primary-default: #4cc2ff;
    --text-primary-color: #99ebff;
    --text-control-primary-color: #000000;
}
```

* * *

## Markup

The look uses Lyra's components as they are; a few patterns read best:

-   **Settings pages**: put the rows in an `nb-list` directly on the page, not in a card, and each row becomes a
    settings card. Group them under a heading, a Subtitle in Windows. A heading marked `nbSectionHeader` is a
    group's header, BodyStrong, 8px above the group, before anything else too, e.g. a grid of cards.

-   **Lists in a card**: an `nb-list` right in an `nb-card` is a list view: inset rows divided by lines, with the
    rounded fill under the pointer on rows with an `nbListItemLink`.

-   **Navigation**: an `nb-sidebar` with an `nb-menu` is the navigation pane; the page title goes in the header
    through `nb-page-header-outlet`, in Title. A `*nbPageHeaderSubtitle` goes under it in Caption, the title's line as
    tall as its text, so both fit the 48px bar.

-   **InfoBars**: an `nb-alert` with its title in `nb-alert-title`, on a line above the message, and its button in
    `nb-alert-actions`; `closable` adds the close button at the end. A title in a leading `strong` (or a heading)
    stays on the message's line instead. `status` picks the severity, and with it the icon: `info` (or none),
    `success`, `warning` or `danger`.

    ```html
    <nb-alert status="warning" closable>
        <nb-alert-title>Sync paused</nb-alert-title>
        Changes are saved on this device until you're back online.
        <nb-alert-actions><button nbButton>Retry</button></nb-alert-actions>
    </nb-alert>
    ```

-   **Dialog buttons**: in a dialog of the app's own, put the primary button first in the footer, as Windows does,
    e.g. Save before Cancel. The confirm dialog does this itself.

-   **Deleting**: mark a confirm dialog that deletes `destructive: true` rather than giving it a `status`: Windows asks
    with the accent button, not a red one, which the look's `destructiveStatus` gives it. The `status` a call gives
    wins over the look's.

-   **Segmented choices**: a button group of toggles, as Windows' toggle buttons; tabs for views of one page, as its
    selector bar.

-   **BreadcrumbBar**: an `nb-breadcrumbs`, its last item the current page as text.

-   **Expanders**: an `nb-accordion`, each `nb-accordion-item` an Expander; for a SettingsExpander, put the setting's
    controls or rows in the item's body.

* * *

## Toasts

A toast is drawn as Windows' app notification, the floating, timed message at the screen's corner, rather than an
InfoBar, which sits in the page (see `nb-alert` above): 364px wide, 12px from the screen's edges, on the flyout
surface with its hairline, 8px corners and shadow, whatever its status. The title is above the message, in Body
Strong, and the actions share a row under them as standard buttons, as a notification's buttons do. A toast with a
status shows the severity's icon, 16px in its colour, at the start of the title's line, as an InfoBar's; a plain one
has none, so both lay out the same way. Toasts slide in from the side, over 250ms.

```ts
toastr.show('Website refresh was moved to the archive.', 'Archived', {
    actions: [{ text: 'Undo', action: () => restore() }]
});
```

* * *

## Icons

`nbWindowsLook` gives each role Lyra's icon closest to Segoe Fluent Icons, e.g. a bin for `delete`, an arrow for
`back` and a gear for `settings`. `share` is a box with an arrow, as Windows' share glyph is; `sort` keeps Lyra's own.

For Windows' own icons, use Fluent UI System Icons (MIT, [`@fluentui/svg-icons`](https://www.npmjs.com/package/@fluentui/svg-icons)),
the open set behind Segoe Fluent Icons. `nbWindowsFluentIcons(pack)` names its 20px regular icon for each role in
`pack`; register those icons in the pack:

```ts
import { provideNbSvgIcons } from '@liquid-js/lyr-core';
import { nbWindowsFluentIcons, nbWindowsLook } from '@liquid-js/lyr-native/windows';

import add from '@fluentui/svg-icons/icons/add_20_regular.svg' with { loader: 'text' };
import back from '@fluentui/svg-icons/icons/arrow_left_20_regular.svg' with { loader: 'text' };
// … one import for each role the app uses

providers: [
    provideNbSvgIcons('fluent', { add_20_regular: add, arrow_left_20_regular: back }),
    provideNbPlatformLooks({ ...nbWindowsLook, icons: nbWindowsFluentIcons('fluent') })
];
```

Give the pack `nbFluentStyledName` as its `styledName`, so the look's line icons and selected filled icons find the
Fluent icons' `_regular` and `_filled` files, registering both for the icons that can be selected:

```ts
import { nbFluentStyledName } from '@liquid-js/lyr-native/windows';
import home from '@fluentui/svg-icons/icons/home_20_regular.svg' with { loader: 'text' };
import homeFilled from '@fluentui/svg-icons/icons/home_20_filled.svg' with { loader: 'text' };

provideNbSvgIcons('fluent', { home_20_regular: home, home_20_filled: homeFilled }, { styledName: nbFluentStyledName });
```

`nbWindowsFluentIcons` names these icons, by their file names in `@fluentui/svg-icons/icons/` without `.svg`:

| Role       | Icon                         | Role         | Icon                       |
| ---------- | ---------------------------- | ------------ | -------------------------- |
| `back`     | `arrow_left_20_regular`      | `disclosure` | `chevron_right_20_regular` |
| `forward`  | `arrow_right_20_regular`     | `check`      | `checkmark_20_regular`     |
| `close`    | `dismiss_20_regular`         | `expand`     | `chevron_down_20_regular`  |
| `more`     | `more_horizontal_20_regular` | `collapse`   | `chevron_up_20_regular`    |
| `menu`     | `navigation_20_regular`      | `info`       | `info_20_regular`          |
| `add`      | `add_20_regular`             | `warning`    | `warning_20_regular`       |
| `edit`     | `edit_20_regular`            | `error`      | `error_circle_20_regular`  |
| `delete`   | `delete_20_regular`          | `calendar`   | `calendar_ltr_20_regular`  |
| `share`    | `share_20_regular`           | `person`     | `person_20_regular`        |
| `search`   | `search_20_regular`          | `filter`     | `filter_20_regular`        |
| `settings` | `settings_20_regular`        | `sort`       | `arrow_sort_20_regular`    |

An icon named with `_filled` is drawn regular all the same, as the look's `iconStyle` is `outline` and
`nbFluentStyledName` names the regular file for it. For a filled icon, name the regular one and set
`iconStyle="filled"`: `<nb-icon icon="star_20_regular" pack="fluent" iconStyle="filled" />`.

The InfoBar's and toasts' status icons are Lyra's own filled discs, from the `essentials` pack, so they show whatever
the default pack is. For Fluent's discs, give the alerts and toasts Fluent's icons, each a regular name drawn filled:

```ts
const info: NbIconConfig = { icon: 'info_20_regular', pack: 'fluent', iconStyle: 'filled' };
const statusIcons = {
    info,
    primary: info,
    success: { icon: 'checkmark_circle_20_regular', pack: 'fluent', iconStyle: 'filled' },
    warning: { icon: 'error_circle_20_regular', pack: 'fluent', iconStyle: 'filled' },
    danger: { icon: 'dismiss_circle_20_regular', pack: 'fluent', iconStyle: 'filled' }
} satisfies Record<string, NbIconConfig>;

providers: [
    // A plain InfoBar is informational; a plain toast has no icon.
    provideNbComponentDefaults({ alert: { statusIcons: { ...statusIcons, basic: info, control: info } } }),
    provideNbToastr({ statusIcons: { ...statusIcons, basic: '', control: '' } })
];
```

Lyra fits registered SVG icons to the icon's box and draws those without a fill of their own in the text colour, so
the Fluent icons take the size and colour of Lyra's own with no CSS of the app's. Under `ng serve`, leave the package
out of the dev server's prebundling, as [Register Icon Packs](https://liquid-js.github.io/lyra/icons/register-icon-packs.md) shows: otherwise the dev
server gives each icon as a URL, not its SVG.

* * *

## Variables to override

The theme variables an app is most likely to set over the look's, in its own theme or a theme class:

| Variable                                  | The look's value                                           | What it changes                                  |
| ----------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------ |
| `color-primary-default`                   | the brand's colour; lighter in dark                        | The accent, and with it every part that shows it |
| `text-primary-color`                      | a darker shade of the accent; lighter in dark              | Links and accent text on the window              |
| `text-control-primary-color`              | black or white, whichever reads on the accent              | Text and glyphs on the accent                    |
| `layout-background-color`                 | Mica's base, `#f3f3f3` / `#202020`                         | The window: its header, pane and a bare page     |
| `windows-content-layer-background-color`  | LayerFillColorDefault over Mica, `#f9f9f9` / `#282828`     | The page under the header and beside the pane    |
| `windows-content-layer-border-color`      | CardStrokeColorDefault                                     | The edge of the page's layer                     |
| `windows-content-layer-border-radius`     | `0.5rem`                                                   | The layer's corner beside an open sidebar        |
| `card-border-radius`                      | `0.25rem`                                                  | Cards' corners; dialogs keep 8px                 |
| `border-radius`                           | `0.25rem`                                                  | Controls' corners and list rows'                 |
| `font-family-primary`                     | Segoe UI Variable Text                                     | Text, and dialog titles                          |
| `font-family-secondary`                   | the brand's `display-font`, else Segoe UI Variable Display | Titles: display, heading 1--2, the page title    |
| `page-header-title-text-font-size`        | Title, `1.75rem`                                           | The page title in the header                     |
| `header-height`                           | `3rem`                                                     | The header                                       |
| `alert-outline-<status>-background-color` | WinUI's InfoBar backgrounds                                | An InfoBar's background for each severity        |
| `alert-outline-<status>-icon-color`       | the severity's colour; the accent for `basic` and `info`   | An InfoBar's icon for each severity              |
| `toastr-width`, `toastr-margin`           | `22.75rem`, `0.75rem`                                      | A toast's width and its distance from the edges  |
| `toastr-message-position`                 | `below`                                                    | A toast's title over its message                 |
| `form-layout-row-gap`, `label-margin`     | `0.75rem`, `0 0 0.5rem`                                    | A form's spacing between controls, and headers'  |
| `menu-item-shortcut-text-color`           | the secondary text colour                                  | A menu item's keyboard accelerator               |
| `progress-bar-ring-line-cap`              | `round`                                                    | The progress ring's ends                         |
| `list-item-divider-color`                 | WinUI's divider stroke                                     | The lines between rows in a card                 |

### Status colours

The look's `success`, `warning` and `danger` are Windows' own: `#0f7b0f`, `#9d5d00` and `#c42b1c` in light, `#6ccb5f`,
`#fce100` and `#ff99a4` in dark; `info` is the accent. Status text, `text-<status>-color`, is in its status's colour,
as WinUI colours it with the same status fill. For the brand's own, merge their palettes over the look's theme with
Lyra's `nb-status-palettes`, and the text follows them; `text-control-<status>-color`, black or white on the colour,
may need setting too:

```scss
$statuses: nb-status-palettes((success: #2e7d32, warning: #b26a00, danger: #c62828));

$nb-themes: nb-register-theme(map.merge(windows.nb-windows-theme($brand), $statuses), windows, default);
```

An InfoBar's background stays Windows' tint for its severity, `alert-outline-<status>-background-color`.

* * *

## Motion

The look moves as WinUI does: 83ms for states, 167ms for flyouts and menus, which ease in fast and leave faster, and
250ms for dialogs, which scale down into place from 105%. Pages zoom in from 94% over 250ms (`page-transition:
zoom`), as a Windows app's pages do; switches between sections cross-fade over 83ms.

* * *

## Known gaps

-   Windows' focus ring is two rings, black and white; the look draws one.
-   A long breadcrumb trail wraps onto more lines; BreadcrumbBar folds its first items into a menu behind an ellipsis.
-   A ProgressBar's track is a 1px line under its 3px value; a progress line's track is as thick as its value.
-   Acrylic needs `backdrop-filter`; where a browser lacks it, menus and flyouts are solid.
-   Dialogs of the app's own keep the button order of their markup; only the confirm dialog orders its buttons.
-   A confirm dialog called with `status: 'danger'` stays red.
-   A destructive response that isn't the action, e.g. Don't save in `ask()`, takes the accent's outline, where
    ContentDialog's secondary button is plain; give it `status: 'basic'` for that.
-   The look draws no title bar or window controls; see [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md).

This page on the web: https://liquid-js.github.io/lyra/docs/guides/windows-look/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
