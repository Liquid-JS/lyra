# Breaking changes

## v22

The first release as Lyra. [Migrating from Nebular](https://liquid-js.github.io/lyra/docs/migration/migrating-from-nebular/)
lists every change in detail.

-   **all**: publish the packages as `@liquid-js/lyr-*`; components, selectors and theme variables keep the `nb-` prefix
-   **all**: convert to standalone components and provide functions, and remove the NgModules; import the components,
    directives and pipes a template uses, and replace each `forRoot()` with its `provideNb*()` function
-   **all**: convert to signal inputs, models and queries, for zoneless change detection
-   **all**: inject dependencies with `inject()`; subclasses call `super()` without arguments
-   **all**: type public APIs without `any`, and with `strictNullChecks`; unset values are `undefined` instead of `null`
-   **lyr-core**: remove `nb-select-with-autocomplete`; use `nb-select searchable`
-   **lyr-core**: a table's and a tree grid's rows are in its `<thead>`, `<tbody>` and `<tfoot>`; a style for `table > tr`
    selects `table > :is(thead, tbody, tfoot) > tr`
-   **lyr-core**: remove the `ng2-smart-table` styles and the theme variables that styled nothing
-   **lyr-core**: `nb-alert` shows its status with `appearance`; `<nb-alert outline="danger">` becomes
    `<nb-alert status="danger" outline>`
-   **lyr-core**: `@angular/animations` is no longer a peer dependency
-   **lyr-core**: the button group and the button toggle are in an entry point of their own,
    `@liquid-js/lyr-core/button-group`, so a page with buttons alone doesn't load `@angular/forms`; `NB_BUTTON_GROUP`
    gives an `NbButtonGroupContext`, the group's button properties and `multiple`
-   **lyr-core**: a tabset's and a route tabset's tabs short of room stay on one line that scrolls, rather than wrap their
    titles; the tabset's `wrap` input is `overflow` now, and `overflow="wrap"` wraps them
-   **lyr-core**: has no schematics; `ng add @liquid-js/lyra` sets Lyra up instead of `ng add @liquid-js/lyr-core`
-   **lyr-core**: a popover is disabled by `nbPopoverDisabled` alone, not the tooltip's `nbTooltipDisabled`;
    `NbWindowRef.componentInstance` is `componentRef?.instance`
-   **lyr-core**: a popover's, tooltip's or context menu's corner placement names the edge it lines up with, as Floating
    UI does: `bottom-start` lines up with the host's start; swap `-start`/`-end` and `-top`/`-bottom` to keep the old place
-   **lyr-icons**: replace the separate icon packages with Lyra's own pack, `provideNbIcons()`
-   **lyr-icons**: load each icon the first time it's shown; `NbIconLibraries.getSvgIcon()` finds it once loaded
-   **lyr-date-fns**: require `date-fns` 4
-   **lyr-firebase-auth**: `NbFirebaseTwitteStrategy` is `NbFirebaseTwitterStrategy`
