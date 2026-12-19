# Create Lyra Page

A page with a sticky header and a sidebar:

```ts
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
  template: `
    <nb-layout>
      <nb-layout-header fixed>Company Name</nb-layout-header>

      <nb-sidebar>Sidebar Content</nb-sidebar>

      <nb-layout-column>
        Page Content <button nbButton>Hello World</button>
      </nb-layout-column>
    </nb-layout>
  `,
})
export class SomePageComponent {}
```

The application providers need `provideRouter(routes)` next to `provideNbTheme()`, and `provideNbSidebar()` for the
sidebar, which it controls.

![image](assets/images/articles/sample-page.png)

<div class="note note-info">
  <div class="note-title">Adding into existing page</div>
  <div class="note-body">
    <code>&lt;nb-layout&gt;&lt;/nb-layout&gt;</code> is the required root of every Lyra page: place an existing page's content inside it.
  </div>
</div>

The page's own styles go in its component, where Angular keeps them to the page. Lyra's components use short class
names inside them, e.g. `title`, `header` or `page`, so a global class of the app's own with such a name, in
`styles.scss`, reaches into them too: give the app's global classes a prefix of its own, e.g. `app-page`.

For a page that adapts from a laptop to a phone, with tabs in the header and a tab bar along the bottom, see the
[Layout](https://liquid-js.github.io/lyra/components/global/layout.md) component's Adaptive example.

* * *

## Related Articles

-   [NbLayout, NbLayoutColumn, NbLayoutHeader, NbLayoutFooter](https://liquid-js.github.io/lyra/components/global/layout.md)
-   [Design System Intro](https://liquid-js.github.io/lyra/theme/design-system/design-system-intro.md)
-   [Design System Rules](https://liquid-js.github.io/lyra/theme/design-system/design-system-theme.md)
-   [Enabling Customizable Themes](https://liquid-js.github.io/lyra/theme/customization/enable-customizable-theme.md)
-   [Deploying to production server](https://liquid-js.github.io/lyra/docs/guides/server-deployment.md)

This page on the web: https://liquid-js.github.io/lyra/docs/guides/create-lyra-page/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
