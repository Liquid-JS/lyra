import{t as u$1}from"./chunk-d4bioLBY.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import{To as kd,Ui as Ov,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";var c={type:`page`,name:`Native apps`,slag:`guides_native-apps`,description:`# Native Apps

A Lyra app runs as a native app in a web view, with [Capacitor](https://capacitorjs.com) or
[Cordova](https://cordova.apache.org) on phones, and [Tauri](https://tauri.app) or [Electron](https://www.electronjs.org)
on desktops. Build it with \`ng build\` and point the wrapper at the build's \`browser\` folder. What follows is what each
of them needs beyond that.

A wrapper makes a Lyra app installable; it doesn't make it look or behave like the platform's own apps.
[Platform looks](docs/guides/platform-looks) draw Lyra's components in each platform's style, and say
[what they aren't](docs/guides/platform-looks#what-a-look-isn-t).

## Phones: Capacitor and Cordova

### The notch and the home bar

On iOS the app draws under the status bar and the home bar when its viewport has \`viewport-fit=cover\`, which
\`ng add @liquid-js/lyra\` adds to \`index.html\`. A fixed header, a fixed footer, an open drawer and a sheet then keep their
content clear of them, their own padding sharing the space; see [Layout](components/global/layout). A page without a
header starts below the status bar, and a header holding only an \`nb-page-header-outlet\` draws no bar on a page without
an \`nb-page-header\`, e.g. a root page, so the page needs no spacer of its own.

### The back button

Android's back button goes back a page, and leaves the app on its first one; with Capacitor, that takes
[\`@capacitor/app\`](https://capacitorjs.com/docs/apis/app), and without it back leaves the app at once. An open sheet,
drawer, popover or menu should close first, as Escape closes it on a desktop; \`NbEscapeStack.closeTop()\` closes the one
on top, and tells whether there was one:

\`\`\`ts
import { inject } from '@angular/core';
import { App } from '@capacitor/app';
import { NbEscapeStack } from '@liquid-js/lyr-core';

const escapeStack = inject(NbEscapeStack);

void App.addListener('backButton', ({ canGoBack }) => {
  if (!escapeStack.closeTop()) {
    canGoBack ? history.back() : void App.exitApp();
  }
});
\`\`\`

In Cordova, listen to the document's \`backbutton\` event, and leave the app with \`navigator.app.exitApp()\`.

A dialog or sheet stays open as its page changes unless it closes on navigation; in an app, where going back is a
navigation, close them all that way with \`provideNbDialog({ closeOnNavigation: true })\`.

On Android, a swipe in from either edge of the screen is the system's back gesture, so a sidebar's \`swipeToOpen\` doesn't
open it there; keep a button that opens it.

### The keyboard

Android makes the web view shorter while the keyboard shows, so a fixed footer sits on top of the keyboard. iOS slides
the page up instead, and a fixed header can leave the screen. Capacitor's
[Keyboard plugin](https://capacitorjs.com/docs/apis/keyboard) chooses how the web view makes room for it, with e.g.
\`"Keyboard": { "resize": "native" }\` in \`capacitor.config\`'s \`plugins\`. Capacitor 9's iOS project shows the web view
with SwiftUI, which sizes it instead: in \`ios/App/App/App.swift\`, change \`.ignoresSafeArea()\` to
\`.ignoresSafeArea(.container)\`, so the web view still reaches under the status bar and the home bar, and gets shorter
as the keyboard shows, as on Android; the header then stays. The plugin's \`keyboardWillShow\` and \`keyboardWillHide\`
events let an app hide a fixed footer while the keyboard shows.

Lyra's fields have at least 16px text on iOS, which would otherwise zoom into a field as it takes the focus.

### Pressed states

A button, a list item or another control shows its pressed state as a finger touches it on iOS: Safari shows \`:active\`
on touch only with a touch listener around it, which \`provideNbTheme()\` adds to the document. On Android, Chrome shows
it once the touch has lasted long enough not to start a scroll, or as a quick tap ends, as Android's own controls do.

### Signing in

An OAuth2 provider's sign-in page opens in the system browser, and comes back through a link that opens the app; see
[the OAuth2 strategy](extras/auth/nboauth2authstrategy) and its \`authorize.open\` option. \`window.open\` returns \`null\` in an iOS app, so a sign-in in a
popup doesn't work there.

### Storage, fonts and offline

The app's pages come from a scheme of the wrapper's own, e.g. \`capacitor://localhost\` on iOS, and cookies don't last
there; keep state in [stored state](docs/guides/stored-state) or \`localStorage\`.

Lyra ships no fonts, and the default theme's Inter usually loads from Google Fonts. An app that works offline bundles it
instead, e.g. with [\`@fontsource-variable/inter\`](https://fontsource.org/fonts/inter).

A wrapped app's files come with it, so its lazy routes and Lyra's icons, each loaded the first time it's needed, load
offline too. The same app served from the web loads them from its server: to work offline there, it needs a service
worker that fetches them ahead, as Angular's does with its default \`ngsw-config.json\`, which prefetches the app's
scripts. Without one, bundle the icons the app uses, as [How the icons load](docs/guides/custom-icons#how-the-icons-load)
shows, and preload the routes with \`withPreloading(PreloadAllModules)\`; a reload offline still fails then.

## Desktops: Tauri and Electron

### Electron's pages

The build's \`index.html\` loads its scripts from \`/\`, which \`file://\` doesn't have. Serve the build from a scheme of the
app's own, which also sends \`index.html\` for the app's routes:

\`\`\`js
const { app, BrowserWindow, net, protocol } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const root = path.join(__dirname, 'dist/my-app/browser');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

app.whenReady().then(() => {
  protocol.handle('app', (request) => {
    const file = path.join(root, path.normalize(decodeURIComponent(new URL(request.url).pathname)));
    const found = file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile();
    return net.fetch(pathToFileURL(found ? file : path.join(root, 'index.html')).toString());
  });
  void new BrowserWindow({ width: 1100, height: 760 }).loadURL('app://app/');
});
\`\`\`

Tauri serves its pages from its own scheme already.

### A header in the title bar

A desktop app often draws its header where the title bar would be, the window's controls over it. With Electron's
\`titleBarStyle: 'hidden'\` and \`titleBarOverlay\`, and in an installed web app with the window controls overlay, the
header's content starts beside the controls, and its bar moves the window, as a title bar does.

A Mac app's sidebar usually runs up to the top, under the controls, with the toolbar beside it: that's a \`subheader\`.
Its bar and the sidebar's \`nb-sidebar-header\` then move the window, and the subheader ends beside the controls at the
window's end, e.g. on Windows. Give the sidebar a header, at least as tall as the controls, so its menu starts below
them.

Each page's title and actions go in that toolbar with an \`nb-page-header\` in the page and an \`nb-page-header-outlet\` in
the subheader; see the Layout page.

Tauri's \`"titleBarStyle": "Overlay"\` doesn't tell the page where the controls are; set the title bar's area beside them,
as \`env(titlebar-area-*)\` would, e.g. for macOS's controls:

\`\`\`css
nb-layout {
  --nb-titlebar-area-x: 78px;
}
\`\`\`

and let the header's bar move the window, with the \`core:window:allow-start-dragging\` permission:

\`\`\`ts
import { getCurrentWindow } from '@tauri-apps/api/window';

document.querySelector('nb-layout-header > nav')?.addEventListener('mousedown', (event) => {
  const target = event.target as Element;
  if (event.button === 0 && !target.closest('a, button, input, select, textarea, label, [role], [tabindex]')) {
    void getCurrentWindow().startDragging();
  }
});
\`\`\`

A bar of the app's own, rather than the layout's header, needs the same: give it \`app-region: drag\`, and its links,
buttons and fields \`app-region: no-drag\`, or in Tauri call \`startDragging()\` from it as above.

In Electron on Windows and Linux, \`titleBarOverlay\` draws the window's controls in the colours it's given; when the
app changes its theme, e.g. as \`NbThemeService\`'s \`theme\` signal changes, give them the new header's colours with the
window's \`setTitleBarOverlay()\`.

### Sign-in and links

In Tauri, \`window.open\` returns \`null\` and a link with \`target="_blank"\` does nothing; open sign-in pages and outside
links with its [opener plugin](https://v2.tauri.app/plugin/opener/). In Electron, both open a new window of the app,
which \`webContents.setWindowOpenHandler\` can send to the system browser instead.

### Notifications

The web's \`Notification\` works in Electron's pages, and in Tauri's with its
[notification plugin](https://v2.tauri.app/plugin/notification/). macOS shows an app's notifications only once the app
is signed: it refuses an ad hoc signed build without asking. On Windows, an Electron app needs an App User Model ID; see
Electron's [notifications](https://www.electronjs.org/docs/latest/tutorial/notifications).

### Service workers

A service worker doesn't register from Electron's scheme, and Angular's \`provideServiceWorker()\` logs an error there;
enable it only on the web, e.g. with \`enabled: globalThis.location?.protocol === 'https:'\`. An iOS app's web view has
no service workers, and Angular leaves it out quietly.

## Pages and their header

Each platform moves between pages its own way. \`withNbPageTransitions\` in the router's features animates the pages, and
the theme's \`page-transition-*\` variables give each platform its motion, e.g. in the theme the app loads there or on
\`nb-layout\`. These come close to what each platform does:

| Platform | \`page-transition\` | Its variables                                                                                      |
| -------- | ----------------- | -------------------------------------------------------------------------------------------------- |
| iOS      | \`slide\`           | \`duration\` 350ms, \`easing\` \`cubic-bezier(0.25, 1, 0.5, 1)\`, \`slide-parallax\` 30%, \`slide-shade\` 3% |
| Android  | \`slide\`           | \`duration\` 450ms, \`slide-offset\` 96px, \`slide-parallax\` 96px, \`slide-opacity\` 0, \`slide-shade\` 0%  |
| GNOME    | \`slide\`           | \`duration\` 220ms, \`easing\` \`cubic-bezier(0.25, 1, 0.5, 1)\`, \`slide-parallax\` 0, \`slide-shade\` 7%   |
| KDE      | \`rise\`            | \`duration\` 200ms, \`easing\` \`cubic-bezier(0.33, 1, 0.68, 1)\`                                        |
| Windows  | \`zoom\`            | \`duration\` 250ms, \`easing\` \`cubic-bezier(0, 0, 0, 1)\`                                              |
| macOS    | \`none\`            |                                                                                                    |

\`\`\`css
nb-layout {
  --page-transition-duration: 450ms;
  --page-transition-slide-offset: 96px;
  --page-transition-slide-parallax: 96px;
  --page-transition-slide-opacity: 0;
  --page-transition-slide-shade: 0%;
}
\`\`\`

Tabs in a tab bar or a sidebar switch at once, as on every platform; with reduced motion, pages change at once too.
Where the next navigation starts before a transition plays, the browser skips it; in development, Angular's router
logs that as an \`AbortError\`, which production builds don't show. On a phone, content that runs off the screen while
a page comes in, e.g. an entrance animation from below, makes Chromium resize its viewport, which aborts the
transition: the router logs an \`InvalidStateError\`, "Viewport size changed". Clip such an animation to its page,
e.g. with \`overflow: clip\` on the element it moves in.

A page's title and actions go where the platform has them, a phone's navigation bar or a desktop app's toolbar, with an
\`nb-page-header\` in the page and an \`nb-page-header-outlet\` in the layout's header. A phone's bar centres its title,
\`page-header-title-text-align: center\`; a desktop toolbar keeps it at the start.

A page's view switcher, e.g. a segmented control, goes in the middle of the bar with \`*nbPageHeaderCenter\`. A macOS
toolbar centres it, as its centred items are, and so does a Windows title bar, as its content is. GNOME's header bar
and an iOS navigation bar, which centre the title, show it in the title's place, as AdwViewSwitcher and a title view
are; the title stays the page's heading for screen readers. GNOME's top-level sections stay a route tabset in the
header, which the look draws as its view switcher.

\`\`\`html
<nb-page-header>
  <h1 *nbPageHeaderTitle>Album</h1>
  <nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" [(value)]="view">
    <button nbButtonToggle value="photos">Photos</button>
    <button nbButtonToggle value="albums">Albums</button>
  </nb-button-group>
</nb-page-header>
\`\`\`

### A page's bottom toolbar

iOS toolbars, Material's bottom app bar and GNOME's bottom bars hold a page's actions under its content. Lyra has no
part for one yet: a named router outlet in the layout's footer shows each page's own, which its route gives beside the
page, and nothing on pages without one. The address stays the page's, e.g. \`/inbox\`.

\`\`\`html
<nb-layout>
  <nb-layout-column><router-outlet /></nb-layout-column>
  <nb-layout-footer fixed><router-outlet name="toolbar" /></nb-layout-footer>
</nb-layout>
\`\`\`

\`\`\`ts
export const routes: Routes = [
  {
    path: 'inbox',
    children: [
      { path: '', component: InboxComponent },
      { path: '', outlet: 'toolbar', component: InboxToolbarComponent },
    ],
  },
];
\`\`\`

### A banner

GNOME's banners (\`AdwBanner\`), Material's banners and KDE's inline messages at a page's top say something about the
whole app or page, e.g. that it's offline, with an action or two. That's an \`nb-alert\` across the page under its
header, with its icon, title and actions: the [Alert's Banner section](components/more/alert/overview#banner) shows the
markup and the few lines of CSS.

### A sheet's header bar

iOS sheets, GNOME's dialogs and Material's full-screen dialogs put Cancel, the title and the action in one bar at the
top. In a dialog, that's its card's header laid out as a row; a page header can't be used there, as it would take the
layout's header over:

\`\`\`html
<nb-card>
  <nb-card-header class="sheet-bar">
    <button nbButton ghost (click)="dialogRef.close()">Cancel</button>
    <h2>New event</h2>
    <button nbButton ghost status="primary" type="submit" form="event">Add</button>
  </nb-card-header>
  <nb-card-body>\u2026</nb-card-body>
</nb-card>
\`\`\`

\`\`\`css
.sheet-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.5rem;
}

.sheet-bar > :first-child {
  justify-self: start;
}

.sheet-bar > :last-child {
  justify-self: end;
}

.sheet-bar h2 {
  margin: 0;
  font: inherit;
  font-weight: 600;
}
\`\`\`

Material's full-screen dialog keeps its title at the start, after the close button, and its action at the end: there,
\`grid-template-columns: auto 1fr auto\`.

### A list beside its details

Mail, Settings and Files show a list with the open item's details beside it, and on a phone the list, then the item as
a page of its own: a split view, SwiftUI's \`NavigationSplitView\`, GNOME's \`AdwNavigationSplitView\`, Material's
list-detail layout or WinUI's list/details. In Lyra, that's a list whose rows link to a child route, with the child's outlet beside the list. A
row's \`nbListItemLink\` with \`aria-current\` shows the row as selected, in each look's own way:

\`\`\`ts
const routes: Routes = [{ path: 'mail', component: MailComponent, children: [{ path: ':id', component: MessageComponent }] }]
\`\`\`

\`\`\`html
<div class="split">
  <nb-list>
    @for (message of messages(); track message.id) {
      <nb-list-item>
        <nb-list-item-title>
          <a nbListItemLink [routerLink]="message.id" routerLinkActive ariaCurrentWhenActive="page">
            {{ message.subject }}
          </a>
          <nb-list-item-description>{{ message.from }}</nb-list-item-description>
        </nb-list-item-title>
      </nb-list-item>
    }
  </nb-list>
  <div class="details"><router-outlet /></div>
</div>
\`\`\`

On a narrow screen, the list shows until an item is open, then the item alone:

\`\`\`css
.split {
  display: grid;
  grid-template-columns: minmax(16rem, 1fr) 2fr;
}

@media (width < 40rem) {
  .split {
    grid-template-columns: 1fr;
  }

  .split:has(.details router-outlet + *) > nb-list {
    display: none;
  }

  .split:not(:has(.details router-outlet + *)) > .details {
    display: none;
  }
}
\`\`\`

## Related Articles

-   [Install Lyra](docs/guides/install-lyra)
-   [Server deployment](docs/guides/server-deployment)
-   [The OAuth2 strategy](extras/auth/nboauth2authstrategy)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# Native Apps

A Lyra app runs as a native app in a web view, with [Capacitor](https://capacitorjs.com) or
[Cordova](https://cordova.apache.org) on phones, and [Tauri](https://tauri.app) or [Electron](https://www.electronjs.org)
on desktops. Build it with \`ng build\` and point the wrapper at the build's \`browser\` folder. What follows is what each
of them needs beyond that.

A wrapper makes a Lyra app installable; it doesn't make it look or behave like the platform's own apps.
[Platform looks](docs/guides/platform-looks) draw Lyra's components in each platform's style, and say
[what they aren't](docs/guides/platform-looks#what-a-look-isn-t).`,title:`Native Apps`,fragment:`native-apps`},{source:`## Phones: Capacitor and Cordova

### The notch and the home bar

On iOS the app draws under the status bar and the home bar when its viewport has \`viewport-fit=cover\`, which
\`ng add @liquid-js/lyra\` adds to \`index.html\`. A fixed header, a fixed footer, an open drawer and a sheet then keep their
content clear of them, their own padding sharing the space; see [Layout](components/global/layout). A page without a
header starts below the status bar, and a header holding only an \`nb-page-header-outlet\` draws no bar on a page without
an \`nb-page-header\`, e.g. a root page, so the page needs no spacer of its own.

### The back button

Android's back button goes back a page, and leaves the app on its first one; with Capacitor, that takes
[\`@capacitor/app\`](https://capacitorjs.com/docs/apis/app), and without it back leaves the app at once. An open sheet,
drawer, popover or menu should close first, as Escape closes it on a desktop; \`NbEscapeStack.closeTop()\` closes the one
on top, and tells whether there was one:

\`\`\`ts
import { inject } from '@angular/core';
import { App } from '@capacitor/app';
import { NbEscapeStack } from '@liquid-js/lyr-core';

const escapeStack = inject(NbEscapeStack);

void App.addListener('backButton', ({ canGoBack }) => {
  if (!escapeStack.closeTop()) {
    canGoBack ? history.back() : void App.exitApp();
  }
});
\`\`\`

In Cordova, listen to the document's \`backbutton\` event, and leave the app with \`navigator.app.exitApp()\`.

A dialog or sheet stays open as its page changes unless it closes on navigation; in an app, where going back is a
navigation, close them all that way with \`provideNbDialog({ closeOnNavigation: true })\`.

On Android, a swipe in from either edge of the screen is the system's back gesture, so a sidebar's \`swipeToOpen\` doesn't
open it there; keep a button that opens it.

### The keyboard

Android makes the web view shorter while the keyboard shows, so a fixed footer sits on top of the keyboard. iOS slides
the page up instead, and a fixed header can leave the screen. Capacitor's
[Keyboard plugin](https://capacitorjs.com/docs/apis/keyboard) chooses how the web view makes room for it, with e.g.
\`"Keyboard": { "resize": "native" }\` in \`capacitor.config\`'s \`plugins\`. Capacitor 9's iOS project shows the web view
with SwiftUI, which sizes it instead: in \`ios/App/App/App.swift\`, change \`.ignoresSafeArea()\` to
\`.ignoresSafeArea(.container)\`, so the web view still reaches under the status bar and the home bar, and gets shorter
as the keyboard shows, as on Android; the header then stays. The plugin's \`keyboardWillShow\` and \`keyboardWillHide\`
events let an app hide a fixed footer while the keyboard shows.

Lyra's fields have at least 16px text on iOS, which would otherwise zoom into a field as it takes the focus.

### Pressed states

A button, a list item or another control shows its pressed state as a finger touches it on iOS: Safari shows \`:active\`
on touch only with a touch listener around it, which \`provideNbTheme()\` adds to the document. On Android, Chrome shows
it once the touch has lasted long enough not to start a scroll, or as a quick tap ends, as Android's own controls do.

### Signing in

An OAuth2 provider's sign-in page opens in the system browser, and comes back through a link that opens the app; see
[the OAuth2 strategy](extras/auth/nboauth2authstrategy) and its \`authorize.open\` option. \`window.open\` returns \`null\` in an iOS app, so a sign-in in a
popup doesn't work there.

### Storage, fonts and offline

The app's pages come from a scheme of the wrapper's own, e.g. \`capacitor://localhost\` on iOS, and cookies don't last
there; keep state in [stored state](docs/guides/stored-state) or \`localStorage\`.

Lyra ships no fonts, and the default theme's Inter usually loads from Google Fonts. An app that works offline bundles it
instead, e.g. with [\`@fontsource-variable/inter\`](https://fontsource.org/fonts/inter).

A wrapped app's files come with it, so its lazy routes and Lyra's icons, each loaded the first time it's needed, load
offline too. The same app served from the web loads them from its server: to work offline there, it needs a service
worker that fetches them ahead, as Angular's does with its default \`ngsw-config.json\`, which prefetches the app's
scripts. Without one, bundle the icons the app uses, as [How the icons load](docs/guides/custom-icons#how-the-icons-load)
shows, and preload the routes with \`withPreloading(PreloadAllModules)\`; a reload offline still fails then.`,title:`Phones: Capacitor and Cordova`,fragment:`phones-capacitor-and-cordova`},{source:`## Desktops: Tauri and Electron

### Electron's pages

The build's \`index.html\` loads its scripts from \`/\`, which \`file://\` doesn't have. Serve the build from a scheme of the
app's own, which also sends \`index.html\` for the app's routes:

\`\`\`js
const { app, BrowserWindow, net, protocol } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const root = path.join(__dirname, 'dist/my-app/browser');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

app.whenReady().then(() => {
  protocol.handle('app', (request) => {
    const file = path.join(root, path.normalize(decodeURIComponent(new URL(request.url).pathname)));
    const found = file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile();
    return net.fetch(pathToFileURL(found ? file : path.join(root, 'index.html')).toString());
  });
  void new BrowserWindow({ width: 1100, height: 760 }).loadURL('app://app/');
});
\`\`\`

Tauri serves its pages from its own scheme already.

### A header in the title bar

A desktop app often draws its header where the title bar would be, the window's controls over it. With Electron's
\`titleBarStyle: 'hidden'\` and \`titleBarOverlay\`, and in an installed web app with the window controls overlay, the
header's content starts beside the controls, and its bar moves the window, as a title bar does.

A Mac app's sidebar usually runs up to the top, under the controls, with the toolbar beside it: that's a \`subheader\`.
Its bar and the sidebar's \`nb-sidebar-header\` then move the window, and the subheader ends beside the controls at the
window's end, e.g. on Windows. Give the sidebar a header, at least as tall as the controls, so its menu starts below
them.

Each page's title and actions go in that toolbar with an \`nb-page-header\` in the page and an \`nb-page-header-outlet\` in
the subheader; see the Layout page.

Tauri's \`"titleBarStyle": "Overlay"\` doesn't tell the page where the controls are; set the title bar's area beside them,
as \`env(titlebar-area-*)\` would, e.g. for macOS's controls:

\`\`\`css
nb-layout {
  --nb-titlebar-area-x: 78px;
}
\`\`\`

and let the header's bar move the window, with the \`core:window:allow-start-dragging\` permission:

\`\`\`ts
import { getCurrentWindow } from '@tauri-apps/api/window';

document.querySelector('nb-layout-header > nav')?.addEventListener('mousedown', (event) => {
  const target = event.target as Element;
  if (event.button === 0 && !target.closest('a, button, input, select, textarea, label, [role], [tabindex]')) {
    void getCurrentWindow().startDragging();
  }
});
\`\`\`

A bar of the app's own, rather than the layout's header, needs the same: give it \`app-region: drag\`, and its links,
buttons and fields \`app-region: no-drag\`, or in Tauri call \`startDragging()\` from it as above.

In Electron on Windows and Linux, \`titleBarOverlay\` draws the window's controls in the colours it's given; when the
app changes its theme, e.g. as \`NbThemeService\`'s \`theme\` signal changes, give them the new header's colours with the
window's \`setTitleBarOverlay()\`.

### Sign-in and links

In Tauri, \`window.open\` returns \`null\` and a link with \`target="_blank"\` does nothing; open sign-in pages and outside
links with its [opener plugin](https://v2.tauri.app/plugin/opener/). In Electron, both open a new window of the app,
which \`webContents.setWindowOpenHandler\` can send to the system browser instead.

### Notifications

The web's \`Notification\` works in Electron's pages, and in Tauri's with its
[notification plugin](https://v2.tauri.app/plugin/notification/). macOS shows an app's notifications only once the app
is signed: it refuses an ad hoc signed build without asking. On Windows, an Electron app needs an App User Model ID; see
Electron's [notifications](https://www.electronjs.org/docs/latest/tutorial/notifications).

### Service workers

A service worker doesn't register from Electron's scheme, and Angular's \`provideServiceWorker()\` logs an error there;
enable it only on the web, e.g. with \`enabled: globalThis.location?.protocol === 'https:'\`. An iOS app's web view has
no service workers, and Angular leaves it out quietly.`,title:`Desktops: Tauri and Electron`,fragment:`desktops-tauri-and-electron`},{source:`## Pages and their header

Each platform moves between pages its own way. \`withNbPageTransitions\` in the router's features animates the pages, and
the theme's \`page-transition-*\` variables give each platform its motion, e.g. in the theme the app loads there or on
\`nb-layout\`. These come close to what each platform does:

| Platform | \`page-transition\` | Its variables                                                                                      |
| -------- | ----------------- | -------------------------------------------------------------------------------------------------- |
| iOS      | \`slide\`           | \`duration\` 350ms, \`easing\` \`cubic-bezier(0.25, 1, 0.5, 1)\`, \`slide-parallax\` 30%, \`slide-shade\` 3% |
| Android  | \`slide\`           | \`duration\` 450ms, \`slide-offset\` 96px, \`slide-parallax\` 96px, \`slide-opacity\` 0, \`slide-shade\` 0%  |
| GNOME    | \`slide\`           | \`duration\` 220ms, \`easing\` \`cubic-bezier(0.25, 1, 0.5, 1)\`, \`slide-parallax\` 0, \`slide-shade\` 7%   |
| KDE      | \`rise\`            | \`duration\` 200ms, \`easing\` \`cubic-bezier(0.33, 1, 0.68, 1)\`                                        |
| Windows  | \`zoom\`            | \`duration\` 250ms, \`easing\` \`cubic-bezier(0, 0, 0, 1)\`                                              |
| macOS    | \`none\`            |                                                                                                    |

\`\`\`css
nb-layout {
  --page-transition-duration: 450ms;
  --page-transition-slide-offset: 96px;
  --page-transition-slide-parallax: 96px;
  --page-transition-slide-opacity: 0;
  --page-transition-slide-shade: 0%;
}
\`\`\`

Tabs in a tab bar or a sidebar switch at once, as on every platform; with reduced motion, pages change at once too.
Where the next navigation starts before a transition plays, the browser skips it; in development, Angular's router
logs that as an \`AbortError\`, which production builds don't show. On a phone, content that runs off the screen while
a page comes in, e.g. an entrance animation from below, makes Chromium resize its viewport, which aborts the
transition: the router logs an \`InvalidStateError\`, "Viewport size changed". Clip such an animation to its page,
e.g. with \`overflow: clip\` on the element it moves in.

A page's title and actions go where the platform has them, a phone's navigation bar or a desktop app's toolbar, with an
\`nb-page-header\` in the page and an \`nb-page-header-outlet\` in the layout's header. A phone's bar centres its title,
\`page-header-title-text-align: center\`; a desktop toolbar keeps it at the start.

A page's view switcher, e.g. a segmented control, goes in the middle of the bar with \`*nbPageHeaderCenter\`. A macOS
toolbar centres it, as its centred items are, and so does a Windows title bar, as its content is. GNOME's header bar
and an iOS navigation bar, which centre the title, show it in the title's place, as AdwViewSwitcher and a title view
are; the title stays the page's heading for screen readers. GNOME's top-level sections stay a route tabset in the
header, which the look draws as its view switcher.

\`\`\`html
<nb-page-header>
  <h1 *nbPageHeaderTitle>Album</h1>
  <nb-button-group *nbPageHeaderCenter segmented size="small" aria-label="Show" [(value)]="view">
    <button nbButtonToggle value="photos">Photos</button>
    <button nbButtonToggle value="albums">Albums</button>
  </nb-button-group>
</nb-page-header>
\`\`\`

### A page's bottom toolbar

iOS toolbars, Material's bottom app bar and GNOME's bottom bars hold a page's actions under its content. Lyra has no
part for one yet: a named router outlet in the layout's footer shows each page's own, which its route gives beside the
page, and nothing on pages without one. The address stays the page's, e.g. \`/inbox\`.

\`\`\`html
<nb-layout>
  <nb-layout-column><router-outlet /></nb-layout-column>
  <nb-layout-footer fixed><router-outlet name="toolbar" /></nb-layout-footer>
</nb-layout>
\`\`\`

\`\`\`ts
export const routes: Routes = [
  {
    path: 'inbox',
    children: [
      { path: '', component: InboxComponent },
      { path: '', outlet: 'toolbar', component: InboxToolbarComponent },
    ],
  },
];
\`\`\`

### A banner

GNOME's banners (\`AdwBanner\`), Material's banners and KDE's inline messages at a page's top say something about the
whole app or page, e.g. that it's offline, with an action or two. That's an \`nb-alert\` across the page under its
header, with its icon, title and actions: the [Alert's Banner section](components/more/alert/overview#banner) shows the
markup and the few lines of CSS.

### A sheet's header bar

iOS sheets, GNOME's dialogs and Material's full-screen dialogs put Cancel, the title and the action in one bar at the
top. In a dialog, that's its card's header laid out as a row; a page header can't be used there, as it would take the
layout's header over:

\`\`\`html
<nb-card>
  <nb-card-header class="sheet-bar">
    <button nbButton ghost (click)="dialogRef.close()">Cancel</button>
    <h2>New event</h2>
    <button nbButton ghost status="primary" type="submit" form="event">Add</button>
  </nb-card-header>
  <nb-card-body>\u2026</nb-card-body>
</nb-card>
\`\`\`

\`\`\`css
.sheet-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.5rem;
}

.sheet-bar > :first-child {
  justify-self: start;
}

.sheet-bar > :last-child {
  justify-self: end;
}

.sheet-bar h2 {
  margin: 0;
  font: inherit;
  font-weight: 600;
}
\`\`\`

Material's full-screen dialog keeps its title at the start, after the close button, and its action at the end: there,
\`grid-template-columns: auto 1fr auto\`.

### A list beside its details

Mail, Settings and Files show a list with the open item's details beside it, and on a phone the list, then the item as
a page of its own: a split view, SwiftUI's \`NavigationSplitView\`, GNOME's \`AdwNavigationSplitView\`, Material's
list-detail layout or WinUI's list/details. In Lyra, that's a list whose rows link to a child route, with the child's outlet beside the list. A
row's \`nbListItemLink\` with \`aria-current\` shows the row as selected, in each look's own way:

\`\`\`ts
const routes: Routes = [{ path: 'mail', component: MailComponent, children: [{ path: ':id', component: MessageComponent }] }]
\`\`\`

\`\`\`html
<div class="split">
  <nb-list>
    @for (message of messages(); track message.id) {
      <nb-list-item>
        <nb-list-item-title>
          <a nbListItemLink [routerLink]="message.id" routerLinkActive ariaCurrentWhenActive="page">
            {{ message.subject }}
          </a>
          <nb-list-item-description>{{ message.from }}</nb-list-item-description>
        </nb-list-item-title>
      </nb-list-item>
    }
  </nb-list>
  <div class="details"><router-outlet /></div>
</div>
\`\`\`

On a narrow screen, the list shows until an item is open, then the item alone:

\`\`\`css
.split {
  display: grid;
  grid-template-columns: minmax(16rem, 1fr) 2fr;
}

@media (width < 40rem) {
  .split {
    grid-template-columns: 1fr;
  }

  .split:has(.details router-outlet + *) > nb-list {
    display: none;
  }

  .split:not(:has(.details router-outlet + *)) > .details {
    display: none;
  }
}
\`\`\`

## Related Articles

-   [Install Lyra](docs/guides/install-lyra)
-   [Server deployment](docs/guides/server-deployment)
-   [The OAuth2 strategy](extras/auth/nboauth2authstrategy)`,title:`Pages and their header`,fragment:`pages-and-their-header`}];var n=class a{constructor(){this.frame=c;this.sections0=u}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iM({type:a,selectors:[[`ngd-docs-guides-native-apps-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,o.frame),gC(),Rv(`sections`,o.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{n as default};