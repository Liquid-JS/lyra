import{t as u}from"./chunk-nt2aHXMw.js";import"./chunk-B_-neZwf.js";import"./chunk-C_k_DqhE.js";import"./chunk-Bb_cr59a.js";import"./chunk-BVuTp-8N.js";import"./chunk-Cr9yl_r9.js";import{t as Q}from"./chunk-3qkw5Z3l.js";import"./chunk-DCr8IEQj.js";import"./chunk-CB9iAwWT.js";import"./chunk-D6qyS8gh.js";import"./chunk-BGayqx7o.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-E4ET6HKP.js";var p={type:`page`,name:`Typography`,slag:`design-system_typography`,description:"# Lyra Typography\n\nTypography is part of the design system: fonts, text colours and text styles are theme variables.\n\n## Font Family\n\n-   **font-family-primary** - all text on the page\n-   **font-family-secondary** - headings (`<h1>` to `<h6>`) and the display style\n-   **font-family-mono** - code (`<code>`, `<kbd>`, `<samp>`, `<pre>`), and text that reads like it, e.g. an asset tag\n\nThe first two are `Inter, sans-serif` by default, the third the system's monospace font; load the fonts in your app, as\nLyra ships none.\n\n## Colors\n\nText colours are theme variables, each also a CSS class:\n\n-   **text-basic-color** (`.text-basic`) - main text colour, on basic backgrounds: cards, sidebars, headers\n-   **text-heading-color** - headings (`<h1>` to `<h6>`, `.h1` to `.h6`), the basic text colour unless a theme sets\n    its own\n-   **text-alternate-color** (`.text-alternate`) - on alternate backgrounds: coloured headers and sidebars\n-   **text-control-color** (`.text-control`) - on status backgrounds (`primary`, `success`, etc): filled buttons, selects\n-   **text-disabled-color** (`.text-disabled`) - disabled text\n-   **text-hint-color** (`.text-hint`) - secondary text: captions, placeholders\n-   **text-label-color** - labels (`.label`, and `nbLabel`'s), the hint colour unless a theme sets its own\n-   **text-primary-color**, **text-success-color**, **text-info-color**, **text-warning-color**,\n    **text-danger-color** (`.text-primary` to `.text-danger`) - text in a status's colour\n\n## Text Styles\n\nThere are 16 text styles, each a combination of `font-size`, `font-weight`, `line-height` and `font-family`:\n\n-   **display** style, larger than the headings, e.g. a landing page's title: its variables, `text-display-*`, in your\n    own CSS\n-   **6 heading** styles, used by `<h1>`-`<h6>`, also available as `.h1` to `.h6`\n-   **2 subtitle** styles, the text of most controls (inputs, menus, etc), `.subtitle` and `.subtitle-2`\n-   **2 paragraph** styles for regular text and `<p>`, `.paragraph` and `.paragraph-2`\n-   **2 caption** styles for smaller text like tooltips and input captions, `.caption` and `.caption-2`\n-   **label** style, used by `<label>`, `.label`\n-   **code** style, in the third typeface, used by `<pre>`, also available as `.code`, e.g. for times in a mono face;\n    `<code>`, `<kbd>` and `<samp>` take its font in their text's size\n-   **button** text style, used by buttons\n\nThe classes are global, as are the text colours' above: a class of your app's own with one of their names, e.g.\n`.label` for a chart's labels, takes that style too, so name yours apart, e.g. `.note-label`.\n\n## Apply text styles classes and properties\n\n```html\n<input type=\"email\" name=\"email\" />\n<span class=\"caption-2 text-hint\">Work email address</span>\n```\n\nIn Sass, read the variables with `nb-theme()`:\n\n```scss\n.my-text {\n  font-family: nb-theme(font-family-primary);\n  color: nb-theme(text-basic-color);\n}\n```\n\nIn CSS, read them as custom properties, e.g. the display style:\n\n```css\n.hero-title {\n  font-family: var(--text-display-font-family);\n  font-size: var(--text-display-font-size);\n  font-weight: var(--text-display-font-weight);\n  line-height: var(--text-display-line-height);\n}\n```\n\n## Customize Typography styles\n\nEvery text style and colour is a [theme](theme/design-system/design-system-theme) variable, so a custom theme changes\nthem, e.g. the caption style:\n\n```scss\ntext-caption-font-family: font-family-primary,\ntext-caption-font-size: 0.75rem,\ntext-caption-font-weight: 400,\ntext-caption-line-height: 1rem,\n```\n\nThe typography variables are listed on the [Default Theme Variables](theme/built-in-themes/default-theme) page.\n\n### Which components use which style\n\nThe components' text follows the text styles, so a type scale of your own, e.g. a desktop app's smaller, regular-weight\ntext, is a few variables, not one per component:\n\n-   **subtitle**: medium and large fields, selects and options, card and accordion headers, calendars\n-   **subtitle-2**: menus, list item titles, medium and small checkboxes, radios and toggles, small fields and selects\n-   **paragraph**: page text, cards, lists, popovers, the header, footer and sidebar, tab panels\n-   **paragraph-2**: list item descriptions, breadcrumbs, pagination, notifications\n-   **caption** and **caption-2**: tooltips, validation messages, slider labels, the tiny sizes of controls\n-   **button**: buttons and button groups, by size (`text-button-medium-font-size`), and their weight\n    (`text-button-font-weight`)\n\nE.g. 13px text of regular weight in the medium controls, menus and lists:\n\n```scss\ntext-paragraph-font-size: 0.8125rem,\ntext-subtitle-font-size: 0.8125rem,\ntext-subtitle-font-weight: 400,\ntext-subtitle-2-font-weight: 400,\ntext-button-medium-font-size: 0.8125rem,\ntext-button-font-weight: 400,\n```\n\nA component's page lists its own variables and the style each follows, to change one component alone. To make the\nwhole interface smaller or larger, spacing too, change the root font size, as Lyra's sizes are in `rem`:\n`html { font-size: 87.5%; }` keeps it relative to the size the user chose in their browser.\n\n## Related Articles\n\n-   [Enable Theme Customization](theme/customization/enable-customizable-theme)\n-   [Create Custom Theme](theme/customization/create-custom-theme)\n-   [Default Theme Variables](theme/built-in-themes/default-theme)\n-   [Use Theme Variables](theme/customization/use-theme-variables)",toc:{selector:`.ngd-section-title`,title:`Overview`}};var d=[{source:"# Lyra Typography\n\nTypography is part of the design system: fonts, text colours and text styles are theme variables.\n\n## Font Family\n\n-   **font-family-primary** - all text on the page\n-   **font-family-secondary** - headings (`<h1>` to `<h6>`) and the display style\n-   **font-family-mono** - code (`<code>`, `<kbd>`, `<samp>`, `<pre>`), and text that reads like it, e.g. an asset tag\n\nThe first two are `Inter, sans-serif` by default, the third the system's monospace font; load the fonts in your app, as\nLyra ships none.",title:`Lyra Typography`,fragment:`lyra-typography`},{source:"## Colors\n\nText colours are theme variables, each also a CSS class:\n\n-   **text-basic-color** (`.text-basic`) - main text colour, on basic backgrounds: cards, sidebars, headers\n-   **text-heading-color** - headings (`<h1>` to `<h6>`, `.h1` to `.h6`), the basic text colour unless a theme sets\n    its own\n-   **text-alternate-color** (`.text-alternate`) - on alternate backgrounds: coloured headers and sidebars\n-   **text-control-color** (`.text-control`) - on status backgrounds (`primary`, `success`, etc): filled buttons, selects\n-   **text-disabled-color** (`.text-disabled`) - disabled text\n-   **text-hint-color** (`.text-hint`) - secondary text: captions, placeholders\n-   **text-label-color** - labels (`.label`, and `nbLabel`'s), the hint colour unless a theme sets its own\n-   **text-primary-color**, **text-success-color**, **text-info-color**, **text-warning-color**,\n    **text-danger-color** (`.text-primary` to `.text-danger`) - text in a status's colour",title:`Colors`,fragment:`colors`},{source:"## Text Styles\n\nThere are 16 text styles, each a combination of `font-size`, `font-weight`, `line-height` and `font-family`:\n\n-   **display** style, larger than the headings, e.g. a landing page's title: its variables, `text-display-*`, in your\n    own CSS\n-   **6 heading** styles, used by `<h1>`-`<h6>`, also available as `.h1` to `.h6`\n-   **2 subtitle** styles, the text of most controls (inputs, menus, etc), `.subtitle` and `.subtitle-2`\n-   **2 paragraph** styles for regular text and `<p>`, `.paragraph` and `.paragraph-2`\n-   **2 caption** styles for smaller text like tooltips and input captions, `.caption` and `.caption-2`\n-   **label** style, used by `<label>`, `.label`\n-   **code** style, in the third typeface, used by `<pre>`, also available as `.code`, e.g. for times in a mono face;\n    `<code>`, `<kbd>` and `<samp>` take its font in their text's size\n-   **button** text style, used by buttons\n\nThe classes are global, as are the text colours' above: a class of your app's own with one of their names, e.g.\n`.label` for a chart's labels, takes that style too, so name yours apart, e.g. `.note-label`.",title:`Text Styles`,fragment:`text-styles`},{source:`## Apply text styles classes and properties

\`\`\`html
<input type="email" name="email" />
<span class="caption-2 text-hint">Work email address</span>
\`\`\`

In Sass, read the variables with \`nb-theme()\`:

\`\`\`scss
.my-text {
  font-family: nb-theme(font-family-primary);
  color: nb-theme(text-basic-color);
}
\`\`\`

In CSS, read them as custom properties, e.g. the display style:

\`\`\`css
.hero-title {
  font-family: var(--text-display-font-family);
  font-size: var(--text-display-font-size);
  font-weight: var(--text-display-font-weight);
  line-height: var(--text-display-line-height);
}
\`\`\``,title:`Apply text styles classes and properties`,fragment:`apply-text-styles-classes-and-properties`},{source:`## Customize Typography styles

Every text style and colour is a [theme](theme/design-system/design-system-theme) variable, so a custom theme changes
them, e.g. the caption style:

\`\`\`scss
text-caption-font-family: font-family-primary,
text-caption-font-size: 0.75rem,
text-caption-font-weight: 400,
text-caption-line-height: 1rem,
\`\`\`

The typography variables are listed on the [Default Theme Variables](theme/built-in-themes/default-theme) page.

### Which components use which style

The components' text follows the text styles, so a type scale of your own, e.g. a desktop app's smaller, regular-weight
text, is a few variables, not one per component:

-   **subtitle**: medium and large fields, selects and options, card and accordion headers, calendars
-   **subtitle-2**: menus, list item titles, medium and small checkboxes, radios and toggles, small fields and selects
-   **paragraph**: page text, cards, lists, popovers, the header, footer and sidebar, tab panels
-   **paragraph-2**: list item descriptions, breadcrumbs, pagination, notifications
-   **caption** and **caption-2**: tooltips, validation messages, slider labels, the tiny sizes of controls
-   **button**: buttons and button groups, by size (\`text-button-medium-font-size\`), and their weight
    (\`text-button-font-weight\`)

E.g. 13px text of regular weight in the medium controls, menus and lists:

\`\`\`scss
text-paragraph-font-size: 0.8125rem,
text-subtitle-font-size: 0.8125rem,
text-subtitle-font-weight: 400,
text-subtitle-2-font-weight: 400,
text-button-medium-font-size: 0.8125rem,
text-button-font-weight: 400,
\`\`\`

A component's page lists its own variables and the style each follows, to change one component alone. To make the
whole interface smaller or larger, spacing too, change the root font size, as Lyra's sizes are in \`rem\`:
\`html { font-size: 87.5%; }\` keeps it relative to the size the user chose in their browser.`,title:`Customize Typography styles`,fragment:`customize-typography-styles`},{source:`## Related Articles

-   [Enable Theme Customization](theme/customization/enable-customizable-theme)
-   [Create Custom Theme](theme/customization/create-custom-theme)
-   [Default Theme Variables](theme/built-in-themes/default-theme)
-   [Use Theme Variables](theme/customization/use-theme-variables)`,title:`Related Articles`,fragment:`related-articles`}];var n=class a{constructor(){this.frame=p;this.sections0=d}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iM({type:a,selectors:[[`ngd-theme-design-system-typography-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,s){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,s.frame),gC(),Rv(`sections`,s.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};