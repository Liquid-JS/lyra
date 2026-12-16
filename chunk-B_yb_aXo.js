import{t as u$1}from"./chunk-CMcX-CH1.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-267S7MZB.js";var u={type:`page`,name:`Use Theme Variables`,slag:`customization_use-theme-variables`,description:`# Use Theme Variable

The \`nb-theme\` Sass function gives a theme variable as its CSS custom property: \`nb-theme(border-radius)\` is
\`var(--border-radius)\`, so the style follows the theme the element is in.

## Import Theme

In your \`*.component.scss\`, use Lyra's theming by its package name, which works from any folder. The themes your
\`themes.scss\` registers in [Enable Customizable Theme](theme/customization/enable-customizable-theme) aren't needed here:
\`nb-theme()\` only names the variable, and each theme sets its values.

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;
\`\`\`

## Access Variable

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;

:host {
  background: nb-theme(background-basic-color-1);
}
\`\`\`

The variables are listed under [Default Theme Variables](theme/built-in-themes/default-theme).

## Where They Are

A theme sets its variables on its class, \`nb-theme-<name>\`, which \`nb-layout\` puts on the \`body\`: everything in the
body can use them, but not \`:root\` or \`html\`, which are outside it. Variables of your own that follow the theme's go on
the \`body\`, or in your components:

\`\`\`scss
body {
  --app-paper: var(--color-basic-200);
}
\`\`\`

## Multiple Runtime Themes

The styles read [CSS custom properties](theme/customization/css-custom-properties), so with
[Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes) they follow whichever theme is active,
with nothing more to do. \`nb-install-component\` puts its content in the component's \`:host\`:

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;

@include nb-install-component {
  background: nb-theme(background-basic-color-1);
}
\`\`\`

## Related Articles

- [Style Other Elements](theme/customization/style-other-elements)
- [Design System Theme](theme/design-system/design-system-theme)
- [Enable Customizable Theme](theme/customization/enable-customizable-theme)
- [Create Custom Theme](theme/customization/create-custom-theme)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var b=[{source:"# Use Theme Variable\n\nThe `nb-theme` Sass function gives a theme variable as its CSS custom property: `nb-theme(border-radius)` is\n`var(--border-radius)`, so the style follows the theme the element is in.",title:`Use Theme Variable`,fragment:`use-theme-variable`},{source:"## Import Theme\n\nIn your `*.component.scss`, use Lyra's theming by its package name, which works from any folder. The themes your\n`themes.scss` registers in [Enable Customizable Theme](theme/customization/enable-customizable-theme) aren't needed here:\n`nb-theme()` only names the variable, and each theme sets its values.\n\n```scss\n@use '@liquid-js/lyr-core/styles/theming' as *;\n```",title:`Import Theme`,fragment:`import-theme`},{source:`## Access Variable

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;

:host {
  background: nb-theme(background-basic-color-1);
}
\`\`\`

The variables are listed under [Default Theme Variables](theme/built-in-themes/default-theme).`,title:`Access Variable`,fragment:`access-variable`},{source:"## Where They Are\n\nA theme sets its variables on its class, `nb-theme-<name>`, which `nb-layout` puts on the `body`: everything in the\nbody can use them, but not `:root` or `html`, which are outside it. Variables of your own that follow the theme's go on\nthe `body`, or in your components:\n\n```scss\nbody {\n  --app-paper: var(--color-basic-200);\n}\n```",title:`Where They Are`,fragment:`where-they-are`},{source:`## Multiple Runtime Themes

The styles read [CSS custom properties](theme/customization/css-custom-properties), so with
[Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes) they follow whichever theme is active,
with nothing more to do. \`nb-install-component\` puts its content in the component's \`:host\`:

\`\`\`scss
@use '@liquid-js/lyr-core/styles/theming' as *;

@include nb-install-component {
  background: nb-theme(background-basic-color-1);
}
\`\`\`

## Related Articles

- [Style Other Elements](theme/customization/style-other-elements)
- [Design System Theme](theme/design-system/design-system-theme)
- [Enable Customizable Theme](theme/customization/enable-customizable-theme)
- [Create Custom Theme](theme/customization/create-custom-theme)`,title:`Multiple Runtime Themes`,fragment:`multiple-runtime-themes`}];var n=class s{constructor(){this.frame=u;this.sections0=b}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=Y_({type:s,selectors:[[`ngd-theme-customization-use-theme-variables-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,o.frame),iC(),wv(`sections`,o.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{n as default};