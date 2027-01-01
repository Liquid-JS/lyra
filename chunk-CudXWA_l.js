import{t as u$1}from"./chunk-rgOgQrEe.js";import"./chunk-qVFqzC2M.js";import"./chunk-DFHKedV5.js";import"./chunk-yAfcVXIQ.js";import"./chunk-CvoDt6E0.js";import"./chunk-SLP0cl6F.js";import{t as Q}from"./chunk-CSa9CR4l.js";import"./chunk-e1eaJch0.js";import"./chunk-CYssz88o.js";import"./chunk-Dz93MKQ9.js";import"./chunk-DGDZTngz.js";import{To as kd,Ui as Ov,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-K4ZLAPHU.js";var c={type:`page`,name:`CSS Custom Properties`,slag:`customization_css-custom-properties`,description:`# CSS Custom Properties

Lyra's themes are CSS custom properties. Each installed theme writes its variables once, on its \`.nb-theme-<name>\`
class, and the components read them with \`var()\`, so they follow whichever theme an element is in:

\`\`\`css
.nb-theme-default {
  --color-basic-800: #222b45;
  --text-basic-color: var(--color-basic-800);
  --border-radius: 0.25rem;
  --button-semi-round-border-radius: calc(var(--border-radius) * 3);
}
\`\`\`

\`NbThemeService\` puts the theme's class on the \`body\`. Changing the theme swaps the class, so the whole app takes the
other theme's variables at once, without loading more CSS or reloading the page.

With several themes enabled, the variables they have alike, such as the components' colours that follow a status's,
are written once, for all of them, and each theme's own values after.

## Use them in your styles

\`nb-theme()\` gives a variable's \`var()\`:

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;

.summary {
  background-color: nb-theme(background-basic-color-2);
  border-radius: nb-theme(border-radius);
}
\`\`\`

In plain CSS, use the variables directly: \`background-color: var(--background-basic-color-2)\`.

## Change them at run time

A variable can be set anywhere CSS can, and everything that refers to it follows, e.g. a corner radius:

\`\`\`css
.nb-theme-default {
  --border-radius: 0.5rem;
}
\`\`\`

Variables that refer to other ones follow them too: the semi-round shapes above are three times \`--border-radius\`, so
they round off with it. The [Theme Editor](theme/theme-editor) works this way, and exports a theme's changes as CSS.

Give a length its unit, even a zero: \`--toggle-border-width: 0px\`, not \`0\`. Components work out sizes from these
variables in \`calc()\`, where a bare \`0\` is a number rather than a length, so the whole rule stops applying, e.g. a
switch's knob stays at the start. A theme's Sass map adds the unit itself.

## Motion

How the components move is in variables too, so an app changes the values rather than overriding Lyra's animations:

-   \`state-transition-duration\` and \`state-transition-timing-function\`: a change of state, e.g. a button's colours
    under the pointer, pressed or selected.
-   \`overlay-enter-animation-duration\`, \`overlay-leave-animation-duration\`, their \`-timing-function\`s and
    \`overlay-hidden-transform\`: lists, pickers, popovers and context menus opening and closing, and
    \`overlay-backdrop-transition-duration\`, the backdrop under them and under dialogs.
-   The same for \`dialog-*\`, \`dialog-sheet-*\`, \`tooltip-*\` and \`toastr-*\`, and the slides of a segmented button
    group's thumb and a tabset's sliding underline.

A duration of \`0\` stops that motion, e.g. for an animation of the app's own, which Lyra's never replaces or restarts.
Set them on an element to change one component, e.g. \`nb-context-menu { --overlay-enter-animation-duration: 0s; }\`.

The app's own transitions can follow the same values, so they change with the theme:

\`\`\`css
.summary {
  transition: background-color var(--state-transition-duration) var(--state-transition-timing-function);
}

@media (prefers-reduced-motion: reduce) {
  .summary-panel {
    animation: none;
  }
}
\`\`\`

With reduced motion, overlays, dialogs, sheets and toasts appear and go at once, and thumbs and underlines move
without sliding; colour changes stay. The app's own animations follow the user's setting with the
\`prefers-reduced-motion\` media query, as above.

## Related Articles

-   [Use Theme Variables](theme/customization/use-theme-variables)
-   [Override Component Styles](theme/customization/override-component-styles)
-   [Create Custom Theme](theme/customization/create-custom-theme)
-   [Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# CSS Custom Properties

Lyra's themes are CSS custom properties. Each installed theme writes its variables once, on its \`.nb-theme-<name>\`
class, and the components read them with \`var()\`, so they follow whichever theme an element is in:

\`\`\`css
.nb-theme-default {
  --color-basic-800: #222b45;
  --text-basic-color: var(--color-basic-800);
  --border-radius: 0.25rem;
  --button-semi-round-border-radius: calc(var(--border-radius) * 3);
}
\`\`\`

\`NbThemeService\` puts the theme's class on the \`body\`. Changing the theme swaps the class, so the whole app takes the
other theme's variables at once, without loading more CSS or reloading the page.

With several themes enabled, the variables they have alike, such as the components' colours that follow a status's,
are written once, for all of them, and each theme's own values after.`,title:`CSS Custom Properties`,fragment:`css-custom-properties`},{source:`## Use them in your styles

\`nb-theme()\` gives a variable's \`var()\`:

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;

.summary {
  background-color: nb-theme(background-basic-color-2);
  border-radius: nb-theme(border-radius);
}
\`\`\`

In plain CSS, use the variables directly: \`background-color: var(--background-basic-color-2)\`.`,title:`Use them in your styles`,fragment:`use-them-in-your-styles`},{source:"## Change them at run time\n\nA variable can be set anywhere CSS can, and everything that refers to it follows, e.g. a corner radius:\n\n```css\n.nb-theme-default {\n  --border-radius: 0.5rem;\n}\n```\n\nVariables that refer to other ones follow them too: the semi-round shapes above are three times `--border-radius`, so\nthey round off with it. The [Theme Editor](theme/theme-editor) works this way, and exports a theme's changes as CSS.\n\nGive a length its unit, even a zero: `--toggle-border-width: 0px`, not `0`. Components work out sizes from these\nvariables in `calc()`, where a bare `0` is a number rather than a length, so the whole rule stops applying, e.g. a\nswitch's knob stays at the start. A theme's Sass map adds the unit itself.",title:`Change them at run time`,fragment:`change-them-at-run-time`},{source:"## Motion\n\nHow the components move is in variables too, so an app changes the values rather than overriding Lyra's animations:\n\n-   `state-transition-duration` and `state-transition-timing-function`: a change of state, e.g. a button's colours\n    under the pointer, pressed or selected.\n-   `overlay-enter-animation-duration`, `overlay-leave-animation-duration`, their `-timing-function`s and\n    `overlay-hidden-transform`: lists, pickers, popovers and context menus opening and closing, and\n    `overlay-backdrop-transition-duration`, the backdrop under them and under dialogs.\n-   The same for `dialog-*`, `dialog-sheet-*`, `tooltip-*` and `toastr-*`, and the slides of a segmented button\n    group's thumb and a tabset's sliding underline.\n\nA duration of `0` stops that motion, e.g. for an animation of the app's own, which Lyra's never replaces or restarts.\nSet them on an element to change one component, e.g. `nb-context-menu { --overlay-enter-animation-duration: 0s; }`.\n\nThe app's own transitions can follow the same values, so they change with the theme:\n\n```css\n.summary {\n  transition: background-color var(--state-transition-duration) var(--state-transition-timing-function);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .summary-panel {\n    animation: none;\n  }\n}\n```\n\nWith reduced motion, overlays, dialogs, sheets and toasts appear and go at once, and thumbs and underlines move\nwithout sliding; colour changes stay. The app's own animations follow the user's setting with the\n`prefers-reduced-motion` media query, as above.",title:`Motion`,fragment:`motion`},{source:`## Related Articles

-   [Use Theme Variables](theme/customization/use-theme-variables)
-   [Override Component Styles](theme/customization/override-component-styles)
-   [Create Custom Theme](theme/customization/create-custom-theme)
-   [Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes)`,title:`Related Articles`,fragment:`related-articles`}];var n=class a{constructor(){this.frame=c;this.sections0=u}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iM({type:a,selectors:[[`ngd-theme-customization-css-custom-properties-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,o.frame),gC(),Rv(`sections`,o.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{n as default};