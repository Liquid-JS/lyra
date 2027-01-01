import{t as v}from"./chunk-Dw2_uA9X.js";import{t as I$1}from"./chunk-CKOcMAmU.js";import{t}from"./chunk-BVDw-pvx.js";import{t as y$1}from"./chunk-gamIjHln.js";import"./chunk-C3RGLo7t.js";import{a as _e,n as Be}from"./chunk-BY7pfAXp.js";import"./chunk-DBgoAeUm.js";import"./chunk-CGF25znS.js";import{a as ce,t as K}from"./chunk-Crrl4z6c.js";import"./chunk-CMW-r7Gq.js";import"./chunk-BG7Yues7.js";import"./chunk-gK_E7W90.js";import"./chunk-Kbzpo6q8.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{n as kt,t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import"./chunk-BN3pmNCl.js";import"./chunk-CCl9gNau.js";import"./chunk-CZD54kNm.js";import"./chunk-_5oJ7a7Y.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";import"./chunk-BGEGgXaQ.js";import"./chunk-BTpqtd04.js";import"./chunk-3EKFpS0w.js";import"./chunk-C1taJ54X.js";import"./chunk-D5CxVmFj.js";function q(e,o){e&1&&Ov(0,`nb-keys-search`)}function I(e,o){e&1&&Ov(0,`nb-keys-menu`)}function F(e,o){e&1&&Ov(0,`nb-keys-scopes`)}function W(e,o){if(e&1&&(jd(0),MS(1,q,1,0,`nb-keys-search`)(2,I,1,0,`nb-keys-menu`)(3,F,1,0,`nb-keys-scopes`),Ea()),e&2){let t,n=BS();gC(),NS((t=n.id())===`keys/keys-search.component`?1:t===`keys/keys-menu.component`?2:t===`keys/keys-scopes.component`?3:-1)}}var h=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=t[0].providers??[]}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-keys-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,n){t&1&&mv(0,W,4,1,`ng-container`,0),t&2&&Rv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,y$1,v,I$1],encapsulation:2})}};var T={type:`tabs`,name:`Keyboard Shortcuts`,slag:`navigation_keyboard-shortcuts`,description:"## NbKeysDirective\n\nGives an element a keyboard shortcut, written once and shown and bound as each platform does: pressing it focuses a\nfield and selects its text, e.g. a search's, and clicks anything else, e.g. a button, unless the element is disabled.\nThe element's `aria-keyshortcuts` names the keys for assistive tech, and `nbKeysLabel` shows them, e.g. as a hint in\nthe field. It works in the closest `nbKeysScope` around it, or anywhere on the page outside any. A text tooltip on\nthe element (`nbTooltip`) ends with them, e.g. `Bold (⌘B)`.",tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var E=[{kind:`directive`,name:`NbKeysDirective`,selector:`[nbKeys], [nbTooltipKeys]`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-form-field>
  <input nbInput type="search" placeholder="Search" aria-label="Search" nbKeys="Mod+K">
  <kbd nbSuffix nbKeysLabel="Mod+K"></kbd>
</nb-form-field>`}],description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Search by its shortcut`,id:`keys/keys-search.component`,files:[`keys/keys-search.component.ts`,`keys/keys-search.component.html`,`keys/keys-search.component.scss`]}},{type:`stacked-example`,content:{name:`Standard actions in a context menu`,id:`keys/keys-menu.component`,files:[`keys/keys-menu.component.ts`,`keys/keys-menu.component.html`,`keys/keys-menu.component.scss`]}}],props:[{name:`nbKeys`,shortDescription:`The shortcut.`,kind:`input`,type:`NbKeys | null | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`keys`},{name:`label`,isDocsPrivate:!1,kind:`property`,type:`Signal<string | undefined>`,isStatic:!1,required:null},{name:`nbTooltipKeys`,shortDescription:"The shortcut a text tooltip on the element ends with, where it's bound elsewhere, e.g. by `bindNbKeys`: it isn't\nbound here, and it's the element's `aria-keyshortcuts` without `nbKeys`. With `nbKeys`, `null` leaves the keys out\nof the tooltip.",kind:`input`,type:`NbKeys | null | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`tooltipKeys`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbKeysDirective`],isStatic:!1,params:[]}],slag:`nbkeysdirective`,overview:[{type:`text`,content:[{source:"## NbKeysDirective\n\nGives an element a keyboard shortcut, written once and shown and bound as each platform does: pressing it focuses a\nfield and selects its text, e.g. a search's, and clicks anything else, e.g. a button, unless the element is disabled.\nThe element's `aria-keyshortcuts` names the keys for assistive tech, and `nbKeysLabel` shows them, e.g. as a hint in\nthe field. It works in the closest `nbKeysScope` around it, or anywhere on the page outside any. A text tooltip on\nthe element (`nbTooltip`) ends with them, e.g. `Bold (⌘B)`.",title:`NbKeysDirective`,fragment:`nbkeysdirective`}]},{type:`stacked-example`,content:{name:`Search by its shortcut`,id:`keys/keys-search.component`,files:[`keys/keys-search.component.ts`,`keys/keys-search.component.html`,`keys/keys-search.component.scss`]}},{type:`text`,content:[{source:"```html\n<nb-form-field>\n  <input nbInput type=\"search\" aria-label=\"Search\" nbKeys=\"Mod+K\">\n  <kbd nbSuffix nbKeysLabel=\"Mod+K\"></kbd>\n</nb-form-field>\n```\n\n### Installation\n\nImport the directives into your standalone component; they need no providers:\n```ts\n@Component({\n  imports: [NbKeysDirective, NbKeysLabelDirective, NbKeysScopeDirective],\n})\nexport class PageComponent { }\n```\n\n### Writing a shortcut\n\nA shortcut (`NbKeys`) is modifiers and a key joined by `+`, e.g. `Mod+Shift+P`. `Mod` is ⌘ on Apple's platforms and\nCtrl on the others, so `Mod+K` is ⌘K on a Mac or an iPad and Ctrl+K on Windows and Linux. `Ctrl`, `Alt` (⌥ on a\nMac), `Shift` and `Meta` (⌘, or the Windows or Super key) are those keys everywhere. The key is a letter or a digit,\na character such as `,` or `?` (`Plus` for `+`), `Space`, `F1` to `F24`, or a `KeyboardEvent.key` name, e.g. `Enter`,\n`Escape`, `Delete`, `PageUp` or `ArrowLeft`, also written `Esc`, `Del`, `Return`, `Ins`, `PgUp` and `PgDn`. Several\nshortcuts, separated by spaces as in `aria-keyshortcuts`, all work, and the first one shows: `Mod+Y Mod+Shift+Z`.\n\nA letter matches the character typed, on any keyboard layout, or the key's place where it types no Latin letter,\ne.g. with ⌥ on a Mac or on a Cyrillic layout. A character such as `?` matches whichever key types it, so `Mod+?`\nneeds no `Shift`.\n\n### Standard actions and other platforms' keys\n\nSome actions have different keys on each platform: Redo is ⇧⌘Z on a Mac and Ctrl+Y on Windows, Delete is ⌘⌫ and\nDel, Rename Return (↩︎) and F2. A shortcut that names a standard action has each platform's established keys;\n`NbKeysBinding` lists them all:\n\n```html\n<button nbButton [nbKeys]=\"{ action: 'redo' }\" (click)=\"redo()\">Redo</button>\n```\n\n`apple`, `windows` and `linux` give one platform keys of its own, and `null` gives it none, e.g.\n`{ action: 'find', windows: 'Mod+F F3' }`. A shortcut of the app's own has `keys` for the other platforms:\n`{ keys: 'Mod+K', apple: 'Mod+Shift+O', linux: null }`. An app changes a standard action's keys once, for every\nshortcut that names it, in its component defaults:\n\n```ts\nprovideNbComponentDefaults({\n  keys: { actions: { redo: { windows: 'Mod+Shift+Z' } } },\n})\n```\n\nA shortcut's keys on a platform are the first of these it has: its own for the platform; for a standard action, the\napp's keys for the platform, then the action's standard keys; for any other, `keys`, or the string itself.\n\n### Shortcuts in code\n\n`bindNbKeys(keys, run, options)` runs a function on a shortcut, until the component or service that calls it is\ndestroyed, or the function it returns is called. Call it where `inject` works, e.g. in a constructor. The keys may be\na signal, `enabled` turns the shortcut off while its action isn't available, and `scope` names where it works:\n\n```ts\nconstructor() {\n  bindNbKeys({ action: 'save' }, () => this.save(), { enabled: () => this.dirty() });\n}\n```\n\n`injectNbKeys()` gives, as a signal, the platform, whether shortcuts show, and `describe(keys)`, which writes a\nshortcut's keys as the platform does (`label`, e.g. `⇧⌘Z`) and for `aria-keyshortcuts` (`aria`), e.g. for a tooltip\nof your own. `describeNbKeys(keys, platform)` does the same for a platform you name, e.g. on the server.\n\n### In a tooltip\n\nA text tooltip ends with its host's shortcut in parentheses, as Windows and KDE write it, where shortcuts show:\n`Bold (⌘B)` on a Mac and `Bold (Ctrl+B)` elsewhere. Assistive tech reads the tooltip without them, as it reads the\nhost's `aria-keyshortcuts`. `nbTooltipKeys` shows a shortcut bound elsewhere, e.g. by `bindNbKeys`, on an element\nwithout `nbKeys`, and gives the element its `aria-keyshortcuts`; on one with `nbKeys`, it replaces them in the\ntooltip, or leaves them out as `null`. A template tooltip shows only what it says, e.g. a `kbd` with `nbKeysLabel`.\n\n```html\n<button nbButton ghost size=\"small\" aria-label=\"Bold\" nbTooltip=\"Bold\" nbKeys=\"Mod+B\">\n  <nb-icon icon=\"bold-outline\" />\n</button>\n<button nbButton ghost size=\"small\" aria-label=\"Undo\" nbTooltip=\"Undo\" [nbTooltipKeys]=\"{ action: 'undo' }\">\n  <nb-icon icon=\"undo-outline\" />\n</button>\n```\n\nThe shortcut has the tooltip text's type and colour, in every status, unless the theme sets\n`tooltip-shortcut-text-color`, `tooltip-shortcut-text-font-size`, `tooltip-shortcut-text-font-weight` or\n`tooltip-shortcut-text-font-style`, as `menu-item-shortcut-text-*` do for a menu's items. A colour mixed from\n`currentcolor` dims it in every status; it has less contrast than the text, so check it on the statuses you use:\n\n```scss\n$nb-themes: nb-register-theme(\n  (\n    tooltip-shortcut-text-color: color-mix(in srgb, currentcolor 70%, transparent),\n  ),\n  default,\n  default\n);\n```\n\n### Keys the focus keeps\n\nThe control with the focus keeps the keys it uses. A text field keeps the keys without Ctrl, ⌥ or ⌘, but the function\nkeys and Escape, and its editing keys: A, C, V, X, Y and Z with any modifier, e.g. ⌘C and Ctrl+Z, Backspace, Delete,\nthe arrows, Home and End. A button, a link or a widget, e.g. a menu item or a tab, keeps Enter, Space, the arrows,\nHome, End, Page Up and Page Down. A key press that something else handled (`preventDefault`), one while an input\nmethod composes text, and a held key's repeats run no shortcut. A shortcut that runs takes the key press from the\nbrowser, e.g. Ctrl+K from its address bar.\n\n### Menus\n\nA menu item's `keys` (`NbMenuItem.keys`) shows at its end as the platform writes it, and pressing them does what a\nclick on the item does: it follows the item's link, checks a choice, and emits the click. An `nb-menu`'s work while\nit's on the page. A context menu's work while its menu is closed too: for one a right click opens, while its host has\nthe focus or its menu is open, as the host is a scope of its own; for one a click opens, in the scope its host is in,\nor anywhere on the page, as a menu bar's do. Hidden and disabled items' don't work. An item's `shortcut` and\n`keyShortcuts` still set the text shown and the keys assistive tech reads, over `keys`', but only `keys` binds.",title:`html Installation`,fragment:`html-installation`}]},{type:`stacked-example`,content:{name:`Standard actions in a context menu`,id:`keys/keys-menu.component`,files:[`keys/keys-menu.component.ts`,`keys/keys-menu.component.html`,`keys/keys-menu.component.scss`]}},{type:`text`,content:[{source:`### Where shortcuts show

Shortcuts show where there's a mouse or a trackpad (\`any-pointer: fine\`), e.g. on a desktop or an iPad with a
trackpad, and not on a touch screen alone, where a keyboard is rare, nor on the server. They work either way, e.g.
on a phone with a keyboard. The iOS and Android looks hide them on a phone. \`NbComponentDefaults.keys.show\` decides
instead, e.g. \`false\` in an app whose own menu bar shows them, for the whole app or, with
\`provideNbComponentDefaults\` in a component's providers, for a part of it.

### The platform

The keys follow the device, as its keyboard decides which keys there are: \`apple\` on a Mac, an iPad and an iPhone,
\`windows\` on Windows, and \`linux\` on Linux, ChromeOS, Android and the rest, from \`navigator.userAgentData\` or
\`navigator.platform\`. A platform look doesn't change it: a macOS look on a PC still shows the PC's Ctrl keys, which
are the ones that work there. An app that knows better, e.g. an Electron app, or that wants its look to decide, sets
\`NbComponentDefaults.keys.platform\`.

### Reserved keys

Some keys never reach the page. The system keeps its own, e.g. \u2318Q, \u2318H, \u2318M, \u2318Tab and \u2318Space on a Mac, Alt+F4, Alt+Tab
and Alt+Space on Windows and Linux, and any with the Windows or Super key. A browser's tab, but not an installed
app's window, keeps the browser's: Mod+N, Mod+T and Mod+W, with or without Shift, and Ctrl+Tab, and outside Apple's
platforms Ctrl+F4, Ctrl+Page Up and Ctrl+Page Down too. In development, Lyra warns in the console of a shortcut with
such keys on the platform, and binds it all the same.`,title:`Where shortcuts show`,fragment:`where-shortcuts-show`}]}]},{kind:`directive`,name:`NbKeysLabelDirective`,selector:`[nbKeysLabel]`,module:`@liquid-js/lyr-core`,playground:[{title:`Label`,markup:`<p>Press <kbd nbKeysLabel="Mod+Shift+P"></kbd> for the command palette.</p>`}],description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbKeysLabel`,shortDescription:`The shortcut.`,kind:`input`,type:`NbKeys | null | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`keys`}],methods:[],slag:`nbkeyslabeldirective`,overview:[{type:`text`,content:[{source:"## NbKeysLabelDirective\n\nShows a shortcut's keys (`NbKeys`) as its platform writes them in its host, e.g. a `kbd` hint in a search field:\n`⌘K` on a Mac and `Ctrl+K` elsewhere for `Mod+K`, or the first of several. The host is hidden where shortcuts don't\nshow (see `NbComponentDefaults.keys.show`) or the platform has no keys for the shortcut, and always hidden from\nassistive tech, which reads the keys in the `aria-keyshortcuts` of the element they work on, e.g. `nbKeys`'.",title:`NbKeysLabelDirective`,fragment:`nbkeyslabeldirective`}]},{type:`text`,content:[{source:`\`\`\`html
<button nbButton [nbKeys]="{ action: 'save' }">
  Save <kbd [nbKeysLabel]="{ action: 'save' }"></kbd>
</button>
\`\`\`

It only shows the keys; \`nbKeys\` or \`bindNbKeys\` binds them.`,title:`html Save`,fragment:`html-save`}]}]},{kind:`directive`,name:`NbKeysScopeDirective`,selector:`[nbKeysScope]`,module:`@liquid-js/lyr-core`,playground:[{title:`Scope`,markup:`<section nbKeysScope>
  <button nbButton type="button" nbKeys="Mod+B">Bold <kbd nbKeysLabel="Mod+B"></kbd></button>
  <p><textarea nbInput aria-label="Text">The shortcut works while the focus is in this section.</textarea></p>
</section>`}],description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Two editors with the same shortcuts`,id:`keys/keys-scopes.component`,files:[`keys/keys-scopes.component.ts`,`keys/keys-scopes.component.html`,`keys/keys-scopes.component.scss`]}}],props:[{name:`scope`,shortDescription:"The scope, e.g. to `attach` an overlay of the host's to it.",kind:`property`,type:`NbKeysScope`,isStatic:!1,required:null}],methods:[],slag:`nbkeysscopedirective`,overview:[{type:`text`,content:[{source:`## NbKeysScopeDirective

Makes its host a scope of keyboard shortcuts, e.g. an editor's: those bound in it, by \`nbKeys\`, \`bindNbKeys\` or the
items of a menu in it, work only while it's active. Several of them beside each other, e.g. two editors that bind the
same keys, each keep their own, so the keys go to the active one alone.`,title:`NbKeysScopeDirective`,fragment:`nbkeysscopedirective`}]},{type:`text`,content:[{source:`A scope is active while the focus is in it, or, while nothing has the focus, after a click in it, e.g. on an editor's
text that can't take the focus. The pointer over it doesn't make it active, as keys follow the focus on every
platform. A context menu of an element in it counts as in it while it's open, though the menu isn't in its element,
so the keys typed with an editor's menu open go to that editor; \`NbKeysScope.attach\` counts another element of the
scope's as in it, e.g. a popover. A context menu a right click opens makes its host a scope of its own, inside the
one around it.

Scopes nest. The shortcuts of the innermost active scope come first, then those of the scopes it's in, then the
page's, so the keys a scope doesn't bind still work in it: an editor's Mod+K, e.g. for a link, wins over the page's
Mod+K for search while the editor is active, and the page's runs everywhere else. Within one scope, the shortcut
bound last wins. With no scope active, scoped shortcuts don't run, and the page's do.`,title:`A scope`,fragment:`a-scope`}]},{type:`stacked-example`,content:{name:`Two editors with the same shortcuts`,id:`keys/keys-scopes.component`,files:[`keys/keys-scopes.component.ts`,`keys/keys-scopes.component.html`,`keys/keys-scopes.component.scss`]}},{type:`text`,content:[{source:`\`\`\`html
<section nbKeysScope>
  <textarea aria-label="Text"></textarea>
  <button nbButton nbKeys="Mod+B">Bold</button>
</section>
\`\`\`

An editor component is a scope with the directive on its host, so the shortcuts it binds work only in the copy
that's active:

\`\`\`ts
@Component({
  selector: 'app-editor',
  hostDirectives: [NbKeysScopeDirective],
})
export class EditorComponent {
  constructor() {
    bindNbKeys('Mod+B', () => this.toggleBold());
  }
}
\`\`\`

\`NB_KEYS_SCOPE\` injects the closest scope around a component, which \`bindNbKeys\` binds in by default.`,title:`html Bold`,fragment:`html-bold`}]}]},{kind:`interface`,name:`NbKeysBinding`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`action`,shortDescription:"A standard action, whose keys apply on the platforms the binding gives none for: the app's\n(`NbComponentDefaults.keys.actions`), or else those in `NB_STANDARD_KEYS`.",kind:`property`,type:`NbKeysAction`,isStatic:!1,required:null},{name:`keys`,shortDescription:"Without an `action`, the keys on the platforms the binding gives none for; none there without it.",kind:`property`,type:`string`,isStatic:!1,required:null}],methods:[],slag:`nbkeysbinding`,overview:[{type:`text`,content:[{source:`## NbKeysBinding

A shortcut with a standard action's keys, or keys of its own on some platforms, see \`NbKeys\`.`,title:`NbKeysBinding`,fragment:`nbkeysbinding`}]},{type:`text`,content:[{source:"The standard actions' keys (`NB_STANDARD_KEYS`), as each platform writes them; where a platform has several, all of\nthem work and the first shows:\n\n| Action         | Apple  | Windows              | Linux                  |\n| -------------- | ------ | -------------------- | ---------------------- |\n| `new`          | ⌘N     | Ctrl+N               | Ctrl+N                 |\n| `open`         | ⌘O     | Ctrl+O               | Ctrl+O                 |\n| `save`         | ⌘S     | Ctrl+S               | Ctrl+S                 |\n| `saveAs`       | ⇧⌘S    | Ctrl+Shift+S         | Ctrl+Shift+S           |\n| `print`        | ⌘P     | Ctrl+P               | Ctrl+P                 |\n| `close`        | ⌘W     | Ctrl+W, Ctrl+F4      | Ctrl+W                 |\n| `undo`         | ⌘Z     | Ctrl+Z               | Ctrl+Z                 |\n| `redo`         | ⇧⌘Z    | Ctrl+Y, Ctrl+Shift+Z | Ctrl+Shift+Z           |\n| `cut`          | ⌘X     | Ctrl+X               | Ctrl+X                 |\n| `copy`         | ⌘C     | Ctrl+C               | Ctrl+C                 |\n| `paste`        | ⌘V     | Ctrl+V               | Ctrl+V                 |\n| `selectAll`    | ⌘A     | Ctrl+A               | Ctrl+A                 |\n| `delete`       | ⌘⌫     | Del                  | Del                    |\n| `rename`       | ↩︎ (Return) | F2              | F2                     |\n| `find`         | ⌘F     | Ctrl+F               | Ctrl+F                 |\n| `findNext`     | ⌘G     | F3                   | Ctrl+G, F3             |\n| `findPrevious` | ⇧⌘G    | Shift+F3             | Ctrl+Shift+G, Shift+F3 |\n| `refresh`      | ⌘R     | F5, Ctrl+R           | F5, Ctrl+R             |\n| `back`         | ⌘[     | Alt+←                | Alt+←                  |\n| `forward`      | ⌘]     | Alt+→                | Alt+→                  |\n| `preferences`  | ⌘,     | none                 | Ctrl+,                 |\n| `help`         | ⌘?     | F1                   | F1                     |\n\n`apple`, `windows` and `linux` give the platform keys of the shortcut's own, over the action's and the app's, as\n`NbKeys` writes them, or `null` for none there.",title:`The standard`,fragment:`the-standard`}]}]},{kind:`interface`,name:`NbKeysDefaults`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`actions`,shortDescription:"The app's keys for standard actions, on the platforms it names, over `NB_STANDARD_KEYS`.",kind:`property`,type:`Partial<Record<NbKeysAction, Partial<NbPlatformKeys>>>`,isStatic:!1,required:null},{name:`platform`,shortDescription:`The platform whose keys apply, over the one the browser runs on, e.g. for an Electron app to say.`,kind:`property`,type:`NbKeysPlatform`,isStatic:!1,required:null},{name:`show`,shortDescription:"Whether shortcuts show, e.g. at a menu item's end; they work either way. Unset, they show where there's a mouse\nor a trackpad (`any-pointer: fine`), and not on a touch screen alone, nor on the server.",kind:`property`,type:`boolean`,isStatic:!1,required:null}],methods:[],slag:`nbkeysdefaults`,overview:[{type:`text`,content:[{source:`## NbKeysDefaults

How keyboard shortcuts show and which keys an action has, see \`NbKeys\`.`,title:`NbKeysDefaults`,fragment:`nbkeysdefaults`}]}]},{kind:`interface`,name:`NbBindKeysOptions`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`enabled`,shortDescription:`Whether the shortcut works now, e.g. while its action is available; always without it.`,kind:`property`,type:`() => boolean`,isStatic:!1,required:null},{name:`scope`,shortDescription:"Where the shortcut works: a scope, e.g. an editor's, or `page` for anywhere on the page; the closest\n`[nbKeysScope]` around the caller without it, or the page.",kind:`property`,type:`NbKeysScope | 'page' | () => NbKeysScope | null | undefined`,isStatic:!1,required:null}],methods:[],slag:`nbbindkeysoptions`,overview:[{type:`text`,content:[{source:`## NbBindKeysOptions

Options of \`bindNbKeys\`.`,title:`NbBindKeysOptions`,fragment:`nbbindkeysoptions`}]}]},{kind:`interface`,name:`NbKeysContext`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`platform`,shortDescription:`The platform whose keys apply.`,kind:`property`,type:`NbKeysPlatform`,isStatic:!1,required:null},{name:`show`,shortDescription:`Whether shortcuts show, e.g. at a menu item's end; they work either way.`,kind:`property`,type:`boolean`,isStatic:!1,required:null}],methods:[{name:`describe`,isDocsPrivate:!1,shortDescription:"A shortcut's keys here, as people read them and as assistive tech does; `undefined` where it has none.",description:``,type:[`NbKeysLabel | undefined`],isStatic:!1,params:[{name:`keys`,type:`NbKeys | null | undefined`,shortDescription:``,description:``}]}],slag:`nbkeyscontext`,overview:[{type:`text`,content:[{source:`## NbKeysContext

The keyboard shortcuts' platform and whether they show, as a component reads them, see \`injectNbKeys\`.`,title:`NbKeysContext`,fragment:`nbkeyscontext`}]}]},{kind:`interface`,name:`NbKeysLabel`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`aria`,shortDescription:"All of them, in `aria-keyshortcuts` syntax, e.g. `Control+Y Control+Shift+Z`.",kind:`property`,type:`string`,isStatic:!1,required:null},{name:`combos`,isDocsPrivate:!1,kind:`property`,type:`NbKeyCombo[]`,isStatic:!1,required:null},{name:`label`,shortDescription:"The first shortcut, written as the platform writes it, e.g. `⇧⌘Z` or `Ctrl+Shift+Z`.",kind:`property`,type:`string`,isStatic:!1,required:null}],methods:[],slag:`nbkeyslabel`,overview:[{type:`text`,content:[{source:`## NbKeysLabel

A shortcut's keys on a platform, as people read them and as assistive tech does.`,title:`NbKeysLabel`,fragment:`nbkeyslabel`}]}]},{kind:`class`,name:`NbKeysScope`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`element`,shortDescription:`The scope's element.`,kind:`property`,type:`Element`,isStatic:!1,required:null},{name:`parent`,shortDescription:`The scope it's in, if any.`,kind:`property`,type:`NbKeysScope`,isStatic:!1,required:null},{name:`depth`,shortDescription:`How deep in scopes it is: 1 in none, as the page's shortcuts, outside any, are at 0.`,kind:`property`,type:`number`,isStatic:!1,required:null,control:{kind:`number`}}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbKeysScope`],isStatic:!1,params:[{name:`element`,type:`Element`,shortDescription:``,description:``},{name:`parent`,type:`NbKeysScope`,shortDescription:``,description:``}]},{name:`attach`,isDocsPrivate:!1,shortDescription:`Counts an element outside the scope's, e.g. an overlay it opened, as in it, and in the scopes it's in, until the
returned function is called.`,description:``,type:[`() => void`],isStatic:!1,params:[{name:`element`,type:`Element`,shortDescription:``,description:``}]},{name:`contains`,isDocsPrivate:!1,shortDescription:`Whether a node is in the scope: in its element, or in an element attached to it or to a scope in it.`,description:``,type:[`boolean`],isStatic:!1,params:[{name:`node`,type:`Node`,shortDescription:``,description:``}]}],slag:`nbkeysscope`,overview:[{type:`text`,content:[{source:`## NbKeysScope

Where keyboard shortcuts work: an element, e.g. an editor, while the focus is in it, or in an overlay it opened, e.g.
its context menu, or, with nothing focused, after a click in it. \`[nbKeysScope]\` makes one; shortcuts bound in it
belong to it.`,title:`NbKeysScope`,fragment:`nbkeysscope`}]}]}];var P={"keys/keys-search.component.ts":`import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbInputDirective,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbPrefixDirective,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-search',
    templateUrl: './keys-search.component.html',
    styleUrls: ['./keys-search.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbInputDirective,
        NbPrefixDirective,
        NbSuffixDirective,
        NbKeysDirective,
        NbKeysLabelDirective
    ]
})
export class KeysSearchComponent {}
`,"keys/keys-search.component.html":`<nb-card>
    <nb-card-body>
        <nb-form-field>
            <nb-icon nbPrefix
                icon="search-outline" />
            <input nbInput
                fullWidth
                type="search"
                placeholder="Search documents"
                aria-label="Search documents"
                nbKeys="Mod+K" />
            <kbd nbSuffix
                nbKeysLabel="Mod+K"></kbd>
        </nb-form-field>
        <p class="hint">The shortcut focuses the search from anywhere on the page.</p>
    </nb-card-body>
</nb-card>
`,"keys/keys-search.component.scss":`nb-card {
    max-width: 28rem;
}

kbd {
    padding: 0.125rem 0.375rem;
    border: 1px solid var(--border-basic-color-4);
    border-radius: 0.25rem;
    color: var(--text-hint-color);
    font-family: inherit;
    font-size: var(--text-caption-font-size);
    line-height: var(--text-caption-line-height);
}

.hint {
    margin: 0.75rem 0 0;
    color: var(--text-hint-color);
    font-size: var(--text-paragraph-2-font-size);
}
`,"keys/keys-menu.component.ts":`import { Component, DestroyRef, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { filter } from 'rxjs/operators'
import { NbCardBodyComponent, NbCardComponent, NbContextMenuDirective, NbMenuItem, NbMenuService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-menu',
    templateUrl: './keys-menu.component.html',
    styleUrls: ['./keys-menu.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbContextMenuDirective]
})
export class KeysMenuComponent {
    // Each platform's keys for these actions, e.g. Redo is \u21E7\u2318Z on a Mac, Ctrl+Y on Windows and Ctrl+Shift+Z on Linux.
    readonly items: NbMenuItem[] = [
        { title: 'Undo', keys: { action: 'undo' } },
        { title: 'Redo', keys: { action: 'redo' } },
        NbMenuItem.divider(),
        { title: 'Cut', keys: { action: 'cut' } },
        { title: 'Copy', keys: { action: 'copy' } },
        { title: 'Paste', keys: { action: 'paste' } },
        NbMenuItem.divider(),
        { title: 'Rename', keys: { action: 'rename' } },
        { title: 'Delete', status: 'danger', keys: { action: 'delete' } },
        NbMenuItem.divider(),
        { title: 'Settings\u2026', keys: { action: 'preferences' } }
    ]

    readonly lastAction = signal('Nothing yet')

    constructor() {
        inject(NbMenuService)
            .onItemClick()
            .pipe(filter(({ tag }) => tag === 'keys-document'), takeUntilDestroyed(inject(DestroyRef)))
            .subscribe(({ item }) => this.lastAction.set(item.title))
    }
}
`,"keys/keys-menu.component.html":`<nb-card>
    <nb-card-body>
        <div class="document"
            tabindex="0"
            role="group"
            aria-label="Quarterly report"
            [nbContextMenu]="items"
            nbContextMenuTrigger="contextmenu"
            nbContextMenuTag="keys-document">
            <h3>Quarterly report</h3>
            <p>Right-click here, or press the ContextMenu key, for the menu. Its shortcuts work while this has the focus.</p>
        </div>
        <p class="last"
            aria-live="polite">Last action: {{ lastAction() }}</p>
    </nb-card-body>
</nb-card>
`,"keys/keys-menu.component.scss":`nb-card {
    max-width: 28rem;
}

.document {
    padding: 1rem;
    border: 1px dashed var(--border-basic-color-4);
    border-radius: var(--border-radius);

    h3 {
        margin: 0 0 0.5rem;
        font-size: var(--text-subtitle-font-size);
        line-height: var(--text-subtitle-line-height);
    }

    p {
        margin: 0;
    }
}

.last {
    margin: 0.75rem 0 0;
    color: var(--text-hint-color);
    font-size: var(--text-paragraph-2-font-size);
}
`,"keys/keys-scopes.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbInputDirective,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbKeysScopeDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-scopes',
    templateUrl: './keys-scopes.component.html',
    styleUrls: ['./keys-scopes.component.scss'],
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbInputDirective,
        NbKeysDirective,
        NbKeysLabelDirective,
        NbKeysScopeDirective
    ]
})
export class KeysScopesComponent {
    // Each editor is a scope of its own, so the same shortcuts work only in the one with the focus.
    readonly editors = [
        { name: 'Summary', text: 'Sales grew in every region this quarter.', bold: signal(false), italic: signal(false) },
        { name: 'Next steps', text: 'Hire two engineers and open the London office.', bold: signal(false), italic: signal(false) }
    ]
}
`,"keys/keys-scopes.component.html":`<div class="editors">
    @for (editor of editors; track editor.name) {
    <nb-card nbKeysScope>
        <nb-card-header>{{ editor.name }}</nb-card-header>
        <nb-card-body>
            <div class="toolbar">
                <button nbButton
                    type="button"
                    size="small"
                    [status]="editor.bold() ? 'primary' : 'basic'"
                    [attr.aria-pressed]="editor.bold()"
                    nbKeys="Mod+B"
                    (click)="editor.bold.set(!editor.bold())">
                    Bold <kbd nbKeysLabel="Mod+B"></kbd>
                </button>
                <button nbButton
                    type="button"
                    size="small"
                    [status]="editor.italic() ? 'primary' : 'basic'"
                    [attr.aria-pressed]="editor.italic()"
                    nbKeys="Mod+I"
                    (click)="editor.italic.set(!editor.italic())">
                    Italic <kbd nbKeysLabel="Mod+I"></kbd>
                </button>
            </div>
            <textarea nbInput
                fullWidth
                rows="3"
                [attr.aria-label]="editor.name"
                [class.bold]="editor.bold()"
                [class.italic]="editor.italic()">{{ editor.text }}</textarea>
        </nb-card-body>
    </nb-card>
    }
</div>
`,"keys/keys-scopes.component.scss":`.editors {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));

    nb-card {
        margin: 0;
    }
}

.toolbar {
    display: flex;
    gap: 0.5rem;
    margin-block-end: 0.75rem;
}

kbd {
    margin-inline-start: 0.5rem;
    font-family: inherit;
    font-weight: normal;
    opacity: 0.7;
    text-transform: none;
}

// The field's own weight, so that bold shows.
textarea {
    --input-medium-text-font-weight: var(--text-paragraph-font-weight);

    resize: vertical;

    &.bold {
        --input-medium-text-font-weight: bold;
    }

    &.italic {
        font-style: italic;
    }
}
`};function R(e,o){if(e&1&&Ov(0,`ngd-keys-examples`,3),e&2){let t=BS(),n=t.$implicit,B=t.host;Rv(`id`,n)(`host`,B)}}function j(e,o){if(e&1&&MS(0,R,1,2,`ngd-keys-examples`,3),e&2){let n=o.$implicit;NS(n.split(`/`)[0]===`keys`?0:-1)}}var y=class e{constructor(){this.frame=T;this.components=E;this.tab=kt()}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-navigation-keyboard-shortcuts-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(P)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,n){t&1&&(mv(0,j,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),t&2&&(gC(),Rv(`frame`,n.frame)(`tab`,n.tab),gC(),Rv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,K,h],encapsulation:2})}};export{y as default};