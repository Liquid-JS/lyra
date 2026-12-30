import{t as u}from"./chunk-ZKbn7u-z.js";import"./chunk-BSXGn2o7.js";import"./chunk-DiQZTVkb.js";import"./chunk-42UFCTkg.js";import"./chunk-C8YKr_wo.js";import"./chunk-C1B9jZSE.js";import{t as Q}from"./chunk-BCtOm1sT.js";import"./chunk-D5Z7u1FY.js";import"./chunk-CkSN19Zf.js";import"./chunk-BjvBTwKr.js";import"./chunk-DHzq5nBK.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-LJERPCEA.js";var d={type:`page`,name:`Create Custom Theme`,slag:`customization_create-custom-theme`,description:`# Create Custom Theme

A custom theme is registered like the changes in [Theme Customization](theme/customization/enable-customizable-theme),
under a name of its own and on top of a parent theme, so it only lists what differs.

<div class="note note-info section-end">
  <div class="note-title">Setup Required</div>
  <div class="note-body">
    This guide assumes you already enabled <a href="theme/customization/enable-customizable-theme">Theme Customization</a> 
    and reviewed <a href="theme/design-system/design-system-theme">Design System Theme</a> rules.
  </div>
</div>

The [Theme Editor](theme/theme-editor) builds one interactively: pick a base theme, colours, fonts, corner radius
and text size, see them on components, and copy the result. This guide does the same by hand, for an \`aquamarine\`
theme with a violet primary colour.

## Select parent Theme

Use \`dark\` as the parent for coloured and dark themes, and \`default\` otherwise. \`aquamarine\` is a coloured one, so its
parent is \`dark\`.

## Register new Theme

Register the theme in \`themes.scss\`:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme((), aquamarine, dark); // <- theme name and a parent theme
\`\`\`

Then name it in your \`provideNbTheme\` call:

\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbTheme({ name: 'aquamarine' }),
  ],
});
\`\`\`

## Start with Basic

Basic shades are the source for backgrounds, borders and text colours. In the dark theme, text uses the upper part of
the shades (whitish colours) and backgrounds the lower part.

Set the aquamarine shades, starting with white for \`color-basic-100\` and finishing with almost black for
\`color-basic-1100\`:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  (
    color-basic-100: white,
    color-basic-200: #eefafc,
    color-basic-300: #e8f5fa,
    color-basic-400: #d6e6f2,
    color-basic-500: #c7dbeb,
    color-basic-600: #a9c0db,
    color-basic-700: #4f969e,
    color-basic-800: #336a77,
    color-basic-900: #295c66,
    color-basic-1000: #244555,
    color-basic-1100: #121a2b,
  ),
  aquamarine,
  dark
);
\`\`\`

## Tweak backgrounds

To tune the colours further, change which basic shades the backgrounds and borders use. Here they get lighter, by
one shade each:

\`\`\`scss
background-basic-color-1: color-basic-700,
background-basic-color-2: color-basic-800,
background-basic-color-3: color-basic-900,
background-basic-color-4: color-basic-100,
border-basic-color-1: color-basic-700,
border-basic-color-2: color-basic-800,
border-basic-color-3: color-basic-900,
border-basic-color-4: color-basic-1000,
border-basic-color-5: color-basic-1100,
\`\`\`

## Adjust shadows

Lighter backgrounds may need a lighter shadow:

\`\`\`scss
shadow: 0 0.5rem 1rem 0 rgba(25, 30, 51, 0.24),
\`\`\`

## Text Colors

Text colours may need a change too. The dark theme's disabled text is a transparent grey from the parent's
\`color-basic-transparent-600\`; make it an aquamarine shade:

\`\`\`scss
text-disabled-color: color-basic-600,
\`\`\`

## Primary Color

Lastly, replace the primary blue with violet. \`nb-status-palette\` makes the shades from the 500 shade:
\`color-primary-100\` to \`-900\`, and the transparent \`color-primary-transparent-100\` to \`-600\` (the
[theme editor](theme/theme-editor) does the same from a brand colour). Merge them into the theme:

\`\`\`scss
@use 'sass:map';
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  map.merge(
    nb-status-palette(primary, #a16eff),
    (
      color-basic-100: white,
      color-basic-200: #eefafc,
      color-basic-300: #e8f5fa,
      color-basic-400: #d6e6f2,
      color-basic-500: #c7dbeb,
      color-basic-600: #a9c0db,
      color-basic-700: #4f969e,
      color-basic-800: #336a77,
      color-basic-900: #295c66,
      color-basic-1000: #244555,
      color-basic-1100: #121a2b,
      background-basic-color-1: color-basic-700,
      background-basic-color-2: color-basic-800,
      background-basic-color-3: color-basic-900,
      background-basic-color-4: color-basic-100,
      border-basic-color-1: color-basic-700,
      border-basic-color-2: color-basic-800,
      border-basic-color-3: color-basic-900,
      border-basic-color-4: color-basic-1000,
      border-basic-color-5: color-basic-1100,
      shadow: 0 0.5rem 1rem 0 rgba(25, 30, 51, 0.24),
      text-disabled-color: color-basic-600,
    )
  ),
  aquamarine,
  dark
);
\`\`\`

\`nb-status-palettes((primary: #a16eff, success: #00d68f))\` makes several at once. The shades follow the built-in
themes; pass \`material\` as the last argument for Material Design shades, whose darker ones stay close to the 500
shade. Shades listed in the second map replace the generated ones, so a palette can also be pasted in by hand:

\`\`\`scss
color-primary-100: #faf7ff,
color-primary-200: #ece3ff,
color-primary-300: #d5bfff,
color-primary-400: #b18aff,
color-primary-500: #a16eff,
color-primary-600: #7b51db,
color-primary-700: #5a37b8,
color-primary-800: #3e2494,
color-primary-900: #29157a,
\`\`\`

A status's text, \`text-primary-color\` and the others, is the status's own colour, so a light colour may read poorly
on the backgrounds. The [theme editor](theme/theme-editor) says by each colour how its text reads and offers the shade
that reaches a 3:1 contrast on backgrounds 1 to 3, or 4.5:1 (WCAG AA for small text) when you tick that; taking it sets
\`text-<status>-color\` and its hovered, focused and pressed variants, and nothing else. The same goes for the hint text
and the basic colour. It also notes a status colour on which the control text, as a filled button's, reads under the
target, which a darker colour or another \`text-control-color\` fixes.

The result:

![image](assets/images/articles/design-system/aquamarine-theme.png)

The rest of the theme variables change the same way; they are listed under
[Default Theme Variables](theme/built-in-themes/default-theme).

A theme can add variables of its own, for an app's own styles. The build warns of a variable the parent theme doesn't
have, or a value naming one, where Lyra's variables start the same way, as \`button-filled-primary-background-colour\`,
which is likely misspelt. Name your own apart from Lyra's, e.g. \`app-header-logo-size\`. A variable listed twice in one
map stops the build with Sass's \`Duplicate key.\` error, whose excerpt shows both lines.

## Related Articles

-   [Use Theme Variables](theme/customization/use-theme-variables)
-   [Enable Theme Customization](theme/customization/enable-customizable-theme)
-   [CSS Custom Properties](theme/customization/css-custom-properties)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var b=[{source:`# Create Custom Theme

A custom theme is registered like the changes in [Theme Customization](theme/customization/enable-customizable-theme),
under a name of its own and on top of a parent theme, so it only lists what differs.

<div class="note note-info section-end">
  <div class="note-title">Setup Required</div>
  <div class="note-body">
    This guide assumes you already enabled <a href="theme/customization/enable-customizable-theme">Theme Customization</a> 
    and reviewed <a href="theme/design-system/design-system-theme">Design System Theme</a> rules.
  </div>
</div>

The [Theme Editor](theme/theme-editor) builds one interactively: pick a base theme, colours, fonts, corner radius
and text size, see them on components, and copy the result. This guide does the same by hand, for an \`aquamarine\`
theme with a violet primary colour.`,title:`Create Custom Theme`,fragment:`create-custom-theme`},{source:"## Select parent Theme\n\nUse `dark` as the parent for coloured and dark themes, and `default` otherwise. `aquamarine` is a coloured one, so its\nparent is `dark`.",title:`Select parent Theme`,fragment:`select-parent-theme`},{source:`## Register new Theme

Register the theme in \`themes.scss\`:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme((), aquamarine, dark); // <- theme name and a parent theme
\`\`\`

Then name it in your \`provideNbTheme\` call:

\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbTheme({ name: 'aquamarine' }),
  ],
});
\`\`\``,title:`Register new Theme`,fragment:`register-new-theme`},{source:`## Start with Basic

Basic shades are the source for backgrounds, borders and text colours. In the dark theme, text uses the upper part of
the shades (whitish colours) and backgrounds the lower part.

Set the aquamarine shades, starting with white for \`color-basic-100\` and finishing with almost black for
\`color-basic-1100\`:

\`\`\`scss
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  (
    color-basic-100: white,
    color-basic-200: #eefafc,
    color-basic-300: #e8f5fa,
    color-basic-400: #d6e6f2,
    color-basic-500: #c7dbeb,
    color-basic-600: #a9c0db,
    color-basic-700: #4f969e,
    color-basic-800: #336a77,
    color-basic-900: #295c66,
    color-basic-1000: #244555,
    color-basic-1100: #121a2b,
  ),
  aquamarine,
  dark
);
\`\`\``,title:`Start with Basic`,fragment:`start-with-basic`},{source:`## Tweak backgrounds

To tune the colours further, change which basic shades the backgrounds and borders use. Here they get lighter, by
one shade each:

\`\`\`scss
background-basic-color-1: color-basic-700,
background-basic-color-2: color-basic-800,
background-basic-color-3: color-basic-900,
background-basic-color-4: color-basic-100,
border-basic-color-1: color-basic-700,
border-basic-color-2: color-basic-800,
border-basic-color-3: color-basic-900,
border-basic-color-4: color-basic-1000,
border-basic-color-5: color-basic-1100,
\`\`\``,title:`Tweak backgrounds`,fragment:`tweak-backgrounds`},{source:`## Adjust shadows

Lighter backgrounds may need a lighter shadow:

\`\`\`scss
shadow: 0 0.5rem 1rem 0 rgba(25, 30, 51, 0.24),
\`\`\``,title:`Adjust shadows`,fragment:`adjust-shadows`},{source:"## Text Colors\n\nText colours may need a change too. The dark theme's disabled text is a transparent grey from the parent's\n`color-basic-transparent-600`; make it an aquamarine shade:\n\n```scss\ntext-disabled-color: color-basic-600,\n```",title:`Text Colors`,fragment:`text-colors`},{source:`## Primary Color

Lastly, replace the primary blue with violet. \`nb-status-palette\` makes the shades from the 500 shade:
\`color-primary-100\` to \`-900\`, and the transparent \`color-primary-transparent-100\` to \`-600\` (the
[theme editor](theme/theme-editor) does the same from a brand colour). Merge them into the theme:

\`\`\`scss
@use 'sass:map';
@forward '@liquid-js/lyr-core/styles/theming';
@use '@liquid-js/lyr-core/styles/theming' as *;
@use '@liquid-js/lyr-core/styles/themes/dark';

$nb-themes: nb-register-theme(
  map.merge(
    nb-status-palette(primary, #a16eff),
    (
      color-basic-100: white,
      color-basic-200: #eefafc,
      color-basic-300: #e8f5fa,
      color-basic-400: #d6e6f2,
      color-basic-500: #c7dbeb,
      color-basic-600: #a9c0db,
      color-basic-700: #4f969e,
      color-basic-800: #336a77,
      color-basic-900: #295c66,
      color-basic-1000: #244555,
      color-basic-1100: #121a2b,
      background-basic-color-1: color-basic-700,
      background-basic-color-2: color-basic-800,
      background-basic-color-3: color-basic-900,
      background-basic-color-4: color-basic-100,
      border-basic-color-1: color-basic-700,
      border-basic-color-2: color-basic-800,
      border-basic-color-3: color-basic-900,
      border-basic-color-4: color-basic-1000,
      border-basic-color-5: color-basic-1100,
      shadow: 0 0.5rem 1rem 0 rgba(25, 30, 51, 0.24),
      text-disabled-color: color-basic-600,
    )
  ),
  aquamarine,
  dark
);
\`\`\`

\`nb-status-palettes((primary: #a16eff, success: #00d68f))\` makes several at once. The shades follow the built-in
themes; pass \`material\` as the last argument for Material Design shades, whose darker ones stay close to the 500
shade. Shades listed in the second map replace the generated ones, so a palette can also be pasted in by hand:

\`\`\`scss
color-primary-100: #faf7ff,
color-primary-200: #ece3ff,
color-primary-300: #d5bfff,
color-primary-400: #b18aff,
color-primary-500: #a16eff,
color-primary-600: #7b51db,
color-primary-700: #5a37b8,
color-primary-800: #3e2494,
color-primary-900: #29157a,
\`\`\`

A status's text, \`text-primary-color\` and the others, is the status's own colour, so a light colour may read poorly
on the backgrounds. The [theme editor](theme/theme-editor) says by each colour how its text reads and offers the shade
that reaches a 3:1 contrast on backgrounds 1 to 3, or 4.5:1 (WCAG AA for small text) when you tick that; taking it sets
\`text-<status>-color\` and its hovered, focused and pressed variants, and nothing else. The same goes for the hint text
and the basic colour. It also notes a status colour on which the control text, as a filled button's, reads under the
target, which a darker colour or another \`text-control-color\` fixes.

The result:

![image](assets/images/articles/design-system/aquamarine-theme.png)

The rest of the theme variables change the same way; they are listed under
[Default Theme Variables](theme/built-in-themes/default-theme).

A theme can add variables of its own, for an app's own styles. The build warns of a variable the parent theme doesn't
have, or a value naming one, where Lyra's variables start the same way, as \`button-filled-primary-background-colour\`,
which is likely misspelt. Name your own apart from Lyra's, e.g. \`app-header-logo-size\`. A variable listed twice in one
map stops the build with Sass's \`Duplicate key.\` error, whose excerpt shows both lines.`,title:`Primary Color`,fragment:`primary-color`},{source:`## Related Articles

-   [Use Theme Variables](theme/customization/use-theme-variables)
-   [Enable Theme Customization](theme/customization/enable-customizable-theme)
-   [CSS Custom Properties](theme/customization/css-custom-properties)`,title:`Related Articles`,fragment:`related-articles`}];var o=class s{constructor(){this.frame=d;this.sections0=b}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=iM({type:s,selectors:[[`ngd-theme-customization-create-custom-theme-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,t){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,t.frame),gC(),Rv(`sections`,t.sections0))},dependencies:[Q,u],encapsulation:2})}};export{o as default};