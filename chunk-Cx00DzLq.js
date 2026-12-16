import{t as u$1}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var h={type:`page`,name:`Enable Multiple Runtime Themes`,slag:`customization_enable-multiple-runtime-themes`,description:`# Enable Multiple Runtime Themes

Several themes in one app, switched at run time.

<div class="note note-info section-end">
  <div class="note-title">Setup Required</div>
  <div class="note-body">
    This guide assumes you already enabled <a href="theme/customization/enable-customizable-theme">Theme Customization</a> 
    and reviewed <a href="theme/design-system/design-system-theme">Design System Theme</a> rules.
  </div>
</div>

## Enable Second Theme

Every registered theme is installed, so loading a built-in theme in \`themes.scss\` is enough to add it. To change its
variables, register it again with your changes, as with the first theme:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  (
    text-basic-color: color-basic-900,
    text-disabled-color: color-basic-600
  ),
  default,
  default
);

$nb-themes: nb-register-theme(
  (
    text-basic-color: color-basic-200,
    text-disabled-color: color-basic-600
  ),
  dark,
  dark
);
\`\`\`

Each theme's variables are written on its \`.nb-theme-<name>\` class, and [Change Theme in Runtime](theme/customization/changing-theme)
switches between them.

## Related Articles

- [Change Theme in Runtime](theme/customization/changing-theme)
- [CSS Custom Properties](theme/customization/css-custom-properties)
- [Create Custom Theme](theme/customization/create-custom-theme)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# Enable Multiple Runtime Themes

Several themes in one app, switched at run time.

<div class="note note-info section-end">
  <div class="note-title">Setup Required</div>
  <div class="note-body">
    This guide assumes you already enabled <a href="theme/customization/enable-customizable-theme">Theme Customization</a> 
    and reviewed <a href="theme/design-system/design-system-theme">Design System Theme</a> rules.
  </div>
</div>`,title:`Enable Multiple Runtime Themes`,fragment:`enable-multiple-runtime-themes`},{source:`## Enable Second Theme

Every registered theme is installed, so loading a built-in theme in \`themes.scss\` is enough to add it. To change its
variables, register it again with your changes, as with the first theme:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/default';
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  (
    text-basic-color: color-basic-900,
    text-disabled-color: color-basic-600
  ),
  default,
  default
);

$nb-themes: nb-register-theme(
  (
    text-basic-color: color-basic-200,
    text-disabled-color: color-basic-600
  ),
  dark,
  dark
);
\`\`\`

Each theme's variables are written on its \`.nb-theme-<name>\` class, and [Change Theme in Runtime](theme/customization/changing-theme)
switches between them.`,title:`Enable Second Theme`,fragment:`enable-second-theme`},{source:`## Related Articles

- [Change Theme in Runtime](theme/customization/changing-theme)
- [CSS Custom Properties](theme/customization/css-custom-properties)
- [Create Custom Theme](theme/customization/create-custom-theme)`,title:`Related Articles`,fragment:`related-articles`}];var n=class s{constructor(){this.frame=h;this.sections0=u}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=Y_({type:s,selectors:[[`ngd-theme-customization-enable-multiple-runtime-themes-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,i){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,i.frame),iC(),wv(`sections`,i.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{n as default};