import{t as u$1}from"./chunk-CMcX-CH1.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-267S7MZB.js";var d={type:`page`,name:`Enable Customizable Theme`,slag:`customization_enable-customizable-theme`,description:`# Enable Customizable Themes

Lyra's styles come as prebuilt CSS by default. To customize theme variables, use the Sass sources instead.

<div class="note note-info section-end">
  <div class="note-title">Note</div>
  <div class="note-body">
    You may already have this setup in place, if you used <code>ng add @liquid-js/lyr-core</code> and selected customizable themes during the installation process.
  </div>
</div>

## Import a theme

Create a \`themes.scss\` in your \`src\` folder and import a theme of your choice:

\`\`\`scss
// import Lyra Theme System and the default theme
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
\`\`\`

## Modify theme variables

Register your changes with \`nb-register-theme\`: the changed variables, the theme's name and its parent. Here the text
gets darker and the disabled text opaque:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';

$nb-themes: nb-register-theme(
  (
    // color-basic-900 instead of color-basic-800
    text-basic-color: color-basic-900,
    // color-basic-600 instead of color-basic-transparent-600
    text-disabled-color: color-basic-600
  ),
  default,
  default
);
\`\`\`

A status colour is its nine shades. The [theme editor](theme/theme-editor) makes them from a brand colour, as
\`nb-status-palette\` does in Sass (see [Create Custom Theme](theme/customization/create-custom-theme)), or set them
yourself, e.g. a violet primary:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';

$nb-themes: nb-register-theme(
  (
    // new primary color
    color-primary-100: #faf7ff,
    color-primary-200: #ece3ff,
    color-primary-300: #d5bfff,
    color-primary-400: #b18aff,
    color-primary-500: #a16eff,
    color-primary-600: #7b51db,
    color-primary-700: #5a37b8,
    color-primary-800: #3e2494,
    color-primary-900: #29157a,
    text-basic-color: color-basic-900,
    text-disabled-color: color-basic-600
  ),
  default,
  default
);
\`\`\`

## Enable Lyra Styles

In your \`styles.scss\` (listed under \`"styles": [..]\` in \`angular.json\`):

\`\`\`scss
// this is our just created themes.scss file, make sure the path to the file is correct
@use 'themes' as *;

// framework component styles
@use '@liquid-js/lyr-core/styles/globals' as *;

// install the framework styles
@include nb-install() {
  @include nb-theme-global();
}
\`\`\`

\`nb-theme-global()\` writes every component's styles, the typography, and the page-wide rules once: normalize,
\`.visually-hidden\` and the overlays' structure.

Lyra's component styles are in this stylesheet, after anything before \`nb-install()\`. A rule of yours as specific as
Lyra's, e.g. \`[nbButton].appearance-hero.status-primary\`, wins only after it: write it below \`nb-install()\`. Sass writes
a \`@use\`d module's CSS where the \`@use\` is, at the top, so a module of overrides goes below as a mixin you include, or
as \`@include meta.load-css(...)\`. A component's own styles win as they are, being more specific. To change a look
across the app, set its theme variables instead.

### Only the components you use

An app that shows a few components can name them, and its stylesheet leaves out the rest's styles:

\`\`\`scss
@include nb-install() {
  @include nb-theme-global((layout, card, button, input, select, menu));
}
\`\`\`

A name is the component's element or directive without \`nb\`, e.g. \`layout\` for \`nb-layout\`, \`button\` for \`nbButton\`,
\`option-list\` for the list of a select or an autocomplete, \`toast\` for the toastr's toasts and \`validation-errors\`; and
\`overlay\` for the backdrop and stacking of overlays. Sass names them all when it meets one it doesn't know. The
components a named one shows come with it, e.g. a select's option list, checkboxes and overlay, or a date picker's
calendar and time picker; add the ones the app's templates put inside it, e.g. \`tag\` for a select with \`chips\`. The
styles keep their order whatever the list's, so an input group still comes after the controls it joins.

The theme's variables stay whole, so \`nb-theme()\` and \`var(--\u2026)\` give every one of them. Minified, the default theme
with every component's styles is about 745 kB (72 kB gzipped), and with none 268 kB (27 kB); an app of forms and cards
that names 19 components, from the layout, cards and buttons to selects, date pickers and a menu, about 618 kB (57 kB).

To write the base rules apart from the components' styles, e.g. in another file, use \`nb-theme-base()\` and
\`nb-theme-components()\`, which takes the same list.

## Related Articles

- [Use Theme Variables](theme/customization/use-theme-variables)
- [Create Custom Theme](theme/customization/create-custom-theme)
- [Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# Enable Customizable Themes

Lyra's styles come as prebuilt CSS by default. To customize theme variables, use the Sass sources instead.

<div class="note note-info section-end">
  <div class="note-title">Note</div>
  <div class="note-body">
    You may already have this setup in place, if you used <code>ng add @liquid-js/lyr-core</code> and selected customizable themes during the installation process.
  </div>
</div>`,title:`Enable Customizable Themes`,fragment:`enable-customizable-themes`},{source:"## Import a theme\n\nCreate a `themes.scss` in your `src` folder and import a theme of your choice:\n\n```scss\n// import Lyra Theme System and the default theme\n@forward '@liquid-js/lyr-core/styles/theming';\n@use '@liquid-js/lyr-core/styles/theming' as *;\n@use '@liquid-js/lyr-core/styles/themes/default';\n```",title:`Import a theme`,fragment:`import-a-theme`},{source:`## Modify theme variables

Register your changes with \`nb-register-theme\`: the changed variables, the theme's name and its parent. Here the text
gets darker and the disabled text opaque:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';

$nb-themes: nb-register-theme(
  (
    // color-basic-900 instead of color-basic-800
    text-basic-color: color-basic-900,
    // color-basic-600 instead of color-basic-transparent-600
    text-disabled-color: color-basic-600
  ),
  default,
  default
);
\`\`\`

A status colour is its nine shades. The [theme editor](theme/theme-editor) makes them from a brand colour, as
\`nb-status-palette\` does in Sass (see [Create Custom Theme](theme/customization/create-custom-theme)), or set them
yourself, e.g. a violet primary:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';

$nb-themes: nb-register-theme(
  (
    // new primary color
    color-primary-100: #faf7ff,
    color-primary-200: #ece3ff,
    color-primary-300: #d5bfff,
    color-primary-400: #b18aff,
    color-primary-500: #a16eff,
    color-primary-600: #7b51db,
    color-primary-700: #5a37b8,
    color-primary-800: #3e2494,
    color-primary-900: #29157a,
    text-basic-color: color-basic-900,
    text-disabled-color: color-basic-600
  ),
  default,
  default
);
\`\`\``,title:`Modify theme variables`,fragment:`modify-theme-variables`},{source:"## Enable Lyra Styles\n\nIn your `styles.scss` (listed under `\"styles\": [..]` in `angular.json`):\n\n```scss\n// this is our just created themes.scss file, make sure the path to the file is correct\n@use 'themes' as *;\n\n// framework component styles\n@use '@liquid-js/lyr-core/styles/globals' as *;\n\n// install the framework styles\n@include nb-install() {\n  @include nb-theme-global();\n}\n```\n\n`nb-theme-global()` writes every component's styles, the typography, and the page-wide rules once: normalize,\n`.visually-hidden` and the overlays' structure.\n\nLyra's component styles are in this stylesheet, after anything before `nb-install()`. A rule of yours as specific as\nLyra's, e.g. `[nbButton].appearance-hero.status-primary`, wins only after it: write it below `nb-install()`. Sass writes\na `@use`d module's CSS where the `@use` is, at the top, so a module of overrides goes below as a mixin you include, or\nas `@include meta.load-css(...)`. A component's own styles win as they are, being more specific. To change a look\nacross the app, set its theme variables instead.\n\n### Only the components you use\n\nAn app that shows a few components can name them, and its stylesheet leaves out the rest's styles:\n\n```scss\n@include nb-install() {\n  @include nb-theme-global((layout, card, button, input, select, menu));\n}\n```\n\nA name is the component's element or directive without `nb`, e.g. `layout` for `nb-layout`, `button` for `nbButton`,\n`option-list` for the list of a select or an autocomplete, `toast` for the toastr's toasts and `validation-errors`; and\n`overlay` for the backdrop and stacking of overlays. Sass names them all when it meets one it doesn't know. The\ncomponents a named one shows come with it, e.g. a select's option list, checkboxes and overlay, or a date picker's\ncalendar and time picker; add the ones the app's templates put inside it, e.g. `tag` for a select with `chips`. The\nstyles keep their order whatever the list's, so an input group still comes after the controls it joins.\n\nThe theme's variables stay whole, so `nb-theme()` and `var(--…)` give every one of them. Minified, the default theme\nwith every component's styles is about 745 kB (72 kB gzipped), and with none 268 kB (27 kB); an app of forms and cards\nthat names 19 components, from the layout, cards and buttons to selects, date pickers and a menu, about 618 kB (57 kB).\n\nTo write the base rules apart from the components' styles, e.g. in another file, use `nb-theme-base()` and\n`nb-theme-components()`, which takes the same list.",title:`Enable Lyra Styles`,fragment:`enable-lyra-styles`},{source:`## Related Articles

- [Use Theme Variables](theme/customization/use-theme-variables)
- [Create Custom Theme](theme/customization/create-custom-theme)
- [Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes)`,title:`Related Articles`,fragment:`related-articles`}];var s=class n{constructor(){this.frame=d;this.sections0=u}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-theme-customization-enable-customizable-theme-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,a){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,a.frame),iC(),wv(`sections`,a.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{s as default};