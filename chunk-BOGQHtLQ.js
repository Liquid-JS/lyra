import{t as u}from"./chunk-DivhLzFT.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-KN54QSWY.js";var g={type:`page`,name:`Create Lyra Page`,slag:`guides_create-lyra-page`,description:`# Create Lyra Page

A page with a sticky header and a sidebar:

\`\`\`ts
import { Component } from '@angular/core';
import {
  NbButtonComponent,
  NbLayoutColumnComponent,
  NbLayoutComponent,
  NbLayoutHeaderComponent,
  NbSidebarComponent,
} from '@liquid-js/lyr-core';

@Component({
  selector: 'app-some-page',
  imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbSidebarComponent, NbButtonComponent],
  template: \`
    <nb-layout>
      <nb-layout-header fixed>Company Name</nb-layout-header>

      <nb-sidebar>Sidebar Content</nb-sidebar>

      <nb-layout-column>
        Page Content <button nbButton>Hello World</button>
      </nb-layout-column>
    </nb-layout>
  \`,
})
export class SomePageComponent {}
\`\`\`

The application providers need \`provideRouter(routes)\` next to \`provideNbTheme()\`, and \`provideNbSidebar()\` for the
sidebar, which it controls.

![image](assets/images/articles/sample-page.png)

<div class="note note-info">
  <div class="note-title">Adding into existing page</div>
  <div class="note-body">
    <code>&lt;nb-layout&gt;&lt;/nb-layout&gt;</code> is the required root of every Lyra page: place an existing page's content inside it.
  </div>
</div>

The page's own styles go in its component, where Angular keeps them to the page. Lyra's components use short class
names inside them, e.g. \`title\`, \`header\` or \`page\`, so a global class of the app's own with such a name, in
\`styles.scss\`, reaches into them too: give the app's global classes a prefix of its own, e.g. \`app-page\`.

For a page that adapts from a laptop to a phone, with tabs in the header and a tab bar along the bottom, see the
[Layout](components/global/layout) component's Adaptive example.

## Related Articles

- [NbLayout, NbLayoutColumn, NbLayoutHeader, NbLayoutFooter](components/global/layout)
- [Design System Intro](/theme/design-system/design-system-intro)
- [Design System Rules](theme/design-system/design-system-theme)
- [Enabling Customizable Themes](theme/customization/enable-customizable-theme)
- [Deploying to production server](docs/guides/server-deployment)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var c=[{source:`# Create Lyra Page

A page with a sticky header and a sidebar:

\`\`\`ts
import { Component } from '@angular/core';
import {
  NbButtonComponent,
  NbLayoutColumnComponent,
  NbLayoutComponent,
  NbLayoutHeaderComponent,
  NbSidebarComponent,
} from '@liquid-js/lyr-core';

@Component({
  selector: 'app-some-page',
  imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbSidebarComponent, NbButtonComponent],
  template: \`
    <nb-layout>
      <nb-layout-header fixed>Company Name</nb-layout-header>

      <nb-sidebar>Sidebar Content</nb-sidebar>

      <nb-layout-column>
        Page Content <button nbButton>Hello World</button>
      </nb-layout-column>
    </nb-layout>
  \`,
})
export class SomePageComponent {}
\`\`\`

The application providers need \`provideRouter(routes)\` next to \`provideNbTheme()\`, and \`provideNbSidebar()\` for the
sidebar, which it controls.

![image](assets/images/articles/sample-page.png)

<div class="note note-info">
  <div class="note-title">Adding into existing page</div>
  <div class="note-body">
    <code>&lt;nb-layout&gt;&lt;/nb-layout&gt;</code> is the required root of every Lyra page: place an existing page's content inside it.
  </div>
</div>

The page's own styles go in its component, where Angular keeps them to the page. Lyra's components use short class
names inside them, e.g. \`title\`, \`header\` or \`page\`, so a global class of the app's own with such a name, in
\`styles.scss\`, reaches into them too: give the app's global classes a prefix of its own, e.g. \`app-page\`.

For a page that adapts from a laptop to a phone, with tabs in the header and a tab bar along the bottom, see the
[Layout](components/global/layout) component's Adaptive example.`,title:`Create Lyra Page`,fragment:`create-lyra-page`},{source:`## Related Articles

- [NbLayout, NbLayoutColumn, NbLayoutHeader, NbLayoutFooter](components/global/layout)
- [Design System Intro](/theme/design-system/design-system-intro)
- [Design System Rules](theme/design-system/design-system-theme)
- [Enabling Customizable Themes](theme/customization/enable-customizable-theme)
- [Deploying to production server](docs/guides/server-deployment)`,title:`Related Articles`,fragment:`related-articles`}];var t=class o{constructor(){this.frame=g;this.sections0=c}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=Y_({type:o,selectors:[[`ngd-docs-guides-create-lyra-page-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,a){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,a.frame),iC(),wv(`sections`,a.sections0))},dependencies:[Q,u],encapsulation:2})}};export{t as default};