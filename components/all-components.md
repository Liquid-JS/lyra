# All Components

Every Lyra component, grouped as the menu groups them, each with its overview, API, theme and examples.

## Global

- [Layout](https://lyra.liquid-js.io/components/global/layout.md): The page's frame:
- [Card](https://lyra.liquid-js.io/components/global/card.md): Basic content container component.
- [Flip Card](https://lyra.liquid-js.io/components/global/flip-card.md): A card with two sides, which flips over to show its back.
- [Reveal Card](https://lyra.liquid-js.io/components/global/reveal-card.md): A card with a back that slides up over its front.
- [Stepper](https://lyra.liquid-js.io/components/global/stepper.md): Steps through a process one `nb-step` at a time:
- [Accordion](https://lyra.liquid-js.io/components/global/accordion.md): An accordion allows to toggle the display of sections of content
- [List](https://lyra.liquid-js.io/components/global/list.md): A list of `nb-list-item`s, each holding any content, with dividers between them.
- [Infinite List](https://lyra.liquid-js.io/components/global/infinite-list.md): Tells when a list is scrolled near its top or bottom, e.g. to load more items.

## Navigation

- [Sidebar](https://lyra.liquid-js.io/components/navigation/sidebar.md): A sidebar of the layout, e.g. for a menu, that expands, compacts or collapses.
- [Menu](https://lyra.liquid-js.io/components/navigation/menu.md): A navigation menu of `NbMenuItem`s, with submenus of any depth, in a column or in a row.
- [Keyboard Shortcuts](https://lyra.liquid-js.io/components/navigation/keyboard-shortcuts.md): Gives an element a keyboard shortcut, written once and shown and bound as each platform does:
- [Tabs](https://lyra.liquid-js.io/components/navigation/tabs.md): Tabs that each show their content when selected.
- [Actions](https://lyra.liquid-js.io/components/navigation/actions.md): Shows a row of actions, vertically centred, in several sizes.
- [Breadcrumbs](https://lyra.liquid-js.io/components/navigation/breadcrumbs.md): Shows the pages leading to the current one, e.g. above its title.
- [Table of Contents](https://lyra.liquid-js.io/components/navigation/table-of-contents.md): Lists the headings of a page and shows which section is in view (scroll-spy).

## Forms

- [Input](https://lyra.liquid-js.io/components/forms/input.md): Styles an `<input>` or `<textarea>` as a field of the design system.
- [Input Group](https://lyra.liquid-js.io/components/forms/input-group.md): Joins adjacent controls into one, as `nb-button-group` does for buttons.
- [Validation](https://lyra.liquid-js.io/components/forms/validation.md): Shows the errors of a control with `nbValidation` once they should show, and describes the control with them (`aria-describedby`).
- [Form Layout](https://lyra.liquid-js.io/components/forms/form-layout.md): Lays out a form's rows:
- [File Drop](https://lyra.liquid-js.io/components/forms/file-drop.md): A form control for choosing files by dropping them, pasting them, or picking them in the browser's file dialog.
- [Button](https://lyra.liquid-js.io/components/forms/button.md): Basic button component.
- [Button Group](https://lyra.liquid-js.io/components/forms/button-group.md): Groups buttons into one strip, and sets their appearance, size, shape, status and disabled state as a group.
- [Checkbox](https://lyra.liquid-js.io/components/forms/checkbox.md): A checkbox with a label, coloured by its status.
- [Toggle](https://lyra.liquid-js.io/components/forms/toggle.md): A switch between on and off, with a label; a native checkbox with the `switch` role underneath.
- [Radio](https://lyra.liquid-js.io/components/forms/radio.md): A radio button, styled like the design system's; a native `<input type="radio">` underneath.
- [Swatch](https://lyra.liquid-js.io/components/forms/swatch.md): Options shown as swatches:
- [Select](https://lyra.liquid-js.io/components/forms/select.md): A dropdown that selects one of its `nb-option`s, or several with `multiple`.
- [Autocomplete](https://lyra.liquid-js.io/components/forms/autocomplete.md): Attaches an `nb-autocomplete` to an input:
- [Datepicker](https://lyra.liquid-js.io/components/forms/datepicker.md): A form control that picks a date, a range or a date with a time in a calendar, which opens under the input when the user focuses or clicks it; a focus from a script, such as a dialog's autofocus, does
- [Timepicker](https://lyra.liquid-js.io/components/forms/timepicker.md): A form control on an input that picks a time:
- [Tag](https://lyra.liquid-js.io/components/forms/tag.md): A list of `nb-tag`s, placed in it or managed from a value, with an optional `nbTagInput` to add more.

## Modals & Overlays

- [Popover](https://lyra.liquid-js.io/components/modals-overlays/popover.md): Opens a popover with a template, a component or a text beside its host element.
- [Context Menu](https://lyra.liquid-js.io/components/modals-overlays/context-menu.md): Opens a menu of items from an element, e.g. a profile button, in an overlay beside it.
- [Dialog](https://lyra.liquid-js.io/components/modals-overlays/dialog.md): Opens dialogs:
- [Toastr](https://lyra.liquid-js.io/components/modals-overlays/toastr.md): Shows toast notifications.
- [Tooltip](https://lyra.liquid-js.io/components/modals-overlays/tooltip.md): Shows a short hint, text and/or an icon, beside its host element.
- [Window](https://lyra.liquid-js.io/components/modals-overlays/window.md): Opens windows:
- [Overlay Host](https://lyra.liquid-js.io/components/modals-overlays/overlay-host.md): Shows the overlays of the components inside it, such as select options, autocompletes, datepickers, popovers and tooltips, in its own element instead of the layout or the document body.

## More

- [Global Search](https://lyra.liquid-js.io/components/more/global-search.md): A search button that opens a search field over the whole page, with an animation of the chosen `type`.
- [User (Avatar)](https://lyra.liquid-js.io/components/more/user-avatar.md): A user's avatar with their name and title beside it.
- [Theme Select](https://lyra.liquid-js.io/components/more/theme-select.md): A select of the app's themes, which the user's choice changes and, with `preferences`, keeps:
- [Alert](https://lyra.liquid-js.io/components/more/alert.md): A message that stands out from the page, coloured by its status.
- [Icon](https://lyra.liquid-js.io/components/more/icon.md): Renders an SVG or font icon from a registered icon pack.
- [Spinner](https://lyra.liquid-js.io/components/more/spinner.md): Covers its host with a spinner while something loads; the host is `aria-busy` meanwhile.
- [Progress Bar](https://lyra.liquid-js.io/components/more/progress-bar.md): Shows how far something has progressed, as a bar, a thin line or a ring.
- [Badge](https://lyra.liquid-js.io/components/more/badge.md): Badge is a simple labeling component.
- [Divider](https://lyra.liquid-js.io/components/more/divider.md): A line that separates content:
- [Slider](https://lyra.liquid-js.io/components/more/slider.md): A slider picks a number, or a range with `range`, by dragging a thumb along a track, or with the keyboard.
- [Skeleton](https://lyra.liquid-js.io/components/more/skeleton.md): Shows an element as a placeholder while its content loads:
- [Empty State](https://lyra.liquid-js.io/components/more/empty-state.md): Stands in for content there's none of, e.g. a search with no results, an empty folder, or a list with nothing in it yet:
- [Page Indicator](https://lyra.liquid-js.io/components/more/page-indicator.md): A row of dots for the pages of a pager, such as slides, onboarding screens or the steps of a form, with the current page's dot drawn long.
- [Chat UI](https://lyra.liquid-js.io/components/more/chat-ui.md): A chat:
- [Calendar](https://lyra.liquid-js.io/components/more/calendar.md): Picks a date from a grid of days, months or years.
- [Calendar Range](https://lyra.liquid-js.io/components/more/calendar-range.md): Picks a range of dates:

## CDK

- [Calendar Kit](https://lyra.liquid-js.io/components/cdk/calendar-kit.md): A month of days to pick from:

## Data

- [Table](https://lyra.liquid-js.io/components/data/table.md): A table of rows from a data source, typically `nbTableDataSource()`, in columns described with templates:
- [Tree Grid](https://lyra.liquid-js.io/components/data/tree-grid.md): A table of nested rows, which open and close, with sorting and filtering.
- [Pagination](https://lyra.liquid-js.io/components/data/pagination.md): Moves through the pages of a list or table:

This page on the web: https://lyra.liquid-js.io/components/all-components/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_07396f525468877340e2e259&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
