import{t as u}from"./chunk-BuNvdk0a.js";import"./chunk-Bx0GEtMa.js";import"./chunk-BVTEUPh-.js";import"./chunk-CdOY2gl8.js";import"./chunk-DR4iAZ8K.js";import"./chunk-edMFvLGk.js";import{t as Q}from"./chunk-CjQejV4o.js";import"./chunk-Ce4jGzc6.js";import"./chunk-Uo0JUY5m.js";import"./chunk-BV3Nw2_E.js";import"./chunk-LTgEPmUg.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-PZAXQM7I.js";var b={type:`page`,name:`Design System Theme`,slag:`design-system_design-system-theme`,description:"# Design System Theme\n\nIn Lyra's design system a **theme** is a set of semantic variables, and the connections between them, that describe\nthe application's look & feel. Components read the variables, not fixed values, so a theme changes the look without\nchanging the components' styles, a new theme is a short list of differences from its parent, and themes switch at run\ntime without a page reload, as [CSS custom properties](theme/customization/css-custom-properties).\n\n## A Theme\n\nA theme is a Sass map; a value may be a plain value or the name of another variable:\n\n```scss\n$theme: (\n  // ...\n  color-danger-100: #fff2f2,\n  color-danger-200: #ffd6d9,\n  color-danger-300: #ffa8b4,\n  color-danger-400: #ff708d,\n  // ...\n  color-danger-900: #700940,\n\n  /* Basic colors - for backgrounds and borders and texts */\n\n  color-basic-100: white,\n  color-basic-200: #f7f9fc,\n  color-basic-300: #edf1f7,\n  color-basic-400: #e4e9f2,\n  // ...\n  color-basic-1100: #101426,\n\n  /* Status colors states - focus, hover, default, active, disabled  */\n\n  color-primary-focus: color-primary-600,\n  color-primary-hover: color-primary-400,\n  color-primary-default: color-primary-500,\n  color-primary-active: color-primary-600,\n  color-primary-disabled: color-basic-transparent-300,\n  // ...\n);\n```\n\nThe variables fall into these groups:\n\n-   Colors\n-   Backgrounds & Borders\n-   Text Colors\n-   Fonts & Text Styles\n-   Control Heights\n-   General Theme Variables\n\n## Colors\n\n5 status colours (`primary`, `success`, `info`, `warning`, `danger`), each with 9 shades and 6 transparent levels\n(8%, 16%, 24%, 32%, 40%, 48%), and `basic`, with 11 shades, for backgrounds and texts. The `status` variants of the\ncomponents use them.\n\nPrimary color shades:\n\n```scss\ncolor-primary-100: #f2f5ff,\ncolor-primary-200: #cedcfb,\ncolor-primary-300: #a0baf5,\ncolor-primary-400: #5c89e4,\ncolor-primary-500: #3469d1,\ncolor-primary-600: #2955b1,\ncolor-primary-700: #1e4396,\ncolor-primary-800: #16347a,\ncolor-primary-900: #0c225b,\n\ncolor-primary-transparent-100: rgba(52, 105, 209, 0.08),\ncolor-primary-transparent-200: rgba(52, 105, 209, 0.16),\ncolor-primary-transparent-300: rgba(52, 105, 209, 0.24),\ncolor-primary-transparent-400: rgba(52, 105, 209, 0.32),\ncolor-primary-transparent-500: rgba(52, 105, 209, 0.40),\ncolor-primary-transparent-600: rgba(52, 105, 209, 0.48),\n```\n\nEach colour also has the shades the element states use, which a theme can make lighter or darker:\n\n```scss\ncolor-primary-focus: color-primary-600,\ncolor-primary-hover: color-primary-400,\ncolor-primary-default: color-primary-500,\ncolor-primary-active: color-primary-600,\ncolor-primary-disabled: color-basic-transparent-300,\n```\n\n## Backgrounds & Borders\n\nA theme has backgrounds of 4 shades and borders of 5 shades for `basic`, `alternative` and each status (`primary`,\n`success`, `info`, `warning`, `danger`). `basic` and `alternative` backgrounds and borders use the `basic` shades;\na status's use its own colour, from its 500 shade. Basic backgrounds and borders are used by most components (cards,\naccordions, menu, etc), the alternative ones by a few (tooltips), and the status ones to distinguish particular\ncomponents.\n\nIn your own styles, use them as CSS properties, e.g. `background-color: var(--background-basic-color-2)` or\n`border-color: var(--border-danger-color-1)`; see [CSS Custom Properties](theme/customization/css-custom-properties).\n\nBasic backgrounds and borders:\n\n```scss\nbackground-basic-color-1: color-basic-100,\nbackground-basic-color-2: color-basic-200,\nbackground-basic-color-3: color-basic-300,\nbackground-basic-color-4: color-basic-400,\n\nborder-basic-color-1: color-basic-100,\nborder-basic-color-2: color-basic-200,\nborder-basic-color-3: color-basic-300,\nborder-basic-color-4: color-basic-400,\nborder-basic-color-5: color-basic-500,\n```\n\nStatus backgrounds and borders, here for `primary`:\n\n```scss\nbackground-primary-color-1: color-primary-500,\nbackground-primary-color-2: color-primary-600,\nbackground-primary-color-3: color-primary-700,\nbackground-primary-color-4: color-primary-800,\n\nborder-primary-color-1: color-primary-500,\nborder-primary-color-2: color-primary-600,\nborder-primary-color-3: color-primary-700,\nborder-primary-color-4: color-primary-800,\nborder-primary-color-5: color-primary-900,\n```\n\nThe most used are:\n\n-   `background-basic-color-1` - the lightest one, for elements on top: cards, headers, etc.\n-   `background-basic-color-2` - the layout's background and the input controls (inputs, checkboxes, etc)\n\nDark themes start from the other end of the basic shades:\n\n```scss\nbackground-basic-color-1: color-basic-800,\nbackground-basic-color-2: color-basic-900,\nbackground-basic-color-3: color-basic-1000,\nbackground-basic-color-4: color-basic-1100,\n\nborder-basic-color-1: color-basic-800,\nborder-basic-color-2: color-basic-900,\nborder-basic-color-3: color-basic-1000,\nborder-basic-color-4: color-basic-1100,\nborder-basic-color-5: color-basic-1100,\n```\n\n## Text Colors\n\nThere are 5 text colours: `basic`, the main text colour, on `basic` backgrounds; `alternate`, on `alternate`\nbackgrounds; `control`, on `status` colours (`primary`, `success`, etc); `disabled`; and `hint`, for secondary texts\nsuch as placeholders and captions. They use the `basic` shades:\n\n```scss\ntext-basic-color: color-basic-800,\ntext-alternate-color: color-basic-100,\ntext-control-color: color-basic-100,\ntext-disabled-color: color-basic-transparent-600,\ntext-hint-color: color-basic-600,\n```\n\n## Fonts & Text Styles\n\nEach theme has two fonts, `font-family-primary` and `font-family-secondary`; the secondary one is used for headings,\nthe primary for the rest.\n\nThere are 14 text styles:\n\n-   6 `heading` styles, used by h1-h6 elements\n-   2 `subtitle` styles, the text of most controls (inputs, menus, etc)\n-   2 `paragraph` styles, regular text\n-   2 `caption` styles, smaller texts like a tooltip or an input caption\n-   `label` style, used by label element\n-   `button` text style, used by button element\n\nEach style sets `font-family`, `font-size`, `font-weight` and `line-height`, for instance the caption style:\n\n```scss\ntext-caption-font-family: font-family-primary,\ntext-caption-font-size: 0.75rem,\ntext-caption-font-weight: 400,\ntext-caption-line-height: 1rem,\n```\n\nLinks take their colours from the primary text colours, `link-text-color`, `link-text-hover-color` and\n`link-text-focus-color`, and are underlined, `link-text-decoration`. Focused from the keyboard, a link's text is highlighted in the\nfocus colour, `link-outline-color`, reaching `link-outline-width` past it with `link-outline-border-radius` corners, as\na ring doesn't sit well on text; a link that's only an image has the focus ring around the image instead.\n\n## Control Heights\n\nButtons, button groups, fields, selects and tag inputs of one size share a height, `control-{size}-height`: a field's\ntext line height, its padding and its border, which is 24, 32, 40, 48 and 56px from `tiny` to `giant` in the built-in\nthemes. Each control is at least that tall, with its content in the middle, so controls of one size line up beside each\nother. Bigger text, from the text styles or the browser's text size, makes them all taller together, and a line height\nset on single elements, e.g. by a reading tool, doesn't pull them apart. The heights and the insets below are listed\nwith the theme variables of [Button](components/forms/button/theme),\n[Input](components/forms/input/theme) and [Select](components/forms/select/theme). To make the controls taller or\nshorter, set the heights:\n\n```scss\ncontrol-medium-height: 2.75rem,\n```\n\nA theme value can add others up with `nb-sum`, as the heights do: `nb-sum(input-medium-text-line-height, 0.875rem,\nnb-scale(input-border-width, 2))` follows the line height and the border as they change, as a `calc()` over their CSS\nproperties.\n\nThey also share where their text starts, `control-{size}-inset`: 11, 15, 19, 19 and 23px from the control's outer edge,\nborder included. Each control's padding at the sides is its size's inset less its own border, so a button, a field and\nthe options under a select start their text at the same place, whether they have a border or not. Set the insets to\ngive all the controls of a size more or less room at the sides, or a component's padding to change only its own:\n\n```scss\ncontrol-medium-inset: 1rem,\nbutton-filled-medium-padding: 1.25rem,\n```\n\n## General Theme Variables\n\nOther supporting variables, such as `border-radius`, `outline-width` & `outline-color`, `shadow`, etc.\n\n`outline-width` and `outline-color` draw the focus ring of everything focused from the keyboard: buttons, cards, menu\nitems, tabs. Each component has its own pair mapped to them, e.g. `menu-item-outline-color`, to change one\nwithout the others. Fields show focus with their border instead.\n\n## Renamed Theme Variables\n\nIn Lyra, `active` is the pressed state, as CSS `:active` (e.g. `button-filled-primary-active-background-color`), and\n`selected` is the current or chosen item, as `aria-selected` and a menu item's `selected` say. The variables below said\n`active` for the current item, and are now `selected`:\n\n| Old name                                           | New name                                             |\n| -------------------------------------------------- | ---------------------------------------------------- |\n| `menu-item-active-background-color`                | `menu-item-selected-background-color`                |\n| `menu-item-active-text-color`                      | `menu-item-selected-text-color`                      |\n| `menu-item-icon-active-color`                      | `menu-item-icon-selected-color`                      |\n| `menu-item-active-indicator-width`                 | `menu-item-selected-indicator-width`                 |\n| `menu-item-active-indicator-color`                 | `menu-item-selected-indicator-color`                 |\n| `menu-submenu-item-active-background-color`        | `menu-submenu-item-selected-background-color`        |\n| `menu-submenu-item-active-border-color`            | `menu-submenu-item-selected-border-color`            |\n| `menu-submenu-item-active-text-color`              | `menu-submenu-item-selected-text-color`              |\n| `menu-submenu-item-icon-active-color`              | `menu-submenu-item-icon-selected-color`              |\n| `menu-submenu-item-active-hover-background-color`  | `menu-submenu-item-selected-hover-background-color`  |\n| `menu-submenu-item-active-hover-border-color`      | `menu-submenu-item-selected-hover-border-color`      |\n| `menu-submenu-item-active-hover-text-color`        | `menu-submenu-item-selected-hover-text-color`        |\n| `menu-submenu-item-icon-active-hover-color`        | `menu-submenu-item-icon-selected-hover-color`        |\n| `sidebar-menu-item-active-background-color`        | `sidebar-menu-item-selected-background-color`        |\n| `sidebar-menu-item-active-text-color`              | `sidebar-menu-item-selected-text-color`              |\n| `tabset-tab-active-background-color`               | `tabset-tab-selected-background-color`               |\n| `tabset-tab-active-text-color`                     | `tabset-tab-selected-text-color`                     |\n| `tabset-tab-active-underline-color`                | `tabset-tab-selected-underline-color`                |\n| `tabset-control-tab-active-background-color`       | `tabset-control-tab-selected-background-color`       |\n| `tabset-control-tab-active-text-color`             | `tabset-control-tab-selected-text-color`             |\n| `tabset-control-tab-active-underline-color`        | `tabset-control-tab-selected-underline-color`        |\n| `route-tabset-tab-active-background-color`         | `route-tabset-tab-selected-background-color`         |\n| `route-tabset-tab-active-text-color`               | `route-tabset-tab-selected-text-color`               |\n| `route-tabset-tab-active-underline-color`          | `route-tabset-tab-selected-underline-color`          |\n| `route-tabset-control-tab-active-background-color` | `route-tabset-control-tab-selected-background-color` |\n| `route-tabset-control-tab-active-text-color`       | `route-tabset-control-tab-selected-text-color`       |\n| `route-tabset-control-tab-active-underline-color`  | `route-tabset-control-tab-selected-underline-color`  |\n| `toc-active-text-color`                            | `toc-selected-text-color`                            |\n| `toc-active-border-color`                          | `toc-selected-border-color`                          |\n| `timepicker-cell-active-background-color`          | `timepicker-cell-selected-background-color`          |\n| `timepicker-cell-active-text-color`                | `timepicker-cell-selected-text-color`                |\n| `stepper-step-active-text-color`                   | `stepper-step-selected-text-color`                   |\n| `stepper-step-index-active-border-color`           | `stepper-step-index-selected-border-color`           |\n| `page-indicator-active-dot-width`                  | `page-indicator-selected-dot-width`                  |\n| `page-indicator-<status>-active-color`             | `page-indicator-<status>-selected-color`             |\n\nThe old names keep working until the next major version, with a warning that names the new one:\n\n-   In a theme's map, a value under an old name moves to the new one, unless the map gives the new one too; a value\n    that names an old variable names the new one.\n-   `nb-theme(<old name>)` in your styles reads the new variable.\n-   `var(--<old name>)` in CSS reads the new variable's value: every theme has the old names, following the new ones.\n\nSet the new names: an old name set as a CSS variable in a part of the page, e.g.\n`nb-sidebar { --menu-item-active-text-color: red }`, changes nothing, as the components read the new one. The map is\n`$nb-renamed-variables` in `@liquid-js/lyr-core/styles/theming`.\n\nThe current items' `active` class and `nb-tab`'s `active` input are `selected` too, the old ones deprecated alike; see\n[Override Component Styles](theme/customization/override-component-styles).\n\n## Related Articles\n\n-   [Enable Theme Customization](theme/customization/enable-customizable-theme)\n-   [Create Custom Theme](theme/customization/create-custom-theme)\n-   [Default Theme Variables](theme/built-in-themes/default-theme)\n-   [Dark Theme Variables](theme/built-in-themes/dark-theme)",toc:{selector:`.ngd-section-title`,title:`Overview`}};var h=[{source:`# Design System Theme

In Lyra's design system a **theme** is a set of semantic variables, and the connections between them, that describe
the application's look & feel. Components read the variables, not fixed values, so a theme changes the look without
changing the components' styles, a new theme is a short list of differences from its parent, and themes switch at run
time without a page reload, as [CSS custom properties](theme/customization/css-custom-properties).`,title:`Design System Theme`,fragment:`design-system-theme`},{source:`## A Theme

A theme is a Sass map; a value may be a plain value or the name of another variable:

\`\`\`scss
$theme: (
  // ...
  color-danger-100: #fff2f2,
  color-danger-200: #ffd6d9,
  color-danger-300: #ffa8b4,
  color-danger-400: #ff708d,
  // ...
  color-danger-900: #700940,

  /* Basic colors - for backgrounds and borders and texts */

  color-basic-100: white,
  color-basic-200: #f7f9fc,
  color-basic-300: #edf1f7,
  color-basic-400: #e4e9f2,
  // ...
  color-basic-1100: #101426,

  /* Status colors states - focus, hover, default, active, disabled  */

  color-primary-focus: color-primary-600,
  color-primary-hover: color-primary-400,
  color-primary-default: color-primary-500,
  color-primary-active: color-primary-600,
  color-primary-disabled: color-basic-transparent-300,
  // ...
);
\`\`\`

The variables fall into these groups:

-   Colors
-   Backgrounds & Borders
-   Text Colors
-   Fonts & Text Styles
-   Control Heights
-   General Theme Variables`,title:`A Theme`,fragment:`a-theme`},{source:`## Colors

5 status colours (\`primary\`, \`success\`, \`info\`, \`warning\`, \`danger\`), each with 9 shades and 6 transparent levels
(8%, 16%, 24%, 32%, 40%, 48%), and \`basic\`, with 11 shades, for backgrounds and texts. The \`status\` variants of the
components use them.

Primary color shades:

\`\`\`scss
color-primary-100: #f2f5ff,
color-primary-200: #cedcfb,
color-primary-300: #a0baf5,
color-primary-400: #5c89e4,
color-primary-500: #3469d1,
color-primary-600: #2955b1,
color-primary-700: #1e4396,
color-primary-800: #16347a,
color-primary-900: #0c225b,

color-primary-transparent-100: rgba(52, 105, 209, 0.08),
color-primary-transparent-200: rgba(52, 105, 209, 0.16),
color-primary-transparent-300: rgba(52, 105, 209, 0.24),
color-primary-transparent-400: rgba(52, 105, 209, 0.32),
color-primary-transparent-500: rgba(52, 105, 209, 0.40),
color-primary-transparent-600: rgba(52, 105, 209, 0.48),
\`\`\`

Each colour also has the shades the element states use, which a theme can make lighter or darker:

\`\`\`scss
color-primary-focus: color-primary-600,
color-primary-hover: color-primary-400,
color-primary-default: color-primary-500,
color-primary-active: color-primary-600,
color-primary-disabled: color-basic-transparent-300,
\`\`\``,title:`Colors`,fragment:`colors`},{source:`## Backgrounds & Borders

A theme has backgrounds of 4 shades and borders of 5 shades for \`basic\`, \`alternative\` and each status (\`primary\`,
\`success\`, \`info\`, \`warning\`, \`danger\`). \`basic\` and \`alternative\` backgrounds and borders use the \`basic\` shades;
a status's use its own colour, from its 500 shade. Basic backgrounds and borders are used by most components (cards,
accordions, menu, etc), the alternative ones by a few (tooltips), and the status ones to distinguish particular
components.

In your own styles, use them as CSS properties, e.g. \`background-color: var(--background-basic-color-2)\` or
\`border-color: var(--border-danger-color-1)\`; see [CSS Custom Properties](theme/customization/css-custom-properties).

Basic backgrounds and borders:

\`\`\`scss
background-basic-color-1: color-basic-100,
background-basic-color-2: color-basic-200,
background-basic-color-3: color-basic-300,
background-basic-color-4: color-basic-400,

border-basic-color-1: color-basic-100,
border-basic-color-2: color-basic-200,
border-basic-color-3: color-basic-300,
border-basic-color-4: color-basic-400,
border-basic-color-5: color-basic-500,
\`\`\`

Status backgrounds and borders, here for \`primary\`:

\`\`\`scss
background-primary-color-1: color-primary-500,
background-primary-color-2: color-primary-600,
background-primary-color-3: color-primary-700,
background-primary-color-4: color-primary-800,

border-primary-color-1: color-primary-500,
border-primary-color-2: color-primary-600,
border-primary-color-3: color-primary-700,
border-primary-color-4: color-primary-800,
border-primary-color-5: color-primary-900,
\`\`\`

The most used are:

-   \`background-basic-color-1\` - the lightest one, for elements on top: cards, headers, etc.
-   \`background-basic-color-2\` - the layout's background and the input controls (inputs, checkboxes, etc)

Dark themes start from the other end of the basic shades:

\`\`\`scss
background-basic-color-1: color-basic-800,
background-basic-color-2: color-basic-900,
background-basic-color-3: color-basic-1000,
background-basic-color-4: color-basic-1100,

border-basic-color-1: color-basic-800,
border-basic-color-2: color-basic-900,
border-basic-color-3: color-basic-1000,
border-basic-color-4: color-basic-1100,
border-basic-color-5: color-basic-1100,
\`\`\``,title:`Backgrounds & Borders`,fragment:`backgrounds-borders`},{source:"## Text Colors\n\nThere are 5 text colours: `basic`, the main text colour, on `basic` backgrounds; `alternate`, on `alternate`\nbackgrounds; `control`, on `status` colours (`primary`, `success`, etc); `disabled`; and `hint`, for secondary texts\nsuch as placeholders and captions. They use the `basic` shades:\n\n```scss\ntext-basic-color: color-basic-800,\ntext-alternate-color: color-basic-100,\ntext-control-color: color-basic-100,\ntext-disabled-color: color-basic-transparent-600,\ntext-hint-color: color-basic-600,\n```",title:`Text Colors`,fragment:`text-colors`},{source:"## Fonts & Text Styles\n\nEach theme has two fonts, `font-family-primary` and `font-family-secondary`; the secondary one is used for headings,\nthe primary for the rest.\n\nThere are 14 text styles:\n\n-   6 `heading` styles, used by h1-h6 elements\n-   2 `subtitle` styles, the text of most controls (inputs, menus, etc)\n-   2 `paragraph` styles, regular text\n-   2 `caption` styles, smaller texts like a tooltip or an input caption\n-   `label` style, used by label element\n-   `button` text style, used by button element\n\nEach style sets `font-family`, `font-size`, `font-weight` and `line-height`, for instance the caption style:\n\n```scss\ntext-caption-font-family: font-family-primary,\ntext-caption-font-size: 0.75rem,\ntext-caption-font-weight: 400,\ntext-caption-line-height: 1rem,\n```\n\nLinks take their colours from the primary text colours, `link-text-color`, `link-text-hover-color` and\n`link-text-focus-color`, and are underlined, `link-text-decoration`. Focused from the keyboard, a link's text is highlighted in the\nfocus colour, `link-outline-color`, reaching `link-outline-width` past it with `link-outline-border-radius` corners, as\na ring doesn't sit well on text; a link that's only an image has the focus ring around the image instead.",title:`Fonts & Text Styles`,fragment:`fonts-text-styles`},{source:`## Control Heights

Buttons, button groups, fields, selects and tag inputs of one size share a height, \`control-{size}-height\`: a field's
text line height, its padding and its border, which is 24, 32, 40, 48 and 56px from \`tiny\` to \`giant\` in the built-in
themes. Each control is at least that tall, with its content in the middle, so controls of one size line up beside each
other. Bigger text, from the text styles or the browser's text size, makes them all taller together, and a line height
set on single elements, e.g. by a reading tool, doesn't pull them apart. The heights and the insets below are listed
with the theme variables of [Button](components/forms/button/theme),
[Input](components/forms/input/theme) and [Select](components/forms/select/theme). To make the controls taller or
shorter, set the heights:

\`\`\`scss
control-medium-height: 2.75rem,
\`\`\`

A theme value can add others up with \`nb-sum\`, as the heights do: \`nb-sum(input-medium-text-line-height, 0.875rem,
nb-scale(input-border-width, 2))\` follows the line height and the border as they change, as a \`calc()\` over their CSS
properties.

They also share where their text starts, \`control-{size}-inset\`: 11, 15, 19, 19 and 23px from the control's outer edge,
border included. Each control's padding at the sides is its size's inset less its own border, so a button, a field and
the options under a select start their text at the same place, whether they have a border or not. Set the insets to
give all the controls of a size more or less room at the sides, or a component's padding to change only its own:

\`\`\`scss
control-medium-inset: 1rem,
button-filled-medium-padding: 1.25rem,
\`\`\``,title:`Control Heights`,fragment:`control-heights`},{source:"## General Theme Variables\n\nOther supporting variables, such as `border-radius`, `outline-width` & `outline-color`, `shadow`, etc.\n\n`outline-width` and `outline-color` draw the focus ring of everything focused from the keyboard: buttons, cards, menu\nitems, tabs. Each component has its own pair mapped to them, e.g. `menu-item-outline-color`, to change one\nwithout the others. Fields show focus with their border instead.",title:`General Theme Variables`,fragment:`general-theme-variables`},{source:"## Renamed Theme Variables\n\nIn Lyra, `active` is the pressed state, as CSS `:active` (e.g. `button-filled-primary-active-background-color`), and\n`selected` is the current or chosen item, as `aria-selected` and a menu item's `selected` say. The variables below said\n`active` for the current item, and are now `selected`:\n\n| Old name                                           | New name                                             |\n| -------------------------------------------------- | ---------------------------------------------------- |\n| `menu-item-active-background-color`                | `menu-item-selected-background-color`                |\n| `menu-item-active-text-color`                      | `menu-item-selected-text-color`                      |\n| `menu-item-icon-active-color`                      | `menu-item-icon-selected-color`                      |\n| `menu-item-active-indicator-width`                 | `menu-item-selected-indicator-width`                 |\n| `menu-item-active-indicator-color`                 | `menu-item-selected-indicator-color`                 |\n| `menu-submenu-item-active-background-color`        | `menu-submenu-item-selected-background-color`        |\n| `menu-submenu-item-active-border-color`            | `menu-submenu-item-selected-border-color`            |\n| `menu-submenu-item-active-text-color`              | `menu-submenu-item-selected-text-color`              |\n| `menu-submenu-item-icon-active-color`              | `menu-submenu-item-icon-selected-color`              |\n| `menu-submenu-item-active-hover-background-color`  | `menu-submenu-item-selected-hover-background-color`  |\n| `menu-submenu-item-active-hover-border-color`      | `menu-submenu-item-selected-hover-border-color`      |\n| `menu-submenu-item-active-hover-text-color`        | `menu-submenu-item-selected-hover-text-color`        |\n| `menu-submenu-item-icon-active-hover-color`        | `menu-submenu-item-icon-selected-hover-color`        |\n| `sidebar-menu-item-active-background-color`        | `sidebar-menu-item-selected-background-color`        |\n| `sidebar-menu-item-active-text-color`              | `sidebar-menu-item-selected-text-color`              |\n| `tabset-tab-active-background-color`               | `tabset-tab-selected-background-color`               |\n| `tabset-tab-active-text-color`                     | `tabset-tab-selected-text-color`                     |\n| `tabset-tab-active-underline-color`                | `tabset-tab-selected-underline-color`                |\n| `tabset-control-tab-active-background-color`       | `tabset-control-tab-selected-background-color`       |\n| `tabset-control-tab-active-text-color`             | `tabset-control-tab-selected-text-color`             |\n| `tabset-control-tab-active-underline-color`        | `tabset-control-tab-selected-underline-color`        |\n| `route-tabset-tab-active-background-color`         | `route-tabset-tab-selected-background-color`         |\n| `route-tabset-tab-active-text-color`               | `route-tabset-tab-selected-text-color`               |\n| `route-tabset-tab-active-underline-color`          | `route-tabset-tab-selected-underline-color`          |\n| `route-tabset-control-tab-active-background-color` | `route-tabset-control-tab-selected-background-color` |\n| `route-tabset-control-tab-active-text-color`       | `route-tabset-control-tab-selected-text-color`       |\n| `route-tabset-control-tab-active-underline-color`  | `route-tabset-control-tab-selected-underline-color`  |\n| `toc-active-text-color`                            | `toc-selected-text-color`                            |\n| `toc-active-border-color`                          | `toc-selected-border-color`                          |\n| `timepicker-cell-active-background-color`          | `timepicker-cell-selected-background-color`          |\n| `timepicker-cell-active-text-color`                | `timepicker-cell-selected-text-color`                |\n| `stepper-step-active-text-color`                   | `stepper-step-selected-text-color`                   |\n| `stepper-step-index-active-border-color`           | `stepper-step-index-selected-border-color`           |\n| `page-indicator-active-dot-width`                  | `page-indicator-selected-dot-width`                  |\n| `page-indicator-<status>-active-color`             | `page-indicator-<status>-selected-color`             |\n\nThe old names keep working until the next major version, with a warning that names the new one:\n\n-   In a theme's map, a value under an old name moves to the new one, unless the map gives the new one too; a value\n    that names an old variable names the new one.\n-   `nb-theme(<old name>)` in your styles reads the new variable.\n-   `var(--<old name>)` in CSS reads the new variable's value: every theme has the old names, following the new ones.\n\nSet the new names: an old name set as a CSS variable in a part of the page, e.g.\n`nb-sidebar { --menu-item-active-text-color: red }`, changes nothing, as the components read the new one. The map is\n`$nb-renamed-variables` in `@liquid-js/lyr-core/styles/theming`.\n\nThe current items' `active` class and `nb-tab`'s `active` input are `selected` too, the old ones deprecated alike; see\n[Override Component Styles](theme/customization/override-component-styles).",title:`Renamed Theme Variables`,fragment:`renamed-theme-variables`},{source:`## Related Articles

-   [Enable Theme Customization](theme/customization/enable-customizable-theme)
-   [Create Custom Theme](theme/customization/create-custom-theme)
-   [Default Theme Variables](theme/built-in-themes/default-theme)
-   [Dark Theme Variables](theme/built-in-themes/dark-theme)`,title:`Related Articles`,fragment:`related-articles`}];var o=class n{constructor(){this.frame=b;this.sections0=h}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-theme-design-system-design-system-theme-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,r.frame),gC(),Rv(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{o as default};