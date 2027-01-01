# GNOME Look

The GNOME look makes a Lyra app read as a current GNOME app, one built with libadwaita: flat header bars, a grey
sidebar beside a lighter page, lists drawn as boxed lists of rows, toggle groups, switches, centred alerts and dark
toasts at the bottom of the window. The brand's colour is GNOME's accent, so the product keeps its colour where GNOME
shows its own. See [Platform looks](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md) for setting it up.

It draws Lyra's components in GNOME's style; it doesn't replace GTK with libadwaita. The components keep Lyra's behaviour, some GNOME patterns have no Lyra component, and an app needs design work of its own to feel right on GNOME: see [What a look isn't](https://liquid-js.github.io/lyra/docs/guides/platform-looks.md#what-a-look-isn-t).

```scss
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/globals' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';
@use '@liquid-js/lyr-native/styles/gnome';

$brand: (primary: #0f8b8d, display-font: ('Fraunces', serif));

$nb-themes: nb-register-theme(gnome.nb-gnome-theme($brand), gnome, default);
$nb-themes: nb-register-theme(gnome.nb-gnome-theme($brand, dark), gnome-dark, dark);

@include nb-install {
  @include nb-theme-global;
}

@include gnome.nb-gnome-look;
```

```ts
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome';
import { nbPlatformThemes, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks';

providers: [
  provideNbTheme({ name: 'gnome', themes: nbPlatformThemes('gnome') }),
  provideNbPlatformLooks(nbGnomeLook),
];
```

* * *

## What it does

-   **The themes**, `nb-gnome-theme($brand, $scheme)`, light and dark, give libadwaita's window, view, sidebar, card,
    popover and dialog colours, its greys as shades of its ink, its status colours, its type scale in Adwaita Sans (then
    Cantarell, then Inter, which Adwaita Sans is based on), 34px controls at `small` (Lyra's sizes, each 2px taller, as
    libadwaita's: 26px at `tiny`, 42, 50 and 58px above) with 9px corners, 12px cards, 15px popovers, 18px dialogs, its
    46px header bar, tags with sides in step with their height (10px at `small`) and grey tags' text in the label
    colour, borderless grey fields and buttons (a field of a status, e.g. with an error, tinted with it and its text in
    it, as an error entry), its switch, checks and radios (a radio of a status ringed in it and filled with it when on),
    progress rings with round ends as its spinner's, and a focus ring in the accent.
-   **The structure CSS**, `nb-gnome-look()`, draws what no theme variable covers, only under the look's themes: boxed
    lists and preferences groups, combo rows, switch rows, toggle groups, flat tabs, header bars, the split header
    over a sidebar, view switchers in the header bar, the alert, the toast and the phone's view switcher bar, as
    [the markup](#the-markup) below says. `nb-gnome-look($split-header: false)` keeps one header bar across the
    window, over the sidebar, for an app with a utility pane under its header bar rather than a navigation sidebar.
-   **`nbGnomeLook`** gives the components and services GNOME's habits:
    -   controls are `small`, libadwaita's 34px, unless the app sets their size, e.g. `medium` in
        `provideNbComponentDefaults` for 42px controls, as tall as Lyra's medium ones and 2px taller;
    -   tags are outlined, which the look draws as tinted pills;
    -   progress bars are thin lines (`progressBar.shape: 'line'`), 8px at `small`, libadwaita's, the size they take
        as the controls do, with the value or text after the line;
    -   spin buttons are `inline`, which the structure CSS draws as GtkSpinButton's: flat − and + buttons as tall as
        the entry at its end, each past a separator; a split button is AdwSplitButton: its arrow past a short
        separator, still while the menu is open;
    -   the confirm dialog is an alert: Cancel first, both buttons filled and equal in width, the action focused
        unless it's `destructive` (red text on a red tint), when Cancel is; on a phone the buttons stack, the action
        on top. `ask()` lays out three responses as AdwAlertDialog: Cancel, Discard, Save in a row, Save on top when
        they stack;
    -   dialogs don't close on a click outside them; on a phone they come up from the bottom as a sheet with a handle;
        a dialog's `anchor` is only where it grows from and gives the focus back to (`anchored: false`);
    -   toasts show one at a time at the bottom centre of the window, for 5 seconds, with no icon and with a close
        button, as AdwToast does, and don't close on a click;
    -   the icons for its roles, [below](#icons).

* * *

## The brand

The brand's `primary` is the accent: suggested buttons, links, switches, checks, radios, sliders, progress, the
selected day and the focus ring. Its `display-font` sets the largest titles, the `display` and `heading-1` roles
(GNOME's title-1); the other headings, the header bar's title and dialog titles keep the text font, as GNOME's do. A
brand's `display-font-on` names other roles. A `text-font` replaces Adwaita Sans everywhere.

The look supports four `brand-surfaces`:

| Surface     | What it does                                                                               |
| ----------- | ------------------------------------------------------------------------------------------ |
| `header`    | The header bar takes a tint of the brand                                                   |
| `sidebar`   | The sidebar takes a tint of the brand                                                      |
| `selection` | The sidebar's selected row is the accent's tint with the accent's text, not grey           |
| `tab-bar`   | The selected section in a phone's view switcher bar shows its icon and title in the accent |

```scss
$brand: (primary: #0f8b8d, brand-surfaces: (header, selection));
```

GNOME keeps its chrome grey, so a tinted header or sidebar reads as the product's rather than GNOME's; `selection`
and `tab-bar` stay closest to GNOME.

* * *

## The markup

The look styles the markup an app writes with Lyra anyway; these patterns give GNOME's widgets:

| Write                                                                     | GNOME draws                                                                     |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| An `nb-list` in an `nb-layout-column` or a dialog's body, outside a card  | A boxed list: rows on a card with 12px corners                                  |
| An `nb-card` of an `nb-card-header` and an `nb-list`                      | A preferences group: the header as the group's title over a boxed list          |
| A heading marked `nbSectionHeader`, before a group of any kind            | A preferences group's title: `.heading`, bold at the body's size, 6px above     |
| An `nb-select` (outline or filled) in an `nb-list-item`                   | A combo row: the value at the row's end by its chevron, no field                |
| An `nb-toggle` in an `nb-list-item`, full-width or its label at the start | A switch row: the label at the start, the switch at the row's end               |
| An `nb-button-group` of `nbButtonToggle` buttons, not `segmented`         | A toggle group: a grey track, the pressed toggle white and raised               |
| An `nb-tabset`                                                            | A view switcher: flat tabs, the selected one on a grey pill                     |
| An `nb-route-tabset appearance="bar"` in a phone's `nb-layout-footer`     | A view switcher bar: the sections along the bottom                              |
| A page's `nb-page-header`, shown in an `nb-page-header-outlet`            | A header bar: the title bold and centred on the bar, whatever is at either end  |
| A fixed `nb-layout-header`, or a `subheader` one                          | A line under the header bar once the page scrolls; a subheader stays at the top |
| A fixed `nb-layout-header` beside an expanded start `nb-sidebar`          | A split header: the part over the sidebar in the sidebar's colour               |
| An `nb-route-tabset` in an `nb-layout-header`, not `appearance="bar"`     | A header view switcher: icon and bold title, the selected one on a grey pill    |
| An `nb-context-menu`                                                      | A popover menu: plain items, its icons hidden, at least 120px wide              |
| A menu item's `shortcut`                                                  | Its accelerator: at the item's end, dimmed, 12px after its title                |
| A context menu item's `children`                                          | A submenu that slides in in place of the menu, a row at its top to go back      |
| A submenu's row to go back                                                | Its header: the back arrow at its start, its title centred and bold             |
| An `nb-form-layout` of labels and controls                                | A form: labels above the controls, at most 600px wide and centred, as AdwClamp  |
| An `nb-empty-state`                                                       | A status page: a 128px dimmed icon, a large bold title, 36px apart              |

```html
<nb-card>
  <nb-card-header>Notifications</nb-card-header>
  <nb-list>
    <nb-list-item>
      <nb-toggle fullWidth labelPosition="start" [checked]="reminders()" (checkedChange)="reminders.set($event)">
        Task reminders
      </nb-toggle>
    </nb-list-item>
    <nb-list-item>
      <nb-list-item-title id="start-page">Start page</nb-list-item-title>
      <nb-select aria-labelledby="start-page" [selected]="startPage()" (selectedChange)="startPage.set($event ?? startPage())">
        <nb-option value="projects">Projects</nb-option>
        <nb-option value="tasks">Tasks</nb-option>
      </nb-select>
    </nb-list-item>
  </nb-list>
</nb-card>
```

A page's header bar comes from its `nb-page-header`, shown in the layout header's outlet: the back button at the start,
the title centred on the bar, actions at the end. A `*nbPageHeaderSubtitle` is a dim caption under the title, as
AdwWindowTitle's subtitle.

```html
<!-- The shell -->
<nb-layout-header fixed>
  <nb-page-header-outlet />
</nb-layout-header>

<!-- A page -->
<nb-page-header>
  <a nbButton ghost *nbPageHeaderStart routerLink=".." aria-label="Back"><nb-icon nbLookIcon="back" /></a>
  <h1 *nbPageHeaderTitle>Website refresh</h1>
</nb-page-header>
```

A status page in a small space, such as a sidebar or a popover, is libadwaita's compact one: a 96px icon, a title-2
title and 24px apart. Like libadwaita's `.compact`, it's the app's to choose, by the empty state's variables, e.g. on a
class of its own:

```css
nb-empty-state.compact {
  --empty-state-padding: 1.5rem 0.75rem;
  --empty-state-icon-size: 6rem;
  --empty-state-icon-gap: 1.5rem;
  --empty-state-title-font-size: 1.25rem;
  --empty-state-title-line-height: 1.5625rem;
  --empty-state-actions-margin: 1.5rem;
}
```

A `center` layout's content is 600px wide at most, as a GNOME preferences page is. GNOME's own settings are boxed lists
of rows, with the label at the start and the switch or value at the end (above); use an `nb-form-layout` for a form of
fields, such as a new item's. On a phone, show the sections in
the footer's view switcher bar and leave the sidebar out; dialogs become sheets on their own.

* * *

## Theme variables

The themes set Lyra's variables to libadwaita's values. These are the ones an app most often changes, merged over the
theme it registers, e.g.
`nb-register-theme(map.merge(gnome.nb-gnome-theme($brand), (card-border-radius: 1rem)), gnome, default)`. The accent
comes from the brand's `primary`.

| Variable                             | Light         | Dark          | What it is                                      |
| ------------------------------------ | ------------- | ------------- | ----------------------------------------------- |
| `layout-background-color`            | `#fafafb`     | `#222226`     | The window and the page                         |
| `sidebar-background-color`           | `#ebebed`     | `#2e2e32`     | The sidebar                                     |
| `header-background-color`            | `#fafafb`     | `#222226`     | The header bar                                  |
| `card-background-color`              | `#ffffff`     | `#343438`     | Cards and boxed lists                           |
| `window-background-color`            | `#fafafb`     | `#36363a`     | Dialogs and alerts                              |
| `toastr-basic-background-color`      | `#3d3d42`     | `#4a4a4f`     | Toasts                                          |
| `toastr-message-position`            | `inline`      | `inline`      | A toast's title and message on one line         |
| `form-layout-max-width`              | `37.5rem`     | `37.5rem`     | A form layout's width, centred                  |
| `menu-item-shortcut-text-color`      | ink at 44%    | white at 55%  | A menu item's shortcut                          |
| `border-radius`                      | `0.5625rem`   | `0.5625rem`   | Buttons, fields, rows in menus and sidebars     |
| `card-border-radius`                 | `0.75rem`     | `0.75rem`     | Cards and boxed lists                           |
| `popover-border-radius`              | `0.9375rem`   | `0.9375rem`   | Popovers; menus and option lists have their own |
| `control-small-height`               | `2.125rem`    | `2.125rem`    | Buttons, fields and selects at `small`          |
| `header-height`                      | `2.875rem`    | `2.875rem`    | The header bar                                  |
| `sidebar-width`                      | `17rem`       | `17rem`       | The sidebar                                     |
| `layout-content-width`               | `37.5rem`     | `37.5rem`     | A `center` layout's content                     |
| `text-paragraph-font-size`           | `0.9167rem`   | `0.9167rem`   | Body text, 11pt                                 |
| `text-paragraph-line-height`         | `1.125rem`    | `1.125rem`    | Its line, as a GTK label's                      |
| `page-header-title-text-font-family` | the text font | the text font | The header bar's title, bold                    |
| `text-heading-2-font-size`           | `1.25rem`     | `1.25rem`     | `h2`                                            |
| `text-heading-2-line-height`         | `1.5625rem`   | `1.5625rem`   | Its line                                        |
| `gnome-alert-title-font-size`        | `1.25rem`     | `1.25rem`     | The alert's title, title-2: the look's own      |
| `gnome-alert-title-font-weight`      | `800`         | `800`         | Its weight                                      |
| `gnome-alert-title-line-height`      | `1.5625rem`   | `1.5625rem`   | Its line                                        |
| `list-item-padding`                  | `0.5rem`      | `0.5rem`      | A row's top and bottom; rows are 50px at least  |
| `list-item-padding-inline`           | `0.875rem`    | `0.875rem`    | A row's sides                                   |

* * *

## Icons

The look gives these roles Lyra's icons closest to GNOME's: `back` and `forward` are plain chevrons, `more` is the
vertical dots of GNOME's view menus, `edit` a pencil, `delete` a bin and `settings` a cog; the other roles keep Lyra's.
GNOME's own icons, the Adwaita icon theme, are licensed LGPL or CC BY-SA, so the look doesn't ship them; an app that
wants them can register their SVGs as an icon pack and name them in its own `NbPlatformLook` icons.

* * *

## Motion

-   **States** change over 200ms on libadwaita's curve.
-   **Pages** slide in from the side over 220ms, the page beneath staying put under a 7% shade, as in
    AdwNavigationView.
-   **Popovers, menus and tooltips** show at once.
-   **Dialogs** scale up from 80% with a small overshoot over 330ms; sheets slide up over 250ms.
-   **Toasts** slide up from the bottom over 300ms, and back down as they go.

With reduced motion, everything is instant; GNOME crossfades instead.

* * *

## Known gaps

-   A dialog's header has no start, title and end slots, so its title can't be centred between its buttons as in a
    GNOME dialog's header bar by itself; [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md#a-sheet-s-header-bar) lays one out.
-   Banners, split views and bottom bars are no parts of their own: [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md#a-banner)
    shows each with Lyra's parts.
-   A `segmented` button group can't be the default; the look draws the plain button group of toggles as GNOME's
    toggle group instead.
-   An AdwToast fades and shrinks a little as it goes; Lyra's slides back down.
-   Avatars stay grey; GNOME colours each by its name.
-   The split header paints the sidebar's colour over the header's start rather than giving the sidebar a header of
    its own; an app that wants one can use a `subheader` header, which sits beside the sidebar and stays at the top
    as the page scrolls, and put its own header in the `nb-sidebar-header`. An app with one header bar over its
    sidebar includes `nb-gnome-look($split-header: false)`.
-   Lyra draws no window controls; see [Native apps](https://liquid-js.github.io/lyra/docs/guides/native-apps.md).

This page on the web: https://liquid-js.github.io/lyra/docs/guides/gnome-look/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
