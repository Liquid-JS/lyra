import{t as u$1}from"./chunk-BuNvdk0a.js";import"./chunk-Bx0GEtMa.js";import"./chunk-BVTEUPh-.js";import"./chunk-CdOY2gl8.js";import"./chunk-DR4iAZ8K.js";import"./chunk-edMFvLGk.js";import{t as Q}from"./chunk-CjQejV4o.js";import"./chunk-Ce4jGzc6.js";import"./chunk-Uo0JUY5m.js";import"./chunk-BV3Nw2_E.js";import"./chunk-LTgEPmUg.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-PZAXQM7I.js";var h={type:`page`,name:`Enable Multiple Runtime Themes`,slag:`customization_enable-multiple-runtime-themes`,description:`# Enable Multiple Runtime Themes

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

-   [Change Theme in Runtime](theme/customization/changing-theme)
-   [CSS Custom Properties](theme/customization/css-custom-properties)
-   [Create Custom Theme](theme/customization/create-custom-theme)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# Enable Multiple Runtime Themes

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

-   [Change Theme in Runtime](theme/customization/changing-theme)
-   [CSS Custom Properties](theme/customization/css-custom-properties)
-   [Create Custom Theme](theme/customization/create-custom-theme)`,title:`Related Articles`,fragment:`related-articles`}];var n=class s{constructor(){this.frame=h;this.sections0=u}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=iM({type:s,selectors:[[`ngd-theme-customization-enable-multiple-runtime-themes-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,i){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,i.frame),gC(),Rv(`sections`,i.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{n as default};