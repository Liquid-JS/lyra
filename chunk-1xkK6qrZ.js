import{t as u}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var h={type:`page`,name:`Register Icon Packs`,slag:`register-icon-packs`,description:`# Register Icon pack

\`<nb-icon>\` shows an \`icon="icon-name"\` from a \`pack="icon-pack"\`, or from the default pack without \`pack\`.

\`@liquid-js/lyr-core\` registers one pack, \`essentials\`: the icons its own components use, such as \`close-outline\`,
\`checkmark-outline\` and \`chevron-down-outline\`, the same as in Lyra's pack below. The components take theirs only from
\`essentials\`, so they look the same whatever the app's default pack is. Components of \`@liquid-js/lyr-extras\` and
\`@liquid-js/lyr-auth\` that show icons core's don't, such as the markdown editor's toolbar and the media players'
controls, add those to the pack when they're first created, so an app that doesn't show them doesn't load them.

To give the components icons of your own, replace some by name, or the whole pack, which then needs every icon core's
components use; the icons the other libraries' components add don't replace yours:

\`\`\`ts
import { provideNbSvgIcons } from '@liquid-js/lyr-core';

import close from './icons/close.svg' with { loader: 'text' };

providers: [provideNbSvgIcons('essentials', { 'close-outline': close })];
\`\`\`

\`NbIconLibraries.registerSvgPack('essentials', icons)\` replaces the whole pack.

## Lyra's icons

\`@liquid-js/lyr-icons\` provides Lyra's icon pack, \`icons\`: 465 SVG icons. Most come in a fill and an outline style
(\`star\`, \`star-outline\`); line icons with nothing to fill have only their outline name (\`menu-outline\`), and a few solid
ones only their fill name (\`qr-code\`). All of them are in the [icon browser](icons/browse-icons).

\`\`\`sh
npm i @liquid-js/lyr-icons
\`\`\`

Register the pack in the application's providers:

\`\`\`ts
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

bootstrapApplication(AppComponent, {
  providers: [provideNbTheme(), provideNbIcons()],
});
\`\`\`

It becomes the default pack, so an icon needs no \`pack\`:

\`\`\`html
<nb-icon icon="star" />
<nb-icon icon="star-outline" />
\`\`\`

The icons can animate: \`zoom\`, \`pulse\`, \`shake\` or \`flip\`, once, endlessly, or on hover. The animations stop for users
who ask their system for reduced motion.

\`\`\`html
<nb-icon icon="heart-outline" [options]="{ animation: { type: 'pulse', infinite: true, hover: false } }" />
\`\`\`

### How the icons load

\`provideNbIcons()\` keeps the icons out of the app's bundle: each is a file of its own, which the browser loads the first
time the icon is shown. A server-rendered or prerendered page comes with its icons, so they show at once and aren't
loaded again.

Icons that should show the moment the app starts, without a server-rendered page, can come with the bundle instead.
Each icon is exported as \`nbIcon\` and its name in PascalCase:

\`\`\`ts
import { nbIconMenuOutline } from '@liquid-js/lyr-icons';
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

providers: [provideNbIcons({ extra: { 'menu-outline': nbIconMenuOutline } })];
\`\`\`

An app that knows every icon name it uses can register just those, all in the bundle, and leave the others out:

\`\`\`ts
import { nbIconStar, nbIconStarOutline, provideNbIconSet } from '@liquid-js/lyr-icons';

providers: [provideNbIconSet({ star: nbIconStar, 'star-outline': nbIconStarOutline })];
\`\`\`

An icon that's left out renders nothing. \`provideNbIconSet(NB_ICONS)\` bundles them all. Such an app doesn't import
\`@liquid-js/lyr-icons/all\`, so its build makes no file for each icon.

## Your own icons

### In Lyra's pack

Icons of an app's own can join Lyra's pack, where they render, size and animate like its own. Draw them on a 24 \xD7 24
grid like the pack's, and import the SVG files as text:

\`\`\`ts
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

import glutenFree from './icons/gluten-free.svg' with { loader: 'text' };
import vegan from './icons/vegan.svg' with { loader: 'text' };

providers: [provideNbIcons({ extra: { vegan, 'gluten-free': glutenFree } })];
\`\`\`

\`\`\`html
<nb-icon icon="vegan" />
\`\`\`

The pack takes whole SVG files, or just the markup inside \`<svg>\`. A file drawn on another grid keeps its \`viewBox\`.
Declare the import's type once, e.g. in \`src/svg.d.ts\`:

\`\`\`ts
declare module '*.svg' {
  const content: string;
  export default content;
}
\`\`\`

To add icons later, e.g. in a lazy route, list \`provideNbSvgIcons\` after the pack's provider:

\`\`\`ts
import { provideNbSvgIcons } from '@liquid-js/lyr-core';

export const ROUTES: Routes = [{ path: '', providers: [provideNbSvgIcons('icons', { vegan })], children: [/* \u2026 */] }];
\`\`\`

\`NbIconLibraries.registerSvgIcons(pack, icons)\` does the same from code, for any registered SVG pack.

### A pack of their own

Icons can also be a pack of their own, whole SVGs by name:

\`\`\`ts
import { inject, provideEnvironmentInitializer } from '@angular/core';
import { NbIconLibraries } from '@liquid-js/lyr-core';

providers: [
  provideEnvironmentInitializer(() =>
    inject(NbIconLibraries).registerSvgPack('social-networks', {
      facebook: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"> \u2026 </svg>',
      twitter: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"> \u2026 </svg>',
    }),
  ),
];
\`\`\`

\`\`\`html
<nb-icon icon="facebook" pack="social-networks" />
\`\`\`

An icon can also load when it's first shown, from a module with it as the default export, e.g. one an app writes for
each icon:

\`\`\`ts
registerSvgPack('social-networks', {
  facebook: () => import('./icons/facebook'),
  twitter: () => import('./icons/twitter'),
});
\`\`\`

A pack's \`createIcon\` parameter makes icons of its markup some other way, e.g. wrapping it in an \`<svg>\` of the pack's
own, as Lyra's pack does; \`registerSvgIcons\` then adds markup the same way.

## 3rd-party/Custom CSS Pack

An icon font is registered as a font pack. Load its CSS (usually in \`angular.json\`), then register it:

\`\`\`ts
providers: [
  provideEnvironmentInitializer(() => {
    const iconLibraries = inject(NbIconLibraries);
    iconLibraries.registerFontPack('font-awesome', { iconClassPrefix: 'fa' });
    iconLibraries.setDefaultPack('font-awesome'); // optional: use it without \`pack\`
  }),
];
\`\`\`

\`iconClassPrefix\` is the class prefix the icons share, so an icon is named without it:

\`\`\`html
<nb-icon icon="star" pack="font-awesome" />
\`\`\`

The pack class (e.g. \`fas\` or \`far\` for Font Awesome) can be set for the whole pack:

\`\`\`ts
iconLibraries.registerFontPack('font-awesome', { packClass: 'far', iconClassPrefix: 'fa' });
\`\`\`

### Ligature font pack

\`registerFontPack\` supports fonts with ligatures, which render an icon from its name:

\`\`\`ts
iconLibraries.registerFontPack('material-icons', { ligature: true });
\`\`\`

## Related Articles

- [Icon browser](icons/browse-icons)
- [NbIconComponent](components/more/icon/overview)`,toc:{selector:`ngd-md-block h2`,title:`Overview`}};var m=[{source:`# Register Icon pack

\`<nb-icon>\` shows an \`icon="icon-name"\` from a \`pack="icon-pack"\`, or from the default pack without \`pack\`.

\`@liquid-js/lyr-core\` registers one pack, \`essentials\`: the icons its own components use, such as \`close-outline\`,
\`checkmark-outline\` and \`chevron-down-outline\`, the same as in Lyra's pack below. The components take theirs only from
\`essentials\`, so they look the same whatever the app's default pack is. Components of \`@liquid-js/lyr-extras\` and
\`@liquid-js/lyr-auth\` that show icons core's don't, such as the markdown editor's toolbar and the media players'
controls, add those to the pack when they're first created, so an app that doesn't show them doesn't load them.

To give the components icons of your own, replace some by name, or the whole pack, which then needs every icon core's
components use; the icons the other libraries' components add don't replace yours:

\`\`\`ts
import { provideNbSvgIcons } from '@liquid-js/lyr-core';

import close from './icons/close.svg' with { loader: 'text' };

providers: [provideNbSvgIcons('essentials', { 'close-outline': close })];
\`\`\`

\`NbIconLibraries.registerSvgPack('essentials', icons)\` replaces the whole pack.

## Lyra's icons

\`@liquid-js/lyr-icons\` provides Lyra's icon pack, \`icons\`: 465 SVG icons. Most come in a fill and an outline style
(\`star\`, \`star-outline\`); line icons with nothing to fill have only their outline name (\`menu-outline\`), and a few solid
ones only their fill name (\`qr-code\`). All of them are in the [icon browser](icons/browse-icons).

\`\`\`sh
npm i @liquid-js/lyr-icons
\`\`\`

Register the pack in the application's providers:

\`\`\`ts
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

bootstrapApplication(AppComponent, {
  providers: [provideNbTheme(), provideNbIcons()],
});
\`\`\`

It becomes the default pack, so an icon needs no \`pack\`:

\`\`\`html
<nb-icon icon="star" />
<nb-icon icon="star-outline" />
\`\`\`

The icons can animate: \`zoom\`, \`pulse\`, \`shake\` or \`flip\`, once, endlessly, or on hover. The animations stop for users
who ask their system for reduced motion.

\`\`\`html
<nb-icon icon="heart-outline" [options]="{ animation: { type: 'pulse', infinite: true, hover: false } }" />
\`\`\`

### How the icons load

\`provideNbIcons()\` keeps the icons out of the app's bundle: each is a file of its own, which the browser loads the first
time the icon is shown. A server-rendered or prerendered page comes with its icons, so they show at once and aren't
loaded again.

Icons that should show the moment the app starts, without a server-rendered page, can come with the bundle instead.
Each icon is exported as \`nbIcon\` and its name in PascalCase:

\`\`\`ts
import { nbIconMenuOutline } from '@liquid-js/lyr-icons';
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

providers: [provideNbIcons({ extra: { 'menu-outline': nbIconMenuOutline } })];
\`\`\`

An app that knows every icon name it uses can register just those, all in the bundle, and leave the others out:

\`\`\`ts
import { nbIconStar, nbIconStarOutline, provideNbIconSet } from '@liquid-js/lyr-icons';

providers: [provideNbIconSet({ star: nbIconStar, 'star-outline': nbIconStarOutline })];
\`\`\`

An icon that's left out renders nothing. \`provideNbIconSet(NB_ICONS)\` bundles them all. Such an app doesn't import
\`@liquid-js/lyr-icons/all\`, so its build makes no file for each icon.

## Your own icons

### In Lyra's pack

Icons of an app's own can join Lyra's pack, where they render, size and animate like its own. Draw them on a 24 \xD7 24
grid like the pack's, and import the SVG files as text:

\`\`\`ts
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

import glutenFree from './icons/gluten-free.svg' with { loader: 'text' };
import vegan from './icons/vegan.svg' with { loader: 'text' };

providers: [provideNbIcons({ extra: { vegan, 'gluten-free': glutenFree } })];
\`\`\`

\`\`\`html
<nb-icon icon="vegan" />
\`\`\`

The pack takes whole SVG files, or just the markup inside \`<svg>\`. A file drawn on another grid keeps its \`viewBox\`.
Declare the import's type once, e.g. in \`src/svg.d.ts\`:

\`\`\`ts
declare module '*.svg' {
  const content: string;
  export default content;
}
\`\`\`

To add icons later, e.g. in a lazy route, list \`provideNbSvgIcons\` after the pack's provider:

\`\`\`ts
import { provideNbSvgIcons } from '@liquid-js/lyr-core';

export const ROUTES: Routes = [{ path: '', providers: [provideNbSvgIcons('icons', { vegan })], children: [/* \u2026 */] }];
\`\`\`

\`NbIconLibraries.registerSvgIcons(pack, icons)\` does the same from code, for any registered SVG pack.

### A pack of their own

Icons can also be a pack of their own, whole SVGs by name:

\`\`\`ts
import { inject, provideEnvironmentInitializer } from '@angular/core';
import { NbIconLibraries } from '@liquid-js/lyr-core';

providers: [
  provideEnvironmentInitializer(() =>
    inject(NbIconLibraries).registerSvgPack('social-networks', {
      facebook: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"> \u2026 </svg>',
      twitter: '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"> \u2026 </svg>',
    }),
  ),
];
\`\`\`

\`\`\`html
<nb-icon icon="facebook" pack="social-networks" />
\`\`\`

An icon can also load when it's first shown, from a module with it as the default export, e.g. one an app writes for
each icon:

\`\`\`ts
registerSvgPack('social-networks', {
  facebook: () => import('./icons/facebook'),
  twitter: () => import('./icons/twitter'),
});
\`\`\`

A pack's \`createIcon\` parameter makes icons of its markup some other way, e.g. wrapping it in an \`<svg>\` of the pack's
own, as Lyra's pack does; \`registerSvgIcons\` then adds markup the same way.

## 3rd-party/Custom CSS Pack

An icon font is registered as a font pack. Load its CSS (usually in \`angular.json\`), then register it:

\`\`\`ts
providers: [
  provideEnvironmentInitializer(() => {
    const iconLibraries = inject(NbIconLibraries);
    iconLibraries.registerFontPack('font-awesome', { iconClassPrefix: 'fa' });
    iconLibraries.setDefaultPack('font-awesome'); // optional: use it without \`pack\`
  }),
];
\`\`\`

\`iconClassPrefix\` is the class prefix the icons share, so an icon is named without it:

\`\`\`html
<nb-icon icon="star" pack="font-awesome" />
\`\`\`

The pack class (e.g. \`fas\` or \`far\` for Font Awesome) can be set for the whole pack:

\`\`\`ts
iconLibraries.registerFontPack('font-awesome', { packClass: 'far', iconClassPrefix: 'fa' });
\`\`\`

### Ligature font pack

\`registerFontPack\` supports fonts with ligatures, which render an icon from its name:

\`\`\`ts
iconLibraries.registerFontPack('material-icons', { ligature: true });
\`\`\`

## Related Articles

- [Icon browser](icons/browse-icons)
- [NbIconComponent](components/more/icon/overview)`,title:`Register Icon pack`,fragment:`register-icon-pack`}];var o=class t{constructor(){this.frame=h;this.sections0=m}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-icons-register-icon-packs-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(n,s){n&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),n&2&&(wv(`frame`,s.frame),iC(),wv(`sections`,s.sections0))},dependencies:[Q,u],encapsulation:2})}};export{o as default};