import{t as u$1}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var c={type:`page`,name:`Component Defaults`,slag:`customization_component-defaults`,description:"# Component Defaults\n\nA theme sets how components look; component defaults set which variant they start as. With\n`provideNbComponentDefaults`, an app picks its shape, size and appearance once, e.g. round buttons and large fields,\ninstead of setting them on every component:\n\n```ts\nimport { provideNbComponentDefaults } from '@liquid-js/lyr-core';\n\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    provideNbComponentDefaults({\n      shape: 'semi-round',\n      size: 'large',\n      appearance: 'outline',\n      button: { shape: 'round' },\n      select: { appearance: 'filled' },\n      iconStyle: 'filled',\n    }),\n  ],\n};\n```\n\nA component's own inputs still win: `<button nbButton size=\"small\">` stays small.\n\n## What they apply to\n\n`shape` and `size` at the top apply to the controls: buttons, button groups, fields (`nbInput`, the phone input and\nthe colour picker), selects, tags, checkboxes, radios, toggles, sliders and file drops. `appearance` at the top applies\nto each type that has that appearance, and the others keep their own: `outline` reaches buttons, button groups, selects,\ntags, alerts and the containers (cards, chats, accordions, tables and tree grids), `hero` only buttons, selects and\ntags, and `floating`, a shadow instead of a border, only the containers. Each type's own defaults apply over them:\n\n| Type          | Defaults                      |\n| ------------- | ----------------------------- |\n| `button`      | `shape`, `size`, `appearance` |\n| `buttonGroup` | `shape`, `size`, `appearance` |\n| `input`       | `shape`, `size`               |\n| `select`      | `shape`, `size`, `appearance` |\n| `tag`         | `size`, `appearance`          |\n| `checkbox`    | `size`                        |\n| `radio`       | `size`                        |\n| `toggle`      | `size`                        |\n| `slider`      | `size`                        |\n| `fileDrop`    | `shape`, `size`               |\n| `alert`       | `appearance`                  |\n| `card`        | `appearance`                  |\n| `chat`        | `appearance`                  |\n| `accordion`   | `appearance`                  |\n| `table`       | `appearance`                  |\n| `treeGrid`    | `appearance`                  |\n| `user`        | `shape`, `size`               |\n| `pagination`  | `size`, `edge`                |\n\nAlerts, cards, avatars (`nb-user`) and pagination aren't controls, so the top-level `shape` and `size` leave them as\nthey are; a card's or an alert's size is its height. Button toggles take the buttons' appearance, but `filled` for\n`hero`, which they don't have.\n\nShapes follow the theme's `border-radius`: `rectangle` is the radius, `semi-round` three times it, and `round` fully\nround. Material 3's buttons are fully round, so with the Material themes give them the round shape:\n\n```ts\nprovideNbComponentDefaults({ button: { shape: 'round' } });\n```\n\n## Inside other components\n\nComponents that render controls of their own keep them as designed, so the defaults change what you place yourself\nwithout reshaping a calendar or a pagination:\n\n- the shape follows the defaults everywhere, as it's the app's look;\n- a component's own controls take its size, e.g. a pagination's buttons and fields, or are fixed where it has none,\n  e.g. the calendar header's and the window's buttons and the chat's message field;\n- controls that frame a component keep their appearance: ghost window, calendar, pagination and search buttons, the\n  pagination's outline page size select, the outline cards of calendars and pickers, and the floating cards of windows\n  and confirm dialogs;\n- buttons that do a component's main action, such as a date picker's OK, a confirm dialog's confirm button and the\n  chat's send button, follow the buttons' defaults, as do the theme select (a select) and the text size switcher (a\n  button group).\n\n## Changing them at run time\n\nDefaults can be a signal, e.g. for a density setting your users pick. Components follow it as it changes, without\nrendering again, and only those whose defaults changed update:\n\n```ts\nexport const density = signal<NbComponentSize>('medium');\n\nexport const appConfig: ApplicationConfig = {\n  providers: [provideNbComponentDefaults(computed(() => ({ size: density() })))],\n};\n```\n\n## Icon style\n\n`iconStyle: 'filled'` or `'outline'` draws icons in one style: an icon named in the other style uses this one where its\npack has both. With `filled`, `<nb-icon icon=\"star-outline\">` draws `star`, and the components' own icons follow too.\nIcons with one drawing, like the chevrons, stay as they are. Without an `iconStyle`, icons are drawn as named.\n\n## Part of an app\n\nDefaults provided by a component apply inside it, over the app's, type by type. For example, a dense data screen:\n\n```ts\n@Component({\n  selector: 'app-orders',\n  providers: [provideNbComponentDefaults({ size: 'small', button: { appearance: 'ghost' } })],\n  templateUrl: './orders.component.html',\n})\nexport class OrdersComponent {}\n```\n\nThe [Theme Editor](theme/theme-editor) previews the defaults with your theme.",toc:{selector:`.ngd-section-title`,title:`Overview`}};var u=[{source:`# Component Defaults

A theme sets how components look; component defaults set which variant they start as. With
\`provideNbComponentDefaults\`, an app picks its shape, size and appearance once, e.g. round buttons and large fields,
instead of setting them on every component:

\`\`\`ts
import { provideNbComponentDefaults } from '@liquid-js/lyr-core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideNbComponentDefaults({
      shape: 'semi-round',
      size: 'large',
      appearance: 'outline',
      button: { shape: 'round' },
      select: { appearance: 'filled' },
      iconStyle: 'filled',
    }),
  ],
};
\`\`\`

A component's own inputs still win: \`<button nbButton size="small">\` stays small.`,title:`Component Defaults`,fragment:`component-defaults`},{source:"## What they apply to\n\n`shape` and `size` at the top apply to the controls: buttons, button groups, fields (`nbInput`, the phone input and\nthe colour picker), selects, tags, checkboxes, radios, toggles, sliders and file drops. `appearance` at the top applies\nto each type that has that appearance, and the others keep their own: `outline` reaches buttons, button groups, selects,\ntags, alerts and the containers (cards, chats, accordions, tables and tree grids), `hero` only buttons, selects and\ntags, and `floating`, a shadow instead of a border, only the containers. Each type's own defaults apply over them:\n\n| Type          | Defaults                      |\n| ------------- | ----------------------------- |\n| `button`      | `shape`, `size`, `appearance` |\n| `buttonGroup` | `shape`, `size`, `appearance` |\n| `input`       | `shape`, `size`               |\n| `select`      | `shape`, `size`, `appearance` |\n| `tag`         | `size`, `appearance`          |\n| `checkbox`    | `size`                        |\n| `radio`       | `size`                        |\n| `toggle`      | `size`                        |\n| `slider`      | `size`                        |\n| `fileDrop`    | `shape`, `size`               |\n| `alert`       | `appearance`                  |\n| `card`        | `appearance`                  |\n| `chat`        | `appearance`                  |\n| `accordion`   | `appearance`                  |\n| `table`       | `appearance`                  |\n| `treeGrid`    | `appearance`                  |\n| `user`        | `shape`, `size`               |\n| `pagination`  | `size`, `edge`                |\n\nAlerts, cards, avatars (`nb-user`) and pagination aren't controls, so the top-level `shape` and `size` leave them as\nthey are; a card's or an alert's size is its height. Button toggles take the buttons' appearance, but `filled` for\n`hero`, which they don't have.\n\nShapes follow the theme's `border-radius`: `rectangle` is the radius, `semi-round` three times it, and `round` fully\nround. Material 3's buttons are fully round, so with the Material themes give them the round shape:\n\n```ts\nprovideNbComponentDefaults({ button: { shape: 'round' } });\n```",title:`What they apply to`,fragment:`what-they-apply-to`},{source:`## Inside other components

Components that render controls of their own keep them as designed, so the defaults change what you place yourself
without reshaping a calendar or a pagination:

- the shape follows the defaults everywhere, as it's the app's look;
- a component's own controls take its size, e.g. a pagination's buttons and fields, or are fixed where it has none,
  e.g. the calendar header's and the window's buttons and the chat's message field;
- controls that frame a component keep their appearance: ghost window, calendar, pagination and search buttons, the
  pagination's outline page size select, the outline cards of calendars and pickers, and the floating cards of windows
  and confirm dialogs;
- buttons that do a component's main action, such as a date picker's OK, a confirm dialog's confirm button and the
  chat's send button, follow the buttons' defaults, as do the theme select (a select) and the text size switcher (a
  button group).`,title:`Inside other components`,fragment:`inside-other-components`},{source:`## Changing them at run time

Defaults can be a signal, e.g. for a density setting your users pick. Components follow it as it changes, without
rendering again, and only those whose defaults changed update:

\`\`\`ts
export const density = signal<NbComponentSize>('medium');

export const appConfig: ApplicationConfig = {
  providers: [provideNbComponentDefaults(computed(() => ({ size: density() })))],
};
\`\`\``,title:`Changing them at run time`,fragment:`changing-them-at-run-time`},{source:"## Icon style\n\n`iconStyle: 'filled'` or `'outline'` draws icons in one style: an icon named in the other style uses this one where its\npack has both. With `filled`, `<nb-icon icon=\"star-outline\">` draws `star`, and the components' own icons follow too.\nIcons with one drawing, like the chevrons, stay as they are. Without an `iconStyle`, icons are drawn as named.",title:`Icon style`,fragment:`icon-style`},{source:`## Part of an app

Defaults provided by a component apply inside it, over the app's, type by type. For example, a dense data screen:

\`\`\`ts
@Component({
  selector: 'app-orders',
  providers: [provideNbComponentDefaults({ size: 'small', button: { appearance: 'ghost' } })],
  templateUrl: './orders.component.html',
})
export class OrdersComponent {}
\`\`\`

The [Theme Editor](theme/theme-editor) previews the defaults with your theme.`,title:`Part of an app`,fragment:`part-of-an-app`}];var t=class a{constructor(){this.frame=c;this.sections0=u}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=Y_({type:a,selectors:[[`ngd-theme-customization-component-defaults-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,o.frame),iC(),wv(`sections`,o.sections0))},dependencies:[Q,u$1],encapsulation:2})}};export{t as default};