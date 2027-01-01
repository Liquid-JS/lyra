import{t as k}from"./chunk-WeQNrYmq.js";import{t as T}from"./chunk-CRI64eKC.js";import{t as T$1}from"./chunk-6aKMWXZ7.js";import{t as p}from"./chunk-CSyUMa8O.js";import{t as v}from"./chunk-QB1UbQfO.js";import{t as n}from"./chunk-DxaYy0EZ.js";import{t as p$1}from"./chunk-CHyWtlOy.js";import{t as T$2}from"./chunk-Bs2-XY15.js";import{t as h$1}from"./chunk-nA5H5KC4.js";import{t as b}from"./chunk-D9j4nilM.js";import{t as u$1}from"./chunk-DnasMKhg.js";import{a as _e,n as Be}from"./chunk-DLfvQF5i.js";import"./chunk-CDPCZfIV.js";import"./chunk-C2k87BXm.js";import{a as ce,t as K$1}from"./chunk-CieIT5Ir.js";import"./chunk-rKB0z0C-.js";import"./chunk-SnM-2doJ.js";import"./chunk-ceT4GYYU.js";import"./chunk-D3pr4j7e.js";import"./chunk-qVFqzC2M.js";import"./chunk-DFHKedV5.js";import"./chunk-yAfcVXIQ.js";import"./chunk-CvoDt6E0.js";import"./chunk-SLP0cl6F.js";import{n as kt,t as Q$1}from"./chunk-CSa9CR4l.js";import"./chunk-e1eaJch0.js";import"./chunk-CYssz88o.js";import"./chunk-Dz93MKQ9.js";import"./chunk-DGDZTngz.js";import"./chunk-BP1HJgwy.js";import"./chunk-BaENzrmc.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,xa as Xv,yo as iM}from"./main-K4ZLAPHU.js";import"./chunk-BzO_kSJU.js";import"./chunk-ThoTxCTu.js";import"./chunk-BPC_FyR-.js";import"./chunk-CEFqai3r.js";function W(t,e){t&1&&Ov(0,`nb-toastr-destroy-by-click`)}function F(t,e){t&1&&Ov(0,`nb-toastr-duration`)}function z(t,e){t&1&&Ov(0,`nb-toastr-icon`)}function V(t,e){t&1&&Ov(0,`nb-toastr-positions`)}function Y(t,e){t&1&&Ov(0,`nb-toastr-prevent-duplicates`)}function J(t,e){t&1&&Ov(0,`nb-toastr-prevent-duplicates-behaviour`)}function K(t,e){t&1&&Ov(0,`nb-toastr-showcase`)}function Q(t,e){t&1&&Ov(0,`nb-toastr-statuses`)}function X(t,e){t&1&&Ov(0,`nb-toastr-limit`)}function Z(t,e){t&1&&Ov(0,`nb-toastr-actions`)}function tt(t,e){if(t&1&&(jd(0),MS(1,W,1,0,`nb-toastr-destroy-by-click`)(2,F,1,0,`nb-toastr-duration`)(3,z,1,0,`nb-toastr-icon`)(4,V,1,0,`nb-toastr-positions`)(5,Y,1,0,`nb-toastr-prevent-duplicates`)(6,J,1,0,`nb-toastr-prevent-duplicates-behaviour`)(7,K,1,0,`nb-toastr-showcase`)(8,Q,1,0,`nb-toastr-statuses`)(9,X,1,0,`nb-toastr-limit`)(10,Z,1,0,`nb-toastr-actions`),Ea()),t&2){let o,n=BS();gC(),NS((o=n.id())===`toastr/toastr-destroy-by-click.component`?1:o===`toastr/toastr-duration.component`?2:o===`toastr/toastr-icon.component`?3:o===`toastr/toastr-positions.component`?4:o===`toastr/toastr-prevent-duplicates.component`?5:o===`toastr/toastr-prevent-duplicates-behaviour.component`?6:o===`toastr/toastr-showcase.component`?7:o===`toastr/toastr-statuses.component`?8:o===`toastr/toastr-limit.component`?9:o===`toastr/toastr-actions.component`?10:-1)}}var u=class t{constructor(){this.id=u2.required();this.host=u2.required();this.providers=n[0].providers??[];this.overlays=/* @__PURE__ */ new Set([`toastr/toastr-destroy-by-click.component`,`toastr/toastr-duration.component`,`toastr/toastr-icon.component`,`toastr/toastr-positions.component`,`toastr/toastr-prevent-duplicates.component`,`toastr/toastr-prevent-duplicates-behaviour.component`,`toastr/toastr-showcase.component`,`toastr/toastr-statuses.component`,`toastr/toastr-limit.component`,`toastr/toastr-actions.component`])}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-toastr-examples`]],hostAttrs:[1,`ngd-examples`],hostVars:2,hostBindings:function(o,n){o&2&&Xv(`ngd-examples-overlays`,n.overlays.has(n.id()))},inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,n){o&1&&mv(0,tt,11,1,`ng-container`,0),o&2&&Rv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,p$1,T$2,h$1,b,u$1,k,T,T$1,p,v],encapsulation:2})}};var A={type:`tabs`,name:`Toastr`,slag:`modals-overlays_toastr`,description:`## NbToastrService

Shows toast notifications.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var L=[{kind:`service`,name:`NbToastrService`,module:`@liquid-js/lyr-core`,playground:[{markup:`<button nbButton (click)="toastrService.show('Your changes were saved.', 'Saved', options())">Show a toast</button>`}],providers:`provideNbToastr()`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`toastr/toastr-showcase.component`,files:[`toastr/toastr-showcase.component.ts`,`toastr/toastr-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Position`,id:`toastr/toastr-positions.component`,files:[`toastr/toastr-positions.component.ts`,`toastr/toastr-positions.component.html`]}},{type:`stacked-example`,content:{name:`Status`,id:`toastr/toastr-statuses.component`,files:[`toastr/toastr-statuses.component.ts`,`toastr/toastr-statuses.component.html`]}},{type:`stacked-example`,content:{name:`Duration`,id:`toastr/toastr-duration.component`,files:[`toastr/toastr-duration.component.ts`,`toastr/toastr-duration.component.html`]}},{type:`stacked-example`,content:{name:`Destroy by click`,id:`toastr/toastr-destroy-by-click.component`,files:[`toastr/toastr-destroy-by-click.component.ts`,`toastr/toastr-destroy-by-click.component.html`]}},{type:`stacked-example`,content:{name:`Prevent duplicates`,id:`toastr/toastr-prevent-duplicates.component`,files:[`toastr/toastr-prevent-duplicates.component.ts`,`toastr/toastr-prevent-duplicates.component.html`]}},{type:`stacked-example`,content:{name:`Prevent duplicates behaviour`,id:`toastr/toastr-prevent-duplicates-behaviour.component`,files:[`toastr/toastr-prevent-duplicates-behaviour.component.ts`,`toastr/toastr-prevent-duplicates-behaviour.component.html`]}},{type:`stacked-example`,content:{name:`Prevent duplicates behaviour`,id:`toastr/toastr-limit.component`,files:[`toastr/toastr-limit.component.ts`]}},{type:`stacked-example`,content:{name:`Has icon`,id:`toastr/toastr-icon.component`,files:[`toastr/toastr-icon.component.ts`,`toastr/toastr-icon.component.html`]}},{type:`stacked-example`,content:{name:`Actions`,id:`toastr/toastr-actions.component`,files:[`toastr/toastr-actions.component.ts`,`toastr/toastr-actions.component.html`]}}],props:[],methods:[{name:`control`,isDocsPrivate:!1,shortDescription:"`show` with the `control` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]},{name:`danger`,isDocsPrivate:!1,shortDescription:"`show` with the `danger` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]},{name:`default`,isDocsPrivate:!1,shortDescription:"`show` with the `basic` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]},{name:`info`,isDocsPrivate:!1,shortDescription:"`show` with the `info` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]},{name:`primary`,isDocsPrivate:!1,shortDescription:"`show` with the `primary` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]},{name:`show`,isDocsPrivate:!1,shortDescription:"Shows a toast and returns its ref, or `undefined` when `preventDuplicates` drops it.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:`the toast's text`},{name:`title`,type:`string`,shortDescription:``,description:`its title, above the text`},{name:`userConfig`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:"an `NbToastrConfig`'s options over `provideNbToastr()`'s, e.g. its `status`, `icon`\nor `duration`; `success()` and the other statuses' methods take them too"}]},{name:`success`,isDocsPrivate:!1,shortDescription:"`show` with the `success` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]},{name:`warning`,isDocsPrivate:!1,shortDescription:"`show` with the `warning` status.",description:``,type:[`NbToastRef | undefined`],isStatic:!1,params:[{name:`message`,type:`string`,shortDescription:``,description:``},{name:`title`,type:`string`,shortDescription:``,description:``},{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]}],slag:`nbtoastrservice`,overview:[{type:`text`,content:[{source:`## NbToastrService

Shows toast notifications.`,title:`NbToastrService`,fragment:`nbtoastrservice`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`toastr/toastr-showcase.component`,files:[`toastr/toastr-showcase.component.ts`,`toastr/toastr-showcase.component.html`]}},{type:`text`,content:[{source:"`NbToastrService.show(message, title, config)` takes a message; the title and config are optional.\n\n### Installation\n\nAdd `provideNbToastr()` to the application providers:\n```ts\nbootstrapApplication(AppComponent, {\n  providers: [provideNbToastr(config)],\n});\n```\n\n### Usage\n\n`NbToastrService.show(...)` renders a toast and returns its `NbToastRef`, whose `close` method closes it:\n\n```ts\nconst toastRef: NbToastRef = this.toastrService.show(...);\ntoastRef.close();\n```\n\nThe config's options:\n\n`position` - where on the screen the toast appears: at a corner, by the layout's direction (`top-end`) or its sides\n(`top-right`), or centred at the top or the bottom (`top-center`, `bottom-center`), where it slides in from that edge.\nDefault is `top-end`. The theme's `toastr-offset` keeps toasts clear of what's fixed at the screen's edges, e.g.\n`calc(var(--header-height) + 0.5rem) 1.5rem 0` below a fixed header; each toast has a margin of 0.5rem besides. At the\nbottom, toasts show above a fixed `nb-layout-footer`, e.g. a phone's tab bar, by its height.",title:`NbToastrService.showmessage, title,`,fragment:`nbtoastrservice-showmessage-title`}]},{type:`stacked-example`,content:{name:`Position`,id:`toastr/toastr-positions.component`,files:[`toastr/toastr-positions.component.ts`,`toastr/toastr-positions.component.html`]}},{type:`text`,content:[{source:"`status` - the colour and icon of the toast.\nDefault is `basic`.",title:`status -`,fragment:`status`}]},{type:`stacked-example`,content:{name:`Status`,id:`toastr/toastr-statuses.component`,files:[`toastr/toastr-statuses.component.ts`,`toastr/toastr-statuses.component.html`]}},{type:`text`,content:[{source:"`duration` - how long the toast stays, in ms. `0` keeps it until it's closed: by a click, its close button or\nan action.\nDefault is 3000.",title:`duration -`,fragment:`duration`}]},{type:`stacked-example`,content:{name:`Duration`,id:`toastr/toastr-duration.component`,files:[`toastr/toastr-duration.component.ts`,`toastr/toastr-duration.component.html`]}},{type:`text`,content:[{source:"`destroyByClick` - a click on the toast closes it.\nDefault is true.",title:`destroyByClick -`,fragment:`destroybyclick`}]},{type:`stacked-example`,content:{name:`Destroy by click`,id:`toastr/toastr-destroy-by-click.component`,files:[`toastr/toastr-destroy-by-click.component.ts`,`toastr/toastr-destroy-by-click.component.html`]}},{type:`text`,content:[{source:"`preventDuplicates` - drops a toast with the same title, message and status as one shown; `show` then returns\n`undefined`.\nDefault is false.",title:`preventDuplicates -`,fragment:`preventduplicates`}]},{type:`stacked-example`,content:{name:`Prevent duplicates`,id:`toastr/toastr-prevent-duplicates.component`,files:[`toastr/toastr-prevent-duplicates.component.ts`,`toastr/toastr-prevent-duplicates.component.html`]}},{type:`text`,content:[{source:"`duplicatesBehaviour` - what a duplicate is compared with: the previous toast (`previous`) or all visible ones\n(`all`).",title:`duplicatesBehaviour -`,fragment:`duplicatesbehaviour`}]},{type:`stacked-example`,content:{name:`Prevent duplicates behaviour`,id:`toastr/toastr-prevent-duplicates-behaviour.component`,files:[`toastr/toastr-prevent-duplicates-behaviour.component.ts`,`toastr/toastr-prevent-duplicates-behaviour.component.html`]}},{type:`text`,content:[{source:"`limit` - how many toasts a position shows at once; the oldest goes when a new one exceeds it. Unlimited by\ndefault.",title:`limit -`,fragment:`limit`}]},{type:`stacked-example`,content:{name:`Prevent duplicates behaviour`,id:`toastr/toastr-limit.component`,files:[`toastr/toastr-limit.component.ts`]}},{type:`text`,content:[{source:"`icon` - a custom icon, by name or config; the status's icon by default. `hasIcon: false`, or `icon: ''`, leaves\nit out.",title:`icon -`,fragment:`icon`}]},{type:`stacked-example`,content:{name:`Has icon`,id:`toastr/toastr-icon.component`,files:[`toastr/toastr-icon.component.ts`,`toastr/toastr-icon.component.html`]}},{type:`text`,content:[{source:"`actions` - buttons under the message (or at its end, by the theme), e.g. to undo what the toast tells about. The toast closes after an action\n(unless it sets `close: false`); an action that returns a promise shows a loading button until it completes. The\ntoast's timer is paused while the focus is in it, or an action runs.",title:`actions -`,fragment:`actions`}]},{type:`stacked-example`,content:{name:`Actions`,id:`toastr/toastr-actions.component`,files:[`toastr/toastr-actions.component.ts`,`toastr/toastr-actions.component.html`]}},{type:`text`,content:[{source:"### Layout\n\nThe theme lays toasts out, e.g. as a platform's snackbars, with no CSS of the app's own:\n\n- `toastr-width` (by default `27.125rem`), within `toastr-min-width` and `toastr-max-width`: `fit-content` makes a\n  toast as wide as its text; `toastr-margin` keeps toasts apart and from the screen's edges;\n- `toastr-message-position`: `auto`, under the title with an icon and beside it without; `below` the title; or\n  `inline`, on one line with the title, both cut short with an ellipsis;\n- `toastr-actions-position`: on a line of their own at the `bottom`, or at the `end` of the message's line, while\n  the title and the message fit beside them, and otherwise under the message, at the end;\n- `toastr-animation`: toasts `slide` in from the screen's edge, `rise` a little from it and fade, or `fade`.\n\n```scss\n$nb-themes: nb-register-theme(\n  (\n    toastr-width: fit-content,\n    toastr-max-width: 36rem,\n    toastr-message-position: inline,\n    toastr-actions-position: end,\n    toastr-animation: rise,\n  ),\n  default,\n  default\n);\n```\n\nThe toast's own layout rules are weaker than an app's, so a theme's CSS for its parts wins over them.",title:`Layout`,fragment:`layout`}]}]},{kind:`component`,name:`NbToastComponent`,selector:`nb-toast`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`toastr-width`,description:``,value:`27.125rem`},{name:`toastr-min-width`,description:``,value:`0`},{name:`toastr-max-width`,description:``,value:`100%`},{name:`toastr-margin`,description:``,value:`0.5rem`},{name:`toastr-small-min-width`,description:``,value:`0`,parent:`toastr-min-width`},{name:`toastr-small-margin`,description:``,value:`0.5rem`,parent:`toastr-margin`},{name:`toastr-message-position`,description:``,value:`auto`},{name:`toastr-actions-position`,description:``,value:`bottom`},{name:`toastr-animation`,description:``,value:`slide`},{name:`toastr-border-style`,description:``,value:`solid`},{name:`toastr-border-width`,description:``,value:`1px`},{name:`toastr-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`toastr-padding`,description:``,value:`1rem`},{name:`toastr-shadow`,description:``,value:`0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`,parent:`shadow`},{name:`toastr-icon-size`,description:``,value:`1.5rem`},{name:`toastr-icon-container-size`,description:``,value:`2.5rem`},{name:`toastr-icon-gap`,description:``,value:`1.25rem`},{name:`toastr-enter-animation-duration`,description:``,value:`100ms`},{name:`toastr-enter-animation-timing-function`,description:``,value:`linear`},{name:`toastr-leave-animation-duration`,description:``,value:`100ms`},{name:`toastr-leave-animation-timing-function`,description:``,value:`linear`},{name:`toastr-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-2-font-family`},{name:`toastr-text-font-size`,description:``,value:`0.8125rem`,parent:`text-paragraph-2-font-size`},{name:`toastr-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-2-font-weight`},{name:`toastr-text-line-height`,description:``,value:`1.125rem`,parent:`text-paragraph-2-line-height`},{name:`toastr-title-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-subtitle-font-family`},{name:`toastr-title-text-font-size`,description:``,value:`0.9375rem`,parent:`text-subtitle-font-size`},{name:`toastr-title-text-font-weight`,description:``,value:`600`,parent:`text-subtitle-font-weight`},{name:`toastr-title-text-line-height`,description:``,value:`1.5rem`,parent:`text-subtitle-line-height`},{name:`toastr-basic-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-basic-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`toastr-basic-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`toastr-icon-basic-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-icon-basic-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`toastr-destroyable-basic-hover-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-destroyable-basic-hover-border-color`,description:``,value:`#edf1f7`,parent:`border-basic-color-3`},{name:`toastr-primary-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`toastr-primary-border-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`toastr-primary-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`toastr-icon-primary-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-icon-primary-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`toastr-destroyable-primary-hover-background-color`,description:``,value:`#5c89e4`,parent:`color-primary-hover`},{name:`toastr-destroyable-primary-hover-border-color`,description:``,value:`#5c89e4`,parent:`color-primary-hover`},{name:`toastr-success-background-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`toastr-success-border-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`toastr-success-text-color`,description:``,value:`#ffffff`,parent:`text-control-success-color`},{name:`toastr-icon-success-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-icon-success-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`toastr-destroyable-success-hover-background-color`,description:``,value:`#3ae195`,parent:`color-success-hover`},{name:`toastr-destroyable-success-hover-border-color`,description:``,value:`#3ae195`,parent:`color-success-hover`},{name:`toastr-info-background-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`toastr-info-border-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`toastr-info-text-color`,description:``,value:`#ffffff`,parent:`text-control-info-color`},{name:`toastr-icon-info-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-icon-info-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`toastr-destroyable-info-hover-background-color`,description:``,value:`#42aaff`,parent:`color-info-hover`},{name:`toastr-destroyable-info-hover-border-color`,description:``,value:`#42aaff`,parent:`color-info-hover`},{name:`toastr-warning-background-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`toastr-warning-border-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`toastr-warning-text-color`,description:``,value:`#ffffff`,parent:`text-control-warning-color`},{name:`toastr-icon-warning-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-icon-warning-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`toastr-destroyable-warning-hover-background-color`,description:``,value:`#ffc94d`,parent:`color-warning-hover`},{name:`toastr-destroyable-warning-hover-border-color`,description:``,value:`#ffc94d`,parent:`color-warning-hover`},{name:`toastr-danger-background-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`toastr-danger-border-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`toastr-danger-text-color`,description:``,value:`#ffffff`,parent:`text-control-danger-color`},{name:`toastr-icon-danger-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`toastr-icon-danger-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`toastr-destroyable-danger-hover-background-color`,description:``,value:`#ff708d`,parent:`color-danger-hover`},{name:`toastr-destroyable-danger-hover-border-color`,description:``,value:`#ff708d`,parent:`color-danger-hover`},{name:`toastr-control-background-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`toastr-control-border-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`toastr-control-text-color`,description:``,value:`#222b45`,parent:`color-basic-800`},{name:`toastr-icon-control-background-color`,description:``,value:`#ffffff`,parent:`color-control-default`},{name:`toastr-icon-control-color`,description:``,value:`#222b45`,parent:`color-basic-800`},{name:`toastr-destroyable-control-hover-background-color`,description:``,value:`#f7f9fc`,parent:`color-control-hover`},{name:`toastr-destroyable-control-hover-border-color`,description:``,value:`#f7f9fc`,parent:`color-control-hover`}]}],liveExamples:[],props:[{name:`closeClick`,isDocsPrivate:!0,shortDescription:`Emits on a click on its close button.`,kind:`output`,type:`void`,isStatic:!1,required:null},{name:`destroy`,isDocsPrivate:!0,shortDescription:`Emits when the toast closes.`,kind:`output`,type:`void`,isStatic:!1,required:null},{name:`hasIcon`,shortDescription:"Whether the toast shows an icon: unless `hasIcon` is off, or its icon is `''` or a config without a name.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`holdChange`,shortDescription:"Whether the toast's auto-dismiss timer is paused: the pointer is over it (with `pauseOnHover`), the focus is in it,\nor an action runs.",kind:`output`,type:`boolean`,isStatic:!1,required:null},{name:`pointerEnter`,isDocsPrivate:!0,shortDescription:`Emits when the pointer comes over the toast, whose timer holds meanwhile.`,kind:`output`,type:`void`,isStatic:!1,required:null},{name:`pointerLeave`,isDocsPrivate:!0,shortDescription:`Emits when the pointer leaves the toast.`,kind:`output`,type:`void`,isStatic:!1,required:null},{name:`ref`,shortDescription:`The toast's ref, which actions get; set by its container.`,kind:`property`,type:`NbToastRef`,isStatic:!1,required:null},{name:`toast`,isDocsPrivate:!0,shortDescription:`The toast it shows, with its title, message and config.`,kind:`input`,type:`NbToast`,isStatic:!1,required:!0},{name:`toastClick`,isDocsPrivate:!0,shortDescription:`Emits on a click on the toast.`,kind:`output`,type:`void`,isStatic:!1,required:null}],methods:[{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onCloseClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`MouseEvent`,shortDescription:``,description:``}]},{name:`onMouseEnter`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onMouseLeave`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbtoastcomponent`,overview:[{type:`text`,content:[{source:"## NbToastComponent\n\nA toast, as `NbToastrService` shows it. A `danger` or `warning` toast is a live `alert`, announced at once; the\nothers are a polite `status`. Its auto-dismiss timer pauses while the focus is in it, an action runs, or (with\n`pauseOnHover`) the pointer is over it. The theme lays it out: its width, where its message and actions go, and how\nit comes and goes; its own layout rules are weaker than an app's CSS.",title:`NbToastComponent`,fragment:`nbtoastcomponent`}]}]},{kind:`class`,name:`NbToastrConfig`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`actions`,shortDescription:`Buttons shown under the message, e.g. to undo what the toast tells about. While the focus is in a toast, or an
action runs, its auto-dismiss timer is paused; the full duration starts again after.`,kind:`property`,type:`NbToastAction[]`,isStatic:!1,required:null},{name:`closeButton`,shortDescription:"Renders a close button in the top-end corner of the toast that destroys it, its icon the components' defaults'\n`closeIcon`, e.g. a platform look's.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`closeButtonLabel`,isDocsPrivate:!1,shortDescription:"Accessible label of the close button; the `toastr` text of `NbTextsService` by default.",kind:`property`,type:`string`,isStatic:!1,required:null},{name:`destroyByClick`,shortDescription:`A click on the toast closes it.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`duplicatesBehaviour`,shortDescription:"What `preventDuplicates` compares a toast with: the previous toast, or all the visible ones.",kind:`property`,type:`NbDuplicateToastBehaviour`,isStatic:!1,required:null,control:{kind:`select`,options:[`previous`,`all`]},default:`previous`},{name:`duration`,shortDescription:"How long the toast stays, in ms. `0` keeps it until it's closed by a click, the close button or an action.",kind:`property`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:3e3},{name:`hasIcon`,shortDescription:"Shows the toast's icon; `false` leaves it out, as `icon: ''` does, and lays the toast out without it.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`icon`,shortDescription:"A custom icon, by name or config. By default the status's icon, from `statusIcons` or the built-in ones; `''`\nfor none.",kind:`property`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`},default:`email`},{name:`limit`,shortDescription:`How many toasts a position shows at once; the oldest goes when a new one exceeds it. Unlimited by default.`,kind:`property`,type:`number`,isStatic:!1,required:null,control:{kind:`number`}},{name:`pauseOnHover`,shortDescription:`Pauses the auto-dismiss timer while the pointer is over the toast.
The full duration starts again once the pointer leaves.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`position`,shortDescription:"Where on the screen the toast appears: at a corner, or centred at the top or the bottom (`top-center`,\n`bottom-center`). Toasts in one place stack, the newest nearest the screen's edge.",kind:`property`,type:`NbGlobalPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top-right`,`top-left`,`bottom-right`,`bottom-left`,`top-center`,`bottom-center`,`top-start`,`top-end`,`bottom-start`,`bottom-end`]},default:`top-end`},{name:`preventDuplicates`,shortDescription:"Drops a toast with the same title, message and status as the one `duplicatesBehaviour` compares it with;\n`show` then returns `undefined`.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`status`,shortDescription:"The colour and icon of the toast. A `danger` or `warning` toast is announced as an alert, the others politely.",kind:`property`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`},{name:`statusIcons`,shortDescription:"Replaces the built-in status icons for the statuses it lists, unless a toast sets its own `icon`.",kind:`property`,type:`Partial<Record<NbComponentStatus, string | NbIconConfig>>`,isStatic:!1,required:null},{name:`toastClass`,isDocsPrivate:!1,shortDescription:`A class added to the toast's element.`,kind:`property`,type:`string`,isStatic:!1,required:null,default:``}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbToastrConfig`],isStatic:!1,params:[{name:`config`,type:`Partial<NbToastrConfig>`,shortDescription:``,description:``}]}],slag:`nbtoastrconfig`,overview:[{type:`text`,content:[{source:"## NbToastrConfig\n\nA toast's options: the app's defaults from `provideNbToastr()`, which `NbToastrService.show` takes overrides of.",title:`NbToastrConfig`,fragment:`nbtoastrconfig`}]}]}];var G={"toastr/toastr-showcase.component.ts":`import { Component, inject } from '@angular/core'
import { NbComponentStatus, NbGlobalPhysicalPosition, NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-showcase',
    templateUrl: './toastr-showcase.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrShowcaseComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    positions = NbGlobalPhysicalPosition

    showToast(position: NbGlobalPhysicalPosition, status: NbComponentStatus) {
        this.index += 1
        this.toastrService.show(status || 'Success', \`Toast \${this.index}\`, { position, status })
    }
}
`,"toastr/toastr-showcase.component.html":`<button nbButton
    (click)="showToast(positions.TOP_RIGHT, 'success')">Top Right</button>
<button nbButton
    (click)="showToast(positions.BOTTOM_LEFT, 'info')">Bottom left</button>
`,"toastr/toastr-positions.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbGlobalLogicalPosition,
    NbGlobalPhysicalPosition,
    NbGlobalPosition,
    NbToastrService,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-positions',
    templateUrl: './toastr-positions.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrPositionsComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    physicalPositions = NbGlobalPhysicalPosition
    logicalPositions = NbGlobalLogicalPosition

    showToast(position: NbGlobalPosition) {
        this.toastrService.show('This is super toast message', \`This is toast number: \${++this.index}\`, { position })
    }
}
`,"toastr/toastr-positions.component.html":`<button nbButton
    (click)="showToast(physicalPositions.TOP_RIGHT)">Top Right</button>
<button nbButton
    (click)="showToast(physicalPositions.BOTTOM_RIGHT)">Bottom Right</button>
<button nbButton
    (click)="showToast(physicalPositions.TOP_LEFT)">Top Left</button>
<button nbButton
    (click)="showToast(physicalPositions.BOTTOM_LEFT)">Bottom Left</button>
<button nbButton
    (click)="showToast(logicalPositions.TOP_END)">Top End</button>
<button nbButton
    (click)="showToast(logicalPositions.BOTTOM_END)">Bottom End</button>
<button nbButton
    (click)="showToast(logicalPositions.TOP_START)">Top Start</button>
<button nbButton
    (click)="showToast(logicalPositions.BOTTOM_START)">Bottom Start</button>
<button nbButton
    (click)="showToast(logicalPositions.TOP_CENTER)">Top Center</button>
<button nbButton
    (click)="showToast(logicalPositions.BOTTOM_CENTER)">Bottom Center</button>
`,"toastr/toastr-statuses.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbToastrService,
    NbComponentStatus,
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-statuses',
    templateUrl: './toastr-statuses.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent]
})
export class ToastrStatusesComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showToast(status: NbComponentStatus) {
        this.toastrService.show(status, \`Toast: \${++this.index}\`, { status })
    }
}
`,"toastr/toastr-statuses.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <button nbButton
            status="basic"
            (click)="showToast('basic')">Basic</button>
        <button nbButton
            status="primary"
            (click)="showToast('primary')">Primary</button>
        <button nbButton
            status="success"
            (click)="showToast('success')">Success</button>
        <button nbButton
            status="info"
            (click)="showToast('info')">Info</button>
        <button nbButton
            status="warning"
            (click)="showToast('warning')">Warning</button>
        <button nbButton
            status="danger"
            (click)="showToast('danger')">Danger</button>
        <button nbButton
            status="control"
            (click)="showToast('control')">Control</button>
    </nb-card-body>
</nb-card>
`,"toastr/toastr-duration.component.ts":`import { Component, inject } from '@angular/core'
import { NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-duration',
    templateUrl: './toastr-duration.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrDurationComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showToast(duration: number) {
        this.toastrService.show('This is super toast message', \`This is toast number: \${++this.index}\`, { duration })
    }
}
`,"toastr/toastr-duration.component.html":`<button nbButton
    (click)="showToast(3000)">Default 3000ms</button>
<button nbButton
    (click)="showToast(1000)">1000ms</button>
<button nbButton
    (click)="showToast(0)">Infinite</button>
`,"toastr/toastr-destroy-by-click.component.ts":`import { Component, inject } from '@angular/core'
import { NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-destroy-by-click',
    templateUrl: './toastr-destroy-by-click.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrDestroyByClickComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showToast(destroyByClick: boolean) {
        this.toastrService.show('This is super toast message', \`This is toast number: \${++this.index}\`, { destroyByClick })
    }
}
`,"toastr/toastr-destroy-by-click.component.html":`<button nbButton
    (click)="showToast(true)">Destroy by click</button>
<button nbButton
    (click)="showToast(false)">Destroy by timeout only</button>
`,"toastr/toastr-prevent-duplicates.component.ts":`import { Component, inject } from '@angular/core'
import { NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-prevent-duplicates',
    templateUrl: './toastr-prevent-duplicates.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrPreventDuplicatesComponent {
    private readonly toastrService = inject(NbToastrService)

    showToast(preventDuplicates: boolean) {
        this.toastrService.show('This is super toast message', 'This is toast title', { preventDuplicates })
    }
}
`,"toastr/toastr-prevent-duplicates.component.html":`<button nbButton
    (click)="showToast(true)">Prevent duplicates</button>
<button nbButton
    (click)="showToast(false)">Without prevent duplicates</button>
`,"toastr/toastr-prevent-duplicates-behaviour.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbComponentStatus,
    NbDuplicateToastBehaviour,
    NbToastrService,
    NbButtonComponent,
    NbRadioGroupComponent,
    NbRadioComponent
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-toastr-prevent-duplicates-behaviour',
    templateUrl: './toastr-prevent-duplicates-behaviour.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent, NbRadioGroupComponent, FormsModule, NbRadioComponent]
})
export class ToastrPreventDuplicatesBehaviourComponent {
    private readonly toastrService = inject(NbToastrService)

    options = [
        { value: 'previous', label: 'Duplicate previous', checked: true },
        { value: 'all', label: 'Duplicate all' }
    ]

    option: NbDuplicateToastBehaviour = 'previous'

    showToast(message: string, status: NbComponentStatus) {
        this.toastrService.show(message, 'This is toast title', {
            preventDuplicates: true,
            duplicatesBehaviour: this.option,
            status
        })
    }
}
`,"toastr/toastr-prevent-duplicates-behaviour.component.html":`<button nbButton
    (click)="showToast('Toast 1', 'success')">Show toast 1</button>
<button nbButton
    (click)="showToast('Toast 2', 'danger')">Show toast 2</button>

<nb-radio-group [(ngModel)]="option">
    @for (option of options; track option) {
    <nb-radio [value]="option.value">
        {{ option.label }}
    </nb-radio>
    }
</nb-radio-group>
`,"toastr/toastr-limit.component.ts":`import { NbGlobalLogicalPosition, NbToastrService, NbButtonComponent } from '@liquid-js/lyr-core'
import { Component, inject } from '@angular/core'

@Component({
    selector: 'nb-toastr-limit',
    template: ' <button nbButton (click)="showToast()">Show only 3 toasts</button> ',
    imports: [NbButtonComponent]
})
export class ToastrLimitComponent {
    private readonly toastrService = inject(NbToastrService)

    i = 1

    showToast() {
        this.toastrService.show(\`Toast number \${this.i}\`, 'Toast with the limit', {
            limit: 3,
            position: NbGlobalLogicalPosition.TOP_END
        })
        this.i++
    }
}
`,"toastr/toastr-icon.component.ts":`import { Component, inject } from '@angular/core'
import { NbToastrService, NbIconConfig, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-icon',
    templateUrl: './toastr-icon.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrIconComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showDefaultIcon() {
        this.toastrService.show('Message', \`Toast: \${++this.index}\`)
    }

    showWithoutIcon() {
        this.toastrService.show('Message', \`Toast: \${++this.index}\`, { hasIcon: false })
    }

    showCustomIcon(icon: string) {
        const iconConfig: NbIconConfig = { icon, pack: 'icons' }
        this.toastrService.show('Message', \`Toast: \${++this.index}\`, { icon: iconConfig })
    }
}
`,"toastr/toastr-icon.component.html":`<button nbButton
    (click)="showDefaultIcon()">With icon</button>
<button nbButton
    (click)="showWithoutIcon()">Without icon</button>
<button nbButton
    (click)="showCustomIcon('headphones-outline')">Custom icon</button>
`,"toastr/toastr-actions.component.ts":`import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbToastrService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-actions',
    templateUrl: './toastr-actions.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrActionsComponent {
    private readonly toastrService = inject(NbToastrService)

    readonly archived = signal(0)

    archive() {
        this.archived.update((count) => count + 1)
        this.toastrService.success('The conversation was moved to the archive.', 'Archived', {
            duration: 6000,
            actions: [
                // Takes a moment, e.g. a request: the button is loading until it's done.
                { text: 'Undo', action: () => new Promise((resolve) => setTimeout(resolve, 1000)).then(() => this.archived.update((count) => count - 1)) }
            ]
        })
    }

    share() {
        this.toastrService.show('Anyone with the link can view the file.', 'Link copied', {
            duration: 0,
            closeButton: true,
            destroyByClick: false,
            actions: [
                { text: 'Settings', close: false, action: () => this.toastrService.info('Opening the sharing settings.') },
                { text: 'Stop sharing', status: 'danger', appearance: 'outline' }
            ]
        })
    }
}
`,"toastr/toastr-actions.component.html":`<button nbButton
    status="success"
    (click)="archive()">Archive ({{ archived() }} archived)</button>
<button nbButton
    (click)="share()">Copy link</button>
`};function ot(t,e){if(t&1&&Ov(0,`ngd-toastr-examples`,3),t&2){let o=BS(),n=o.$implicit,H=o.host;Rv(`id`,n)(`host`,H)}}function et(t,e){if(t&1&&MS(0,ot,1,2,`ngd-toastr-examples`,3),t&2){let n=e.$implicit;NS(n.split(`/`)[0]===`toastr`?0:-1)}}var h=class t{constructor(){this.frame=A;this.components=L;this.tab=kt()}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-components-modals-overlays-toastr-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(G)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,n){o&1&&(mv(0,et,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),o&2&&(gC(),Rv(`frame`,n.frame)(`tab`,n.tab),gC(),Rv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q$1,_e,K$1,u],encapsulation:2})}};export{h as default};