import{t as B}from"./chunk-DBsYnOKU.js";import{t as _}from"./chunk-8P-QL0Jh.js";import{t as w}from"./chunk-DMBAdV6x.js";import{t as h}from"./chunk-BTJ38LYT.js";import{t as x}from"./chunk-Ha93WA--.js";import{t as h$1}from"./chunk-SFznsuu5.js";import{t}from"./chunk-Bw_Mtu83.js";import{t as x$1}from"./chunk-DlNQdnSZ.js";import{t as B$1}from"./chunk-DlodE_jl.js";import{t as h$2}from"./chunk-BB_3xdTy.js";import{t as B$2}from"./chunk-CksFc3AF.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G$1}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q$1}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-D6HIL8rx.js";import"./chunk-Bsxai0OY.js";import"./chunk-6R-0wECo.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv,yo as qv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function $(o,e){o&1&&bv(0,`nb-dialog-auto-focus`)}function V(o,e){o&1&&bv(0,`nb-dialog-backdrop-click`)}function z(o,e){o&1&&bv(0,`nb-dialog-esc`)}function G(o,e){o&1&&bv(0,`nb-dialog-has-backdrop`)}function J(o,e){o&1&&bv(0,`nb-dialog-result`)}function Y(o,e){o&1&&bv(0,`nb-dialog-scroll`)}function K(o,e){o&1&&bv(0,`nb-dialog-showcase`)}function Q(o,e){o&1&&bv(0,`nb-dialog-template`)}function X(o,e){o&1&&bv(0,`nb-dialog-confirm`)}function Z(o,e){o&1&&bv(0,`nb-dialog-position`)}function oo(o,e){if(o&1&&(Fd(0),hS(1,$,1,0,`nb-dialog-auto-focus`)(2,V,1,0,`nb-dialog-backdrop-click`)(3,z,1,0,`nb-dialog-esc`)(4,G,1,0,`nb-dialog-has-backdrop`)(5,J,1,0,`nb-dialog-result`)(6,Y,1,0,`nb-dialog-scroll`)(7,K,1,0,`nb-dialog-showcase`)(8,Q,1,0,`nb-dialog-template`)(9,X,1,0,`nb-dialog-confirm`)(10,Z,1,0,`nb-dialog-position`),Ia()),o&2){let n,t=SS();iC(),mS((n=t.id())===`dialog/dialog-auto-focus.component`?1:n===`dialog/dialog-backdrop-click.component`?2:n===`dialog/dialog-esc.component`?3:n===`dialog/dialog-has-backdrop.component`?4:n===`dialog/dialog-result.component`?5:n===`dialog/dialog-scroll.component`?6:n===`dialog/dialog-showcase.component`?7:n===`dialog/dialog-template.component`?8:n===`dialog/dialog-confirm.component`?9:n===`dialog/dialog-position.component`?10:-1)}}var m=class o{constructor(){this.id=K$.required();this.host=K$.required();this.providers=t[0].providers??[];this.overlays=/* @__PURE__ */ new Set([`dialog/dialog-auto-focus.component`,`dialog/dialog-backdrop-click.component`,`dialog/dialog-esc.component`,`dialog/dialog-has-backdrop.component`,`dialog/dialog-result.component`,`dialog/dialog-scroll.component`,`dialog/dialog-showcase.component`,`dialog/dialog-template.component`,`dialog/dialog-confirm.component`,`dialog/dialog-position.component`])}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=Y_({type:o,selectors:[[`ngd-dialog-examples`]],hostAttrs:[1,`ngd-examples`],hostVars:2,hostBindings:function(n,t){n&2&&qv(`ngd-examples-overlays`,t.overlays.has(t.id()))},inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,oo,11,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,x$1,B$1,h$2,B$2,B,_,w,h,x,h$1],encapsulation:2})}};var A={type:`tabs`,name:`Dialog`,slag:`modals-overlays_dialog`,description:`## NbDialogService

Opens dialogs: a component or a template over the page, centred by default, with a backdrop that makes it modal.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var U=[{kind:`service`,name:`NbDialogService`,module:`@liquid-js/lyr-core`,playground:[{markup:`<ng-template #dialog let-ref="dialogRef">
  <nb-card>
    <nb-card-header>Discard the draft?</nb-card-header>
    <nb-card-body>The message you started will be deleted.</nb-card-body>
    <nb-card-footer>
      <button nbButton ghost (click)="ref.close()">Cancel</button>
      <button nbButton status="danger" (click)="ref.close()">Discard</button>
    </nb-card-footer>
  </nb-card>
</ng-template>
<button nbButton (click)="dialogService.open(dialog, options())">Open dialog</button>`}],providers:`provideNbDialog()`,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`overlay-backdrop-background-color`,description:``,value:`rgba(0, 0, 0, 0.35)`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`dialog/dialog-showcase.component`,files:[`dialog/dialog-showcase.component.ts`,`dialog/components/showcase-dialog.component.ts`,`dialog/components/showcase-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Template ref`,id:`dialog/dialog-template.component`,files:[`dialog/dialog-template.component.ts`,`dialog/dialog-template.component.html`]}},{type:`stacked-example`,content:{name:`Result`,id:`dialog/dialog-result.component`,files:[`dialog/dialog-result.component.ts`,`dialog/dialog-result.component.html`,`dialog/components/name-prompt-dialog.component.ts`,`dialog/components/name-prompt-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Backdrop`,id:`dialog/dialog-has-backdrop.component`,files:[`dialog/dialog-has-backdrop.component.ts`,`dialog/dialog-has-backdrop.component.html`,`dialog/components/has-backdrop-dialog.component.ts`,`dialog/components/has-backdrop-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Backdrop click`,id:`dialog/dialog-backdrop-click.component`,files:[`dialog/dialog-backdrop-click.component.ts`,`dialog/dialog-backdrop-click.component.html`,`dialog/components/backdrop-click-dialog.component.ts`,`dialog/components/backdrop-click-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Escape hit`,id:`dialog/dialog-esc.component`,files:[`dialog/dialog-esc.component.ts`,`dialog/dialog-esc.component.html`,`dialog/components/esc-dialog.component.ts`,`dialog/components/esc-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Scroll`,id:`dialog/dialog-scroll.component`,files:[`dialog/dialog-scroll.component.ts`,`dialog/dialog-scroll.component.html`,`dialog/components/scroll-dialog.component.ts`,`dialog/components/scroll-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Auto focus`,id:`dialog/dialog-auto-focus.component`,files:[`dialog/dialog-auto-focus.component.ts`,`dialog/dialog-auto-focus.component.html`,`dialog/components/auto-focus-dialog.component.ts`,`dialog/components/auto-focus-dialog.component.html`]}},{type:`stacked-example`,content:{name:`Position`,id:`dialog/dialog-position.component`,files:[`dialog/dialog-position.component.ts`,`dialog/dialog-position.component.html`]}},{type:`stacked-example`,content:{name:`Confirm`,id:`dialog/dialog-confirm.component`,files:[`dialog/dialog-confirm.component.ts`,`dialog/dialog-confirm.component.html`]}}],props:[],methods:[{name:`confirm`,isDocsPrivate:!1,shortDescription:'Asks the user to confirm an action; resolves to `true` once they confirm and `action`, if given, completes,\n`false` when they press the cancel button, which may be a choice of its own, e.g. "Join the waitlist", or\n`undefined` when they close it otherwise, e.g. with Escape: either is falsy where only confirming counts.',description:`\`\`\`ts
const deleted = await this.dialogService.confirm({
  title: 'Delete the invoice?',
  message: "It can't be restored.",
  confirmText: 'Delete',
  status: 'danger',
  action: () => this.invoices.delete(id),
});
\`\`\``,type:[`Promise<boolean | undefined>`],isStatic:!1,params:[{name:`options`,type:`NbConfirmDialogOptions`,shortDescription:``,description:"what it asks, and its buttons: an `NbConfirmDialogOptions`"},{name:`userConfig`,type:`Partial<NbDialogConfig>`,shortDescription:``,description:"the dialog's config, as `open()` takes it, e.g. `{ position: 'top', positionOffset: '6rem' }`"}]},{name:`open`,isDocsPrivate:!1,shortDescription:"Opens a dialog with the component or template. `R` is the type of the result the dialog closes with, which\n`onClose` emits, e.g. `open<EditComponent, Customer>(EditComponent)`.",description:``,type:[`NbDialogRef<T, R>`],isStatic:!1,params:[{name:`content`,type:`Type<T> | TemplateRef<T>`,shortDescription:``,description:`the component or template the dialog shows`},{name:`userConfig`,type:`Partial<NbDialogConfig<Partial<T> | string>>`,shortDescription:``,description:"an `NbDialogConfig`'s options over `provideNbDialog()`'s, e.g. its `context`, `position`\nor `dialogClass`"}]}],slag:`nbdialogservice`,overview:[{type:`text`,content:[{source:`## NbDialogService

Opens dialogs: a component or a template over the page, centred by default, with a backdrop that makes it modal.`,title:`NbDialogService`,fragment:`nbdialogservice`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`dialog/dialog-showcase.component`,files:[`dialog/dialog-showcase.component.ts`,`dialog/components/showcase-dialog.component.ts`,`dialog/components/showcase-dialog.component.html`]}},{type:`text`,content:[{source:`\`open\` takes the component or template and an optional configuration, and returns an \`NbDialogRef\` to close the
dialog with and to get its result from.

### Installation

Add \`provideNbDialog()\` to the application providers:
\`\`\`ts
bootstrapApplication(AppComponent, {
  providers: [provideNbDialog(config)],
});
\`\`\`
In a lazy loaded route, add \`provideNbDialog()\` to the route's \`providers\` instead, so the route gets its own instance.

### Usage

\`\`\`ts
const dialogRef = this.dialogService.open(MyDialogComponent, { ... });
\`\`\`

\`NbDialogRef\` holds the rendered component, closes the dialog and emits its result. The dialog's component can
inject it:

\`\`\`ts
this.dialogService.open(MyDialogComponent, { ... });

// my-dialog.component.ts
constructor(protected dialogRef: NbDialogRef) {
}

close() {
  this.dialogRef.close();
}
\`\`\`

A dialog can be a template instead of a component:`,title:`open takes`,fragment:`open-takes`}]},{type:`stacked-example`,content:{name:`Template ref`,id:`dialog/dialog-template.component`,files:[`dialog/dialog-template.component.ts`,`dialog/dialog-template.component.html`]}},{type:`text`,content:[{source:"The dialog closes with a result, `dialogRef.close(result)`, which the opener gets from `onClose`:",title:`The dialog`,fragment:`the-dialog`}]},{type:`stacked-example`,content:{name:`Result`,id:`dialog/dialog-result.component`,files:[`dialog/dialog-result.component.ts`,`dialog/dialog-result.component.html`,`dialog/components/name-prompt-dialog.component.ts`,`dialog/components/name-prompt-dialog.component.html`]}},{type:`text`,content:[{source:"`onClose` emits `unknown` unless `open` is told the result's type, after the content's:\n\n```ts\nthis.dialogService\n  .open<EditCustomerComponent, Customer>(EditCustomerComponent, { context: { customer } })\n  .onClose.subscribe((saved) => saved && this.save(saved));\n```\n\n### Configuration\n\n`open` takes options, and `provideNbDialog({ ... })` sets their defaults:\n\n`context` - data for the content: a component gets its properties as its inputs, a template gets it as\n`$implicit`.\n\n```ts\nthis.dialogService.open(template, { context: 'Saved.' });\n```\n\n```html\n<ng-template let-message>\n  {{ message }}\n</ng-template>\n```\n\n`hasBackdrop` - covers the page behind the dialog with a backdrop, so only the dialog can be used until it closes.\nDefault is true. Without it the page stays usable while the dialog is open, e.g. for a notice.",title:`onClose emits`,fragment:`onclose-emits`}]},{type:`stacked-example`,content:{name:`Backdrop`,id:`dialog/dialog-has-backdrop.component`,files:[`dialog/dialog-has-backdrop.component.ts`,`dialog/dialog-has-backdrop.component.html`,`dialog/components/has-backdrop-dialog.component.ts`,`dialog/components/has-backdrop-dialog.component.html`]}},{type:`text`,content:[{source:"`closeOnBackdropClick` - closes the dialog with a click on the backdrop, outside the dialog. Default is true. Turn it\noff where a stray click shouldn't lose what's in the dialog, e.g. a half-filled form.",title:`closeOnBackdropClick -`,fragment:`closeonbackdropclick`}]},{type:`stacked-example`,content:{name:`Backdrop click`,id:`dialog/dialog-backdrop-click.component`,files:[`dialog/dialog-backdrop-click.component.ts`,`dialog/dialog-backdrop-click.component.html`,`dialog/components/backdrop-click-dialog.component.ts`,`dialog/components/backdrop-click-dialog.component.html`]}},{type:`text`,content:[{source:"`closeOnEsc` - closes the dialog with Escape. Default is true. Without it Escape leaves the dialog open, and it closes\nfrom its own buttons or a click on the backdrop.",title:`closeOnEsc -`,fragment:`closeonesc`}]},{type:`stacked-example`,content:{name:`Escape hit`,id:`dialog/dialog-esc.component`,files:[`dialog/dialog-esc.component.ts`,`dialog/dialog-esc.component.html`,`dialog/components/esc-dialog.component.ts`,`dialog/components/esc-dialog.component.html`]}},{type:`text`,content:[{source:`\`closeOnNavigation\` - closes the dialog when a navigation leaves its page, e.g. with the browser's back button. A
navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open. Default is
false.

\`hasScroll\` - lets the page behind the dialog scroll while it's open. Default is false: the page stays where it is
until the dialog closes. Open each dialog and try to scroll the page.`,title:`closeOnNavigation -`,fragment:`closeonnavigation`}]},{type:`stacked-example`,content:{name:`Scroll`,id:`dialog/dialog-scroll.component`,files:[`dialog/dialog-scroll.component.ts`,`dialog/dialog-scroll.component.html`,`dialog/components/scroll-dialog.component.ts`,`dialog/components/scroll-dialog.component.html`]}},{type:`text`,content:[{source:`\`autoFocus\` - focuses the dialog's first focusable element once it opens. Default is true. Without it a modal
dialog takes the focus itself, e.g. so a phone doesn't open its keyboard for a field, and Tab goes to its first
element; either way the focus stays in it while it's open, and returns to the element that opened it when it
closes. A dialog without a backdrop, e.g. a notice, leaves the focus where it is without it.`,title:`autoFocus -`,fragment:`autofocus`}]},{type:`stacked-example`,content:{name:`Auto focus`,id:`dialog/dialog-auto-focus.component`,files:[`dialog/dialog-auto-focus.component.ts`,`dialog/dialog-auto-focus.component.html`,`dialog/components/auto-focus-dialog.component.ts`,`dialog/components/auto-focus-dialog.component.html`]}},{type:`text`,content:[{source:"`position` - where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start` or\n`top-right`, with `positionOffset` as the space between it and the window's edges. A dialog without a backdrop in a\ncorner suits notices such as a cookie consent.",title:`position -`,fragment:`position`}]},{type:`stacked-example`,content:{name:`Position`,id:`dialog/dialog-position.component`,files:[`dialog/dialog-position.component.ts`,`dialog/dialog-position.component.html`]}},{type:`text`,content:[{source:"`sheet` - a sheet along the bottom of the screen, as a phone's: a card's details under the thumb, as wide as the\nscreen up to 36rem, flush with the bottom. It slides up as it opens and back down as it closes, rather than fading.\nOne that `closeOnBackdropClick` closes is swiped down to close too, once its content is scrolled to the top.\n```ts\nthis.dialogService.open(DetailsComponent, { sheet: true, closeOnBackdropClick: true })\n```\n\n`fullScreen` - the dialog over the whole window, e.g. a step that takes a phone's whole attention, its content\nfilling it with square corners. The content keeps clear of a phone's notch and home bar itself, e.g. with\n`padding-top: env(safe-area-inset-top)`.\n```ts\nthis.dialogService.open(RecordingComponent, { fullScreen: true, closeOnBackdropClick: false })\n```\n\n### Confirm dialog\n\n`confirm` asks the user to confirm an action and resolves to whether they did. Pass `action` to run it from the\ndialog: it stays open while the action runs, so a failed request can be retried, and closes once it succeeds.",title:`sheet -`,fragment:`sheet`}]},{type:`stacked-example`,content:{name:`Confirm`,id:`dialog/dialog-confirm.component`,files:[`dialog/dialog-confirm.component.ts`,`dialog/dialog-confirm.component.html`]}},{type:`text`,content:[{source:"Set the default button texts and status, e.g. to translate them, with `provideNbConfirmDialog`.",title:`Set the`,fragment:`set-the`}]}]},{kind:`class`,name:`NbDialogRef`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`componentRef`,shortDescription:`The rendered component, for a dialog opened with a component (not a template).`,kind:`property`,type:`ComponentRef<T>`,isStatic:!1,required:null},{name:`onBackdropClick`,shortDescription:`Emits the clicks on the backdrop, whether or not they close the dialog.`,kind:`property`,type:`Observable<MouseEvent>`,isStatic:!1,required:null},{name:`onClose`,shortDescription:"Emits the result the dialog closes with: `undefined` when it's closed without one, e.g. by its backdrop.",kind:`property`,type:`Observable<R | undefined>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbDialogRef`],isStatic:!1,params:[{name:`overlayRef`,type:`NbOverlayRef`,shortDescription:``,description:``},{name:`sheet`,type:``,shortDescription:``,description:`Whether the dialog is a sheet, which slides back down as it closes rather than fading.`}]},{name:`close`,isDocsPrivate:!1,shortDescription:"Closes the dialog: it fades out, then it's removed and `onClose` emits `res`. Closing it again meanwhile does\nnothing.",description:``,type:[`void`],isStatic:!1,params:[{name:`res`,type:`R`,shortDescription:``,description:``}]}],slag:`nbdialogref`,overview:[{type:`text`,content:[{source:"## NbDialogRef\n\nA dialog `NbDialogService.open` opened: `close` closes it with a result, which `onClose` emits, `componentRef` is\nthe rendered component, as with `NbWindowRef`, and `onBackdropClick` the clicks on its backdrop. The dialog's\ncomponent can inject it.",title:`NbDialogRef`,fragment:`nbdialogref`}]}]},{kind:`class`,name:`NbDialogConfig`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`ariaDescribedBy`,isDocsPrivate:!1,shortDescription:`Id of the element that describes the dialog, e.g. its message.`,kind:`property`,type:`string`,isStatic:!1,required:null},{name:`ariaLabelledBy`,isDocsPrivate:!1,shortDescription:`Id of the element that names the dialog, usually its title. Without it, the dialog is named by its card's header,
or else its first heading.`,kind:`property`,type:`string`,isStatic:!1,required:null},{name:`autoFocus`,shortDescription:`Focuses the dialog's first focusable element once it opens; \`true\` by default. Otherwise a modal dialog takes
the focus itself, and one without a backdrop leaves it where it was. A dialog with the focus keeps it while it's
open, and returns it where it was when it closes.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`backdropClass`,isDocsPrivate:!1,shortDescription:`Class of the backdrop element.`,kind:`property`,type:`string`,isStatic:!1,required:null,default:`overlay-backdrop`},{name:`closeOnBackdropClick`,shortDescription:"Closes the dialog with a click on the backdrop; `true` by default.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`closeOnEsc`,shortDescription:"Closes the dialog with Escape; `true` by default. Either way the dialog takes Escape from what's under it.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`closeOnNavigation`,shortDescription:"Closes the dialog when a navigation leaves its page, e.g. with the browser's back button; `false` by default.\nA navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`context`,shortDescription:"Data for the content: a component's inputs, or what a template gets as `$implicit`.",kind:`property`,type:`NbComponentContext<D>`,isStatic:!1,required:null},{name:`dialogClass`,isDocsPrivate:!1,shortDescription:`Class of the overlay pane around the dialog.`,kind:`property`,type:`string`,isStatic:!1,required:null,default:``},{name:`fullScreen`,shortDescription:"Shows the dialog over the whole window, e.g. a task that takes a phone's whole attention, its content filling it\nwith square corners; `position` and `positionOffset` don't apply. The content keeps clear of a phone's notch and\nhome bar itself, e.g. with `env(safe-area-inset-top)`.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`hasBackdrop`,shortDescription:"Shows a backdrop under the dialog, which makes it modal; `true` by default.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`hasScroll`,shortDescription:`Lets the page scroll under the dialog; by default it can't.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`position`,shortDescription:"Where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start`;\n`start` and `end` follow the layout direction.",kind:`property`,type:`NbDialogPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`center`,`top`,`bottom`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`top-right`,`top-left`,`bottom-right`,`bottom-left`]},default:`center`},{name:`positionOffset`,shortDescription:"Space between the dialog and the viewport edges it's placed against, e.g. `1rem`.",kind:`property`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``},{name:`role`,shortDescription:"The dialog's ARIA role: `dialog`, or `alertdialog` for one that asks the user to confirm or acknowledge something.",kind:`property`,type:`'dialog' | 'alertdialog'`,isStatic:!1,required:null,control:{kind:`select`,options:[`dialog`,`alertdialog`]},default:`dialog`},{name:`sheet`,shortDescription:"Shows the dialog as a sheet along the bottom of the screen, as a phone's: at the bottom whatever its `position`,\nas wide as the screen up to 36rem, its content's bottom corners square and its end clear of a phone's home bar.\nWith `closeOnBackdropClick`, it's swiped down to close too.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`viewContainerRef`,shortDescription:`Where the attached component should live in Angular's *logical* component tree.
This affects what is available for injection and the change detection order for the
component instantiated inside of the dialog. This does not affect where the dialog
content will be rendered.`,kind:`property`,type:`ViewContainerRef`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbDialogConfig`],isStatic:!1,params:[{name:`config`,type:`Partial<NbDialogConfig<D>>`,shortDescription:``,description:``}]}],slag:`nbdialogconfig`,overview:[{type:`text`,content:[{source:"## NbDialogConfig\n\nThe options of `NbDialogService.open`, and the defaults given to `provideNbDialog`.",title:`NbDialogConfig`,fragment:`nbdialogconfig`}]}]},{kind:`interface`,name:`NbConfirmDialogOptions`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`action`,shortDescription:`Runs when the user confirms. The dialog stays open until it completes, with the confirm button loading and the
dialog not dismissable; if it fails, the dialog stays open so the user can retry or cancel, and the error goes to
Angular's \`ErrorHandler\`.`,kind:`property`,type:`() => Promise<unknown> | Observable<unknown>`,isStatic:!1,required:null},{name:`cancelText`,shortDescription:'The cancel button\'s text. Defaults to the `provideNbConfirmDialog` option, "Cancel" unless set.',kind:`property`,type:`string`,isStatic:!1,required:null},{name:`confirmText`,shortDescription:'The confirm button\'s text, e.g. "Delete". Defaults to the `provideNbConfirmDialog` option, "Confirm" unless set.',kind:`property`,type:`string`,isStatic:!1,required:null},{name:`message`,shortDescription:`More about what confirming does: text, or a template for richer content.`,kind:`property`,type:`string | TemplateRef<void>`,isStatic:!1,required:null},{name:`status`,shortDescription:"The confirm button's status, e.g. `danger` for a destructive action. Defaults to the `provideNbConfirmDialog`\noption, `primary` unless set.",kind:`property`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null},{name:`title`,shortDescription:`The question, e.g. "Delete the invoice?".`,kind:`property`,type:`string`,isStatic:!1,required:null}],methods:[],slag:`nbconfirmdialogoptions`,overview:[{type:`text`,content:[{source:`## NbConfirmDialogOptions

What \`NbDialogService.confirm\` asks, and its buttons.`,title:`NbConfirmDialogOptions`,fragment:`nbconfirmdialogoptions`}]}]}];var H={"dialog/dialog-showcase.component.ts":`import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { ShowcaseDialogComponent } from './components/showcase-dialog.component'

@Component({
    selector: 'nb-dialog-showcase',
    template: '<button nbButton (click)="open()">Open Dialog</button>',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogShowcaseComponent {
    private readonly dialogService = inject(NbDialogService)

    open() {
        this.dialogService.open(ShowcaseDialogComponent, {
            context: {
                title: 'A dialog',
                text: 'Its title and this text are the inputs of its component, given in the context it opens with.'
            }
        })
    }
}
`,"dialog/components/showcase-dialog.component.ts":`import { Component, inject, input } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-showcase-dialog',
    templateUrl: './showcase-dialog.component.html',
    styleUrl: './dialog-card.scss',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class ShowcaseDialogComponent {
    protected readonly ref = inject<NbDialogRef<ShowcaseDialogComponent>>(NbDialogRef)

    readonly title = input<string>()
    readonly text = input<string>()

    dismiss() {
        this.ref.close()
    }
}
`,"dialog/components/showcase-dialog.component.html":`<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-template.component.ts":`import { Component, TemplateRef, inject } from '@angular/core'
import {
    NbDialogService,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-template',
    templateUrl: './dialog-template.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class DialogTemplateComponent {
    private readonly dialogService = inject(NbDialogService)

    open(dialog: TemplateRef<any>) {
        this.dialogService.open(dialog, { context: 'This text is the template\\'s data, given in the context it opens with.' })
    }
}
`,"dialog/dialog-template.component.html":`<ng-template #dialog
    let-data
    let-ref="dialogRef">
    <nb-card>
        <nb-card-header>A template</nb-card-header>
        <nb-card-body>{{ data }}</nb-card-body>
        <nb-card-footer>
            <button nbButton
                (click)="ref.close()">Close</button>
        </nb-card-footer>
    </nb-card>
</ng-template>
<button nbButton
    (click)="open(dialog)">Open Dialog</button>
`,"dialog/dialog-result.component.ts":`import { Component, inject, signal } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { DialogNamePromptComponent } from './components/name-prompt-dialog.component'

@Component({
    selector: 'nb-dialog-result',
    templateUrl: './dialog-result.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogResultComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly names = signal<string[]>([])

    open() {
        this.dialogService.open(DialogNamePromptComponent).onClose.subscribe((name) => {
            if (typeof name === 'string' && name) {
                this.names.update((names) => [...names, name])
            }
        })
    }
}
`,"dialog/dialog-result.component.html":`<button nbButton
    status="primary"
    (click)="open()">Enter Name</button>
<br />
<h3 class="h5">Names:</h3>
<ul>
    @for (name of names(); track name) {
    <li>{{ name }}</li>
    }
</ul>
`,"dialog/components/name-prompt-dialog.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbInputDirective,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-name-prompt',
    templateUrl: './name-prompt-dialog.component.html',
    // Its buttons at the end, apart, as a confirm dialog's are.
    styles: \`
      nb-card-footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.5rem;
      }
    \`,
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class DialogNamePromptComponent {
    protected readonly dialogRef = inject<NbDialogRef<DialogNamePromptComponent>>(NbDialogRef)

    cancel() {
        this.dialogRef.close()
    }

    submit(name: string) {
        this.dialogRef.close(name)
    }
}
`,"dialog/components/name-prompt-dialog.component.html":`<nb-card>
    <nb-card-header>Enter your name</nb-card-header>
    <nb-card-body>
        <input #name
            nbInput
            placeholder="Name" />
    </nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="danger"
            (click)="cancel()">Cancel</button>
        <button nbButton
            status="success"
            (click)="submit(name.value)">Submit</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-has-backdrop.component.ts":`import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { HasBackdropDialogComponent } from './components/has-backdrop-dialog.component'

@Component({
    selector: 'nb-dialog-has-backdrop',
    templateUrl: './dialog-has-backdrop.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogHasBackdropComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithBackdrop() {
        this.open(true)
    }

    openWithoutBackdrop() {
        this.open(false)
    }

    protected open(hasBackdrop: boolean) {
        const context = hasBackdrop
            ? { title: 'With a backdrop', text: 'The backdrop covers what\\'s behind the dialog, which can\\'t be used until it closes. A click on the backdrop closes it.' }
            : { title: 'Without a backdrop', text: 'What\\'s behind the dialog can still be used while it\\'s open: try the buttons that open it.' }
        this.dialogService.open(HasBackdropDialogComponent, { hasBackdrop, context })
    }
}
`,"dialog/dialog-has-backdrop.component.html":`<button nbButton
    (click)="openWithBackdrop()">With backdrop</button>
<button nbButton
    (click)="openWithoutBackdrop()">Without backdrop</button>
`,"dialog/components/has-backdrop-dialog.component.ts":`import { Component, inject, input } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-has-backdrop-dialog',
    templateUrl: './has-backdrop-dialog.component.html',
    styleUrl: './dialog-card.scss',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class HasBackdropDialogComponent {
    protected readonly ref = inject<NbDialogRef<HasBackdropDialogComponent>>(NbDialogRef)

    readonly title = input<string>()
    readonly text = input<string>()

    dismiss() {
        this.ref.close()
    }
}
`,"dialog/components/has-backdrop-dialog.component.html":`<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-backdrop-click.component.ts":`import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { BackdropClickDialogComponent } from './components/backdrop-click-dialog.component'

@Component({
    selector: 'nb-dialog-backdrop-click',
    templateUrl: './dialog-backdrop-click.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogBackdropClickComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithBackdropClick() {
        this.open(true)
    }

    openWithoutBackdropClick() {
        this.open(false)
    }

    protected open(closeOnBackdropClick: boolean) {
        const context = closeOnBackdropClick
            ? { title: 'Closes on a backdrop click', text: 'A click on the backdrop, outside the dialog, closes it.' }
            : { title: 'Stays open on a backdrop click', text: 'A click on the backdrop leaves it open, e.g. so a form doesn\\'t lose what was typed in it: close it with the button or Escape.' }
        this.dialogService.open(BackdropClickDialogComponent, { closeOnBackdropClick, context })
    }
}
`,"dialog/dialog-backdrop-click.component.html":`<button nbButton
    (click)="openWithBackdropClick()">Close on backdrop click</button>
<button nbButton
    (click)="openWithoutBackdropClick()">Stay open on backdrop click</button>
`,"dialog/components/backdrop-click-dialog.component.ts":`import { Component, inject, input } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-backdrop-click-dialog',
    templateUrl: './backdrop-click-dialog.component.html',
    styleUrl: './dialog-card.scss',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class BackdropClickDialogComponent {
    protected readonly ref = inject<NbDialogRef<BackdropClickDialogComponent>>(NbDialogRef)

    readonly title = input<string>()
    readonly text = input<string>()

    dismiss() {
        this.ref.close()
    }
}
`,"dialog/components/backdrop-click-dialog.component.html":`<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-esc.component.ts":`import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { EscDialogComponent } from './components/esc-dialog.component'

@Component({
    selector: 'nb-dialog-esc',
    templateUrl: './dialog-esc.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogEscComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithEscClose() {
        this.open(true)
    }

    openWithoutEscClose() {
        this.open(false)
    }

    protected open(closeOnEsc: boolean) {
        const context = closeOnEsc
            ? { title: 'Closes on Escape', text: 'Escape closes it.' }
            : { title: 'Stays open on Escape', text: 'Escape leaves it open: close it with the button or a click on the backdrop.' }
        this.dialogService.open(EscDialogComponent, { closeOnEsc, context })
    }
}
`,"dialog/dialog-esc.component.html":`<button nbButton
    (click)="openWithEscClose()">Close on Escape</button>
<button nbButton
    (click)="openWithoutEscClose()">Stay open on Escape</button>
`,"dialog/components/esc-dialog.component.ts":`import { Component, inject, input } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-esc-dialog',
    templateUrl: './esc-dialog.component.html',
    styleUrl: './dialog-card.scss',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class EscDialogComponent {
    protected readonly ref = inject<NbDialogRef<EscDialogComponent>>(NbDialogRef)

    readonly title = input<string>()
    readonly text = input<string>()

    dismiss() {
        this.ref.close()
    }
}
`,"dialog/components/esc-dialog.component.html":`<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-scroll.component.ts":`import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { ScrollDialogComponent } from './components/scroll-dialog.component'

@Component({
    selector: 'nb-dialog-scroll',
    templateUrl: './dialog-scroll.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogScrollComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithScroll() {
        this.open(true)
    }

    openWithoutScroll() {
        this.open(false)
    }

    protected open(hasScroll: boolean) {
        const context = hasScroll
            ? { title: 'With scroll', text: 'The page behind it still scrolls while it\\'s open: try it.' }
            : { title: 'Without scroll', text: 'The page behind it doesn\\'t scroll while it\\'s open: try it.' }
        this.dialogService.open(ScrollDialogComponent, { hasScroll, context })
    }
}
`,"dialog/dialog-scroll.component.html":`<button nbButton
    (click)="openWithScroll()">With scroll</button>
<button nbButton
    (click)="openWithoutScroll()">Without scroll</button>
`,"dialog/components/scroll-dialog.component.ts":`import { Component, inject, input } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-scroll-dialog',
    templateUrl: './scroll-dialog.component.html',
    styleUrl: './dialog-card.scss',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class ScrollDialogComponent {
    protected readonly ref = inject<NbDialogRef<ScrollDialogComponent>>(NbDialogRef)

    readonly title = input<string>()
    readonly text = input<string>()

    dismiss() {
        this.ref.close()
    }
}
`,"dialog/components/scroll-dialog.component.html":`<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-auto-focus.component.ts":`import { Component, inject } from '@angular/core'
import { NbDialogService, NbButtonComponent } from '@liquid-js/lyr-core'
import { AutoFocusDialogComponent } from './components/auto-focus-dialog.component'

@Component({
    selector: 'nb-dialog-auto-focus',
    templateUrl: './dialog-auto-focus.component.html',
    styleUrls: ['./dialog-common.scss'],
    imports: [NbButtonComponent]
})
export class DialogAutoFocusComponent {
    private readonly dialogService = inject(NbDialogService)

    openWithAutoFocus() {
        this.open(true)
    }

    openWithoutAutoFocus() {
        this.open(false)
    }

    protected open(autoFocus: boolean) {
        const context = autoFocus
            ? { title: 'With auto focus', text: 'Its first control, the Close button, has the focus as it opens, so Enter closes it. The focus stays in the dialog, and goes back to the button that opened it.' }
            : { title: 'Without auto focus', text: 'The dialog itself has the focus as it opens, not a control in it: Tab goes to the Close button. The focus stays in the dialog, and goes back to the button that opened it.' }
        this.dialogService.open(AutoFocusDialogComponent, { autoFocus, context })
    }
}
`,"dialog/dialog-auto-focus.component.html":`<button nbButton
    (click)="openWithAutoFocus()">With auto focus</button>
<button nbButton
    (click)="openWithoutAutoFocus()">Without auto focus</button>
`,"dialog/components/auto-focus-dialog.component.ts":`import { Component, inject, input } from '@angular/core'
import {
    NbDialogRef,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-auto-focus-dialog',
    templateUrl: './auto-focus-dialog.component.html',
    styleUrl: './dialog-card.scss',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent
    ]
})
export class AutoFocusDialogComponent {
    protected readonly ref = inject<NbDialogRef<AutoFocusDialogComponent>>(NbDialogRef)

    readonly title = input<string>()
    readonly text = input<string>()

    dismiss() {
        this.ref.close()
    }
}
`,"dialog/components/auto-focus-dialog.component.html":`<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
`,"dialog/dialog-position.component.ts":`import { Component, inject, TemplateRef } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbDialogPosition,
    NbDialogRef,
    NbDialogService
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-position',
    templateUrl: './dialog-position.component.html',
    imports: [NbButtonComponent, NbCardComponent, NbCardBodyComponent, NbCardFooterComponent]
})
export class DialogPositionComponent {
    private readonly dialogService = inject(NbDialogService)

    open(dialog: TemplateRef<{ dialogRef: NbDialogRef<unknown> }>, position: NbDialogPosition, place: string) {
        this.dialogService.open(dialog, { position, positionOffset: '1rem', context: place })
    }

    openNotice(notice: TemplateRef<{ dialogRef: NbDialogRef<unknown> }>) {
        this.dialogService.open(notice, {
            position: 'bottom-start',
            positionOffset: '1rem',
            hasBackdrop: false,
            hasScroll: true,
            autoFocus: false,
            closeOnEsc: false
        })
    }
}
`,"dialog/dialog-position.component.html":`<div class="example-items-rows">
    <button nbButton
        (click)="open(dialog, 'top', 'At the top, 1rem from the edge.')">Top</button>
    <button nbButton
        (click)="open(dialog, 'bottom-end', 'In the bottom end corner, 1rem from the edges.')">Bottom end</button>
    <button nbButton
        status="primary"
        (click)="openNotice(notice)">Cookie notice</button>
</div>

<ng-template #dialog
    let-place
    let-ref="dialogRef">
    <nb-card>
        <nb-card-body>{{ place }}</nb-card-body>
        <nb-card-footer>
            <button nbButton
                (click)="ref.close()">Close</button>
        </nb-card-footer>
    </nb-card>
</ng-template>

<ng-template #notice
    let-ref="dialogRef">
    <nb-card>
        <nb-card-body>This site uses cookies to remember your preferences. Without a backdrop, the page stays usable, and keeps the focus.</nb-card-body>
        <nb-card-footer>
            <button nbButton
                status="primary"
                (click)="ref.close()">Accept</button>
        </nb-card-footer>
    </nb-card>
</ng-template>
`,"dialog/dialog-confirm.component.ts":`import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-confirm',
    templateUrl: './dialog-confirm.component.html',
    imports: [NbButtonComponent]
})
export class DialogConfirmComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly invoices = signal(['INV-1041', 'INV-1042', 'INV-1043'])
    readonly log = signal<string[]>([])
    private attempts = 0

    async leave() {
        const confirmed = await this.dialogService.confirm({
            title: 'Leave without saving?',
            message: 'Your changes will be lost.',
            confirmText: 'Leave'
        })
        this.log.update((log) => [...log, confirmed ? 'Left the page' : 'Stayed on the page'])
    }

    async delete(invoice: string) {
        await this.dialogService.confirm({
            title: \`Delete \${invoice}?\`,
            message: 'The invoice is removed for everyone and can\\'t be restored. The first attempt fails, to show a retry.',
            confirmText: 'Delete',
            status: 'danger',
            // Stands in for a request.
            action: () =>
                new Promise<void>((resolve, reject) =>
                    setTimeout(() => (this.attempts++ % 2 ? resolve() : reject(new Error('The server is unavailable'))), 1500)
                ).then(() => this.invoices.update((invoices) => invoices.filter((i) => i !== invoice)))
        })
    }
}
`,"dialog/dialog-confirm.component.html":`<div class="example-items-rows">
    <button nbButton
        (click)="leave()">Leave page</button>
    @for (invoice of invoices(); track invoice) {
    <button nbButton
        outline
        status="danger"
        (click)="delete(invoice)">Delete {{ invoice }}</button>
    }
</div>
@for (entry of log(); track $index) {
<p>{{ entry }}</p>
}
`};function no(o,e){if(o&1&&bv(0,`ngd-dialog-examples`,3),o&2){let n=SS(),t=n.$implicit,I=n.host;wv(`id`,t)(`host`,I)}}function eo(o,e){if(o&1&&hS(0,no,1,2,`ngd-dialog-examples`,3),o&2){let t=e.$implicit;mS(t.split(`/`)[0]===`dialog`?0:-1)}}var u=class o{constructor(){this.frame=A;this.components=U;this.tab=kt()}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=Y_({type:o,selectors:[[`ngd-components-modals-overlays-dialog-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(H)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,eo,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q$1,_e,G$1,m],encapsulation:2})}};export{u as default};