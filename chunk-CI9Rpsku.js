import{t as u}from"./chunk-DivhLzFT.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-KN54QSWY.js";var c={type:`page`,name:`Stored State`,slag:`guides_stored-state`,description:`# Stored State

\`declareStorage\` keeps an app's state, a cache or settings in IndexedDB, and in step across the app's tabs. Values are
whatever IndexedDB keeps (objects, arrays, \`Date\`s, \`Blob\`s), and a web worker can open the same database.

## Declare a storage

A storage has a name and a key map: an interface of its keys and their values. An app can have several, e.g. one for its
state and one for an API cache. The name is the IndexedDB database's, \`nb-storage-<name>\`.

\`\`\`ts
import { declareStorage } from '@liquid-js/lyr-core';

interface AppState {
  sidebarOpen: boolean;
  customThemes: ThemeDraft[];
  lastSearch?: string;
}

export const appState = declareStorage<AppState>('app-state', {
  defaults: { sidebarOpen: true, customThemes: [] },
});
\`\`\`

A key whose value can't be \`undefined\` needs a default, which its signal has until the stored value loads; optional keys
can do without.

Then provide it, in the app's providers or a lazy route's:

\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [appState.providers],
});
\`\`\`

## Read and write a key

\`signal(key)\` gives a key's value as a signal, in an injection context. Everything that asks for the key while it's in
use shares one signal, which is released once nothing holds it.

\`\`\`ts
@Component({
  template: \`
    @for (theme of themes(); track theme.name) {
      <p>{{ theme.name }}</p>
    }
  \`,
})
export class ThemeListComponent {
  readonly themes = appState.signal('customThemes');

  save(draft: ThemeDraft) {
    void this.themes.update((themes) => [...themes, draft]);
  }
}
\`\`\`

The signal starts with the key's default and takes the stored value once it loads; \`loading()\` says whether it's still
loading, and \`loaded\` resolves with the value. \`set\` and \`update\` change the value at once and resolve once it's stored,
so \`error()\` holds the last failure, e.g. a full or unavailable IndexedDB. \`remove()\` gives the key its default again.

## The whole storage

\`inject(appState.token)\` gives the storage itself, typed by its key map: \`get\`, \`set\` and \`remove\` a key, list its
\`keys()\`, \`clear()\` it, or follow its \`changes\`, from this tab and the others.

\`\`\`ts
const storage = inject(appState.token);
const search = await storage.get('lastSearch');
storage.changes.subscribe((change) => console.log(change));
\`\`\`

## Other tabs

A change is stored first, then the other tabs hear of it over a \`BroadcastChannel\` and update their signals, without
writing it again. When two tabs change a key at once, the last write wins.

## Older stored values

What an older version of the app stored may not have the shape the current one expects. \`migrate\` turns it into the
current shape as it loads, e.g. adding fields a newer version has:

\`\`\`ts
export const appState = declareStorage<AppState>('app-state', {
  defaults: { sidebarOpen: true, customThemes: [] },
  migrate: {
    customThemes: (stored) => (stored as ThemeDraft[]).map((theme) => ({ radius: '0.25rem', ...theme })),
  },
});
\`\`\`

## On the server and in workers

On the server, stored signals work but nothing is kept: each request renders with the defaults, and a value set while
it renders lasts only in its signal. In a browser without IndexedDB, values are kept in memory for as long as the page
is open. \`backend\` swaps in another store.

A web worker reads and writes the same values with \`NbIndexedDbStore\`, which has no Angular dependency:

\`\`\`ts
import { NbIndexedDbStore } from '@liquid-js/lyr-core';

const store = new NbIndexedDbStore('app-state');
const themes = await store.get('customThemes');
\`\`\`

Open tabs hear of a worker's change when it posts it on the storage's channel, as the tabs do:

\`\`\`ts
await store.set('lastSearch', 'shoes');
new BroadcastChannel('nb-storage-app-state').postMessage({ key: 'lastSearch', value: 'shoes' });
\`\`\``,toc:{selector:`.ngd-section-title`,title:`Overview`}};var g=[{source:`# Stored State

\`declareStorage\` keeps an app's state, a cache or settings in IndexedDB, and in step across the app's tabs. Values are
whatever IndexedDB keeps (objects, arrays, \`Date\`s, \`Blob\`s), and a web worker can open the same database.

## Declare a storage

A storage has a name and a key map: an interface of its keys and their values. An app can have several, e.g. one for its
state and one for an API cache. The name is the IndexedDB database's, \`nb-storage-<name>\`.

\`\`\`ts
import { declareStorage } from '@liquid-js/lyr-core';

interface AppState {
  sidebarOpen: boolean;
  customThemes: ThemeDraft[];
  lastSearch?: string;
}

export const appState = declareStorage<AppState>('app-state', {
  defaults: { sidebarOpen: true, customThemes: [] },
});
\`\`\`

A key whose value can't be \`undefined\` needs a default, which its signal has until the stored value loads; optional keys
can do without.

Then provide it, in the app's providers or a lazy route's:

\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [appState.providers],
});
\`\`\`

## Read and write a key

\`signal(key)\` gives a key's value as a signal, in an injection context. Everything that asks for the key while it's in
use shares one signal, which is released once nothing holds it.

\`\`\`ts
@Component({
  template: \`
    @for (theme of themes(); track theme.name) {
      <p>{{ theme.name }}</p>
    }
  \`,
})
export class ThemeListComponent {
  readonly themes = appState.signal('customThemes');

  save(draft: ThemeDraft) {
    void this.themes.update((themes) => [...themes, draft]);
  }
}
\`\`\`

The signal starts with the key's default and takes the stored value once it loads; \`loading()\` says whether it's still
loading, and \`loaded\` resolves with the value. \`set\` and \`update\` change the value at once and resolve once it's stored,
so \`error()\` holds the last failure, e.g. a full or unavailable IndexedDB. \`remove()\` gives the key its default again.

## The whole storage

\`inject(appState.token)\` gives the storage itself, typed by its key map: \`get\`, \`set\` and \`remove\` a key, list its
\`keys()\`, \`clear()\` it, or follow its \`changes\`, from this tab and the others.

\`\`\`ts
const storage = inject(appState.token);
const search = await storage.get('lastSearch');
storage.changes.subscribe((change) => console.log(change));
\`\`\`

## Other tabs

A change is stored first, then the other tabs hear of it over a \`BroadcastChannel\` and update their signals, without
writing it again. When two tabs change a key at once, the last write wins.

## Older stored values

What an older version of the app stored may not have the shape the current one expects. \`migrate\` turns it into the
current shape as it loads, e.g. adding fields a newer version has:

\`\`\`ts
export const appState = declareStorage<AppState>('app-state', {
  defaults: { sidebarOpen: true, customThemes: [] },
  migrate: {
    customThemes: (stored) => (stored as ThemeDraft[]).map((theme) => ({ radius: '0.25rem', ...theme })),
  },
});
\`\`\`

## On the server and in workers

On the server, stored signals work but nothing is kept: each request renders with the defaults, and a value set while
it renders lasts only in its signal. In a browser without IndexedDB, values are kept in memory for as long as the page
is open. \`backend\` swaps in another store.

A web worker reads and writes the same values with \`NbIndexedDbStore\`, which has no Angular dependency:

\`\`\`ts
import { NbIndexedDbStore } from '@liquid-js/lyr-core';

const store = new NbIndexedDbStore('app-state');
const themes = await store.get('customThemes');
\`\`\`

Open tabs hear of a worker's change when it posts it on the storage's channel, as the tabs do:

\`\`\`ts
await store.set('lastSearch', 'shoes');
new BroadcastChannel('nb-storage-app-state').postMessage({ key: 'lastSearch', value: 'shoes' });
\`\`\``,title:`Stored State`,fragment:`stored-state`}];var n=class a{constructor(){this.frame=c;this.sections0=g}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=Y_({type:a,selectors:[[`ngd-docs-guides-stored-state-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,s){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,s.frame),iC(),wv(`sections`,s.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};