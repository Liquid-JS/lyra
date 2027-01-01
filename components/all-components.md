# All Components

Every Lyra component, grouped as the menu groups them, each with its overview, API, theme and examples.

## Global

- [Layout](https://liquid-js.github.io/lyra/components/global/layout.md): The page's frame:
- [Card](https://liquid-js.github.io/lyra/components/global/card.md): Basic content container component.
- [Flip Card](https://liquid-js.github.io/lyra/components/global/flip-card.md): A card with two sides, which flips over to show its back.
- [Reveal Card](https://liquid-js.github.io/lyra/components/global/reveal-card.md): A card with a back that slides up over its front.
- [Stepper](https://liquid-js.github.io/lyra/components/global/stepper.md): Steps through a process one `nb-step` at a time:
- [Accordion](https://liquid-js.github.io/lyra/components/global/accordion.md): An accordion allows to toggle the display of sections of content
- [List](https://liquid-js.github.io/lyra/components/global/list.md): A list of `nb-list-item`s, each holding any content, with dividers between them.
- [Infinite List](https://liquid-js.github.io/lyra/components/global/infinite-list.md): Tells when a list is scrolled near its top or bottom, e.g. to load more items.

## Navigation

- [Sidebar](https://liquid-js.github.io/lyra/components/navigation/sidebar.md): A sidebar of the layout, e.g. for a menu, that expands, compacts or collapses.
- [Menu](https://liquid-js.github.io/lyra/components/navigation/menu.md): A navigation menu of `NbMenuItem`s, with submenus of any depth, in a column or in a row.
- [Keyboard Shortcuts](https://liquid-js.github.io/lyra/components/navigation/keyboard-shortcuts.md): Gives an element a keyboard shortcut, written once and shown and bound as each platform does:
- [Tabs](https://liquid-js.github.io/lyra/components/navigation/tabs.md): Tabs that each show their content when selected.
- [Actions](https://liquid-js.github.io/lyra/components/navigation/actions.md): Shows a row of actions, vertically centred, in several sizes.
- [Breadcrumbs](https://liquid-js.github.io/lyra/components/navigation/breadcrumbs.md): Shows the pages leading to the current one, e.g. above its title.
- [Table of Contents](https://liquid-js.github.io/lyra/components/navigation/table-of-contents.md): Lists the headings of a page and shows which section is in view (scroll-spy).

## Forms

- [Input](https://liquid-js.github.io/lyra/components/forms/input.md): Styles an `<input>` or `<textarea>` as a field of the design system.
- [Input Group](https://liquid-js.github.io/lyra/components/forms/input-group.md): Joins adjacent controls into one, as `nb-button-group` does for buttons.
- [Validation](https://liquid-js.github.io/lyra/components/forms/validation.md): Shows the errors of a control with `nbValidation` once they should show, and describes the control with them (`aria-describedby`).
- [Form Layout](https://liquid-js.github.io/lyra/components/forms/form-layout.md): Lays out a form's rows:
- [File Drop](https://liquid-js.github.io/lyra/components/forms/file-drop.md): A form control for choosing files by dropping them, pasting them, or picking them in the browser's file dialog.
- [Button](https://liquid-js.github.io/lyra/components/forms/button.md): Basic button component.
- [Button Group](https://liquid-js.github.io/lyra/components/forms/button-group.md): Groups buttons into one strip, and sets their appearance, size, shape, status and disabled state as a group.
- [Checkbox](https://liquid-js.github.io/lyra/components/forms/checkbox.md): A checkbox with a label, coloured by its status.
- [Toggle](https://liquid-js.github.io/lyra/components/forms/toggle.md): A switch between on and off, with a label; a native checkbox with the `switch` role underneath.
- [Radio](https://liquid-js.github.io/lyra/components/forms/radio.md): A radio button, styled like the design system's; a native `<input type="radio">` underneath.
- [Swatch](https://liquid-js.github.io/lyra/components/forms/swatch.md): Options shown as swatches:
- [Select](https://liquid-js.github.io/lyra/components/forms/select.md): A dropdown that selects one of its `nb-option`s, or several with `multiple`.
- [Autocomplete](https://liquid-js.github.io/lyra/components/forms/autocomplete.md): Attaches an `nb-autocomplete` to an input:
- [Datepicker](https://liquid-js.github.io/lyra/components/forms/datepicker.md): A form control that picks a date, a range or a date with a time in a calendar, which opens under the input when the user focuses or clicks it; a focus from a script, such as a dialog's autofocus, does
- [Timepicker](https://liquid-js.github.io/lyra/components/forms/timepicker.md): A form control on an input that picks a time:
- [Tag](https://liquid-js.github.io/lyra/components/forms/tag.md): A list of `nb-tag`s, placed in it or managed from a value, with an optional `nbTagInput` to add more.

## Modals & Overlays

- [Popover](https://liquid-js.github.io/lyra/components/modals-overlays/popover.md): Opens a popover with a template, a component or a text beside its host element.
- [Context Menu](https://liquid-js.github.io/lyra/components/modals-overlays/context-menu.md): Opens a menu of items from an element, e.g. a profile button, in an overlay beside it.
- [Dialog](https://liquid-js.github.io/lyra/components/modals-overlays/dialog.md): Opens dialogs:
- [Toastr](https://liquid-js.github.io/lyra/components/modals-overlays/toastr.md): Shows toast notifications.
- [Tooltip](https://liquid-js.github.io/lyra/components/modals-overlays/tooltip.md): Shows a short hint, text and/or an icon, beside its host element.
- [Window](https://liquid-js.github.io/lyra/components/modals-overlays/window.md): Opens windows:
- [Overlay Host](https://liquid-js.github.io/lyra/components/modals-overlays/overlay-host.md): Shows the overlays of the components inside it, such as select options, autocompletes, datepickers, popovers and tooltips, in its own element instead of the layout or the document body.

## More

- [Global Search](https://liquid-js.github.io/lyra/components/more/global-search.md): A search button that opens a search field over the whole page, with an animation of the chosen `type`.
- [User (Avatar)](https://liquid-js.github.io/lyra/components/more/user-avatar.md): A user's avatar with their name and title beside it.
- [Theme Select](https://liquid-js.github.io/lyra/components/more/theme-select.md): A select of the app's themes, which the user's choice changes and, with `preferences`, keeps:
- [Alert](https://liquid-js.github.io/lyra/components/more/alert.md): A message that stands out from the page, coloured by its status.
- [Icon](https://liquid-js.github.io/lyra/components/more/icon.md): Renders an SVG or font icon from a registered icon pack.
- [Spinner](https://liquid-js.github.io/lyra/components/more/spinner.md): Covers its host with a spinner while something loads; the host is `aria-busy` meanwhile.
- [Progress Bar](https://liquid-js.github.io/lyra/components/more/progress-bar.md): Shows how far something has progressed, as a bar, a thin line or a ring.
- [Badge](https://liquid-js.github.io/lyra/components/more/badge.md): Badge is a simple labeling component.
- [Divider](https://liquid-js.github.io/lyra/components/more/divider.md): A line that separates content:
- [Slider](https://liquid-js.github.io/lyra/components/more/slider.md): A slider picks a number, or a range with `range`, by dragging a thumb along a track, or with the keyboard.
- [Skeleton](https://liquid-js.github.io/lyra/components/more/skeleton.md): Shows an element as a placeholder while its content loads:
- [Empty State](https://liquid-js.github.io/lyra/components/more/empty-state.md): Stands in for content there's none of, e.g. a search with no results, an empty folder, or a list with nothing in it yet:
- [Page Indicator](https://liquid-js.github.io/lyra/components/more/page-indicator.md): A row of dots for the pages of a pager, such as slides, onboarding screens or the steps of a form, with the current page's dot drawn long.
- [Chat UI](https://liquid-js.github.io/lyra/components/more/chat-ui.md): A chat:
- [Calendar](https://liquid-js.github.io/lyra/components/more/calendar.md): Picks a date from a grid of days, months or years.
- [Calendar Range](https://liquid-js.github.io/lyra/components/more/calendar-range.md): Picks a range of dates:

## CDK

- [Calendar Kit](https://liquid-js.github.io/lyra/components/cdk/calendar-kit.md): A month of days to pick from:

## Data

- [Table](https://liquid-js.github.io/lyra/components/data/table.md): A table of rows from a data source, typically `nbTableDataSource()`, in columns described with templates:
- [Tree Grid](https://liquid-js.github.io/lyra/components/data/tree-grid.md): A table of nested rows, which open and close, with sorting and filtering.
- [Pagination](https://liquid-js.github.io/lyra/components/data/pagination.md): Moves through the pages of a list or table:

This page on the web: https://liquid-js.github.io/lyra/components/all-components/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
