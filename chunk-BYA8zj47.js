import{t as u$1}from"./chunk-DivhLzFT.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-KN54QSWY.js";var u={type:`page`,name:`CSS Custom Properties`,slag:`customization_css-custom-properties`,description:`# CSS Custom Properties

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

## Related Articles

- [Use Theme Variables](theme/customization/use-theme-variables)
- [Create Custom Theme](theme/customization/create-custom-theme)
- [Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var d=[{source:`# CSS Custom Properties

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

In plain CSS, use the variables directly: \`background-color: var(--background-basic-color-2)\`.`,title:`Use them in your styles`,fragment:`use-them-in-your-styles`},{source:`## Change them at run time

A variable can be set anywhere CSS can, and everything that refers to it follows, e.g. a corner radius:

\`\`\`css
.nb-theme-default {
  --border-radius: 0.5rem;
}
\`\`\`

Variables that refer to other ones follow them too: the semi-round shapes above are three times \`--border-radius\`, so
they round off with it. The [Theme Editor](theme/theme-editor) works this way, and exports a theme's changes as CSS.`,title:`Change them at run time`,fragment:`change-them-at-run-time`},{source:`## Related Articles

- [Use Theme Variables](theme/customization/use-theme-variables)
- [Create Custom Theme](theme/customization/create-custom-theme)
- [Multiple Runtime Themes](theme/customization/enable-multiple-runtime-themes)`,title:`Related Articles`,fragment:`related-articles`}];var s=class n{constructor(){this.frame=u;this.sections0=d}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-theme-customization-css-custom-properties-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,a){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,a.frame),iC(),wv(`sections`,a.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{s as default};