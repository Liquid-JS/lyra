import{t}from"./chunk-Oj_B7AZn.js";import{t as b}from"./chunk-DbjZ4RxL.js";import{t as w}from"./chunk-qOSXQddk.js";import{t as y}from"./chunk-DbAY2Apc.js";import{t as W}from"./chunk-CYhgzJ2q.js";import"./chunk-B3hVSeda.js";import{t as v}from"./chunk-CQZYnos3.js";import{t as B}from"./chunk-D9U-ZILG.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G$1}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-D6HIL8rx.js";import"./chunk-Bsxai0OY.js";import"./chunk-6R-0wECo.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv,yo as qv}from"./main-267S7MZB.js";import"./chunk-fdAzYxJm.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function A(e,t){e&1&&bv(0,`nb-template-window`)}function I(e,t){e&1&&bv(0,`nb-window-showcase`)}function U(e,t){e&1&&bv(0,`nb-windows-backdrop`)}function H(e,t){e&1&&bv(0,`nb-window-controls`)}function $(e,t){e&1&&bv(0,`nb-window-template-title`)}function V(e,t){e&1&&bv(0,`nb-window-result`)}function G(e,t){if(e&1&&(Fd(0),hS(1,A,1,0,`nb-template-window`)(2,I,1,0,`nb-window-showcase`)(3,U,1,0,`nb-windows-backdrop`)(4,H,1,0,`nb-window-controls`)(5,$,1,0,`nb-window-template-title`)(6,V,1,0,`nb-window-result`),Ia()),e&2){let n,o=SS();iC(),mS((n=o.id())===`window/template-window.component`?1:n===`window/window-showcase.component`?2:n===`window/windows-backdrop.component`?3:n===`window/window-controls.component`?4:n===`window/window-template-title.component`?5:n===`window/window-result.component`?6:-1)}}var m=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=t[0].providers??[];this.overlays=/* @__PURE__ */ new Set([`window/template-window.component`,`window/window-showcase.component`,`window/windows-backdrop.component`,`window/window-controls.component`,`window/window-template-title.component`,`window/window-result.component`])}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-window-examples`]],hostAttrs:[1,`ngd-examples`],hostVars:2,hostBindings:function(n,o){n&2&&qv(`ngd-examples-overlays`,o.overlays.has(o.id()))},inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,o){n&1&&av(0,G,7,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,o.providers)(`ngdExampleEnvironmentHost`,o.host())},dependencies:[Be,b,w,y,W,v,B],encapsulation:2})}};var j={type:`tabs`,name:`Window`,slag:`modals-overlays_window`,description:`## NbWindowService

Opens windows: panels with a component or template that are full screen over the page, docked at its bottom or
minimized to their header, and can be open side by side.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var P=[{kind:`service`,name:`NbWindowService`,module:`@liquid-js/lyr-core`,playground:[{markup:`<ng-template #message>
  <p>Hi Alex, the report is ready for review.</p>
</ng-template>
<button nbButton (click)="windowService.open(message, options())">Open window</button>`}],providers:`provideNbWindow()`,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`window-background-color`,description:``,value:`#ffffff`,parent:`card-background-color`},{name:`window-border-color`,description:``,value:`rgba(0, 0, 0, 0)`},{name:`window-border-radius`,description:``,value:`0.25rem`,parent:`card-border-radius`},{name:`window-shadow`,description:``,value:`0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`,parent:`card-floating-shadow`},{name:`overlay-backdrop-background-color`,description:``,value:`rgba(0, 0, 0, 0.35)`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`window/window-showcase.component`,files:[`window/window-showcase.component.ts`,`window/components/form.component.ts`,`window/components/form.component.html`]}},{type:`stacked-example`,content:{name:`Window content from TemplateRef`,id:`window/template-window.component`,files:[`window/template-window.component.ts`,`window/template-window.component.html`]}},{type:`stacked-example`,content:{name:`Title from TemplateRef`,id:`window/window-template-title.component`,files:[`window/window-template-title.component.ts`,`window/window-template-title.component.html`]}},{type:`stacked-example`,content:{name:`Result`,id:`window/window-result.component`,files:[`window/window-result.component.ts`,`window/window-result.component.html`,`window/components/visitors-form.component.ts`,`window/components/visitors-form.component.html`]}},{type:`stacked-example`,content:{name:`Configuration`,id:`window/windows-backdrop.component`,files:[`window/windows-backdrop.component.ts`,`window/windows-backdrop.component.html`]}},{type:`stacked-example`,content:{name:`States`,id:`window/window-controls.component`,files:[`window/window-controls.component.ts`,`window/window-controls.component.html`,`window/window-controls.component.scss`,`window/components/form.component.ts`,`window/components/form.component.html`]}}],props:[],methods:[{name:`open`,isDocsPrivate:!1,shortDescription:`Opens a window with a component or template, on top of the open ones.`,description:``,type:[`NbWindowRef<T>`],isStatic:!1,params:[{name:`windowContent`,type:`TemplateRef<unknown> | NbComponentType<T>`,shortDescription:``,description:``},{name:`windowConfig`,type:`NbWindowOpenConfig`,shortDescription:``,description:``}]}],slag:`nbwindowservice`,overview:[{type:`text`,content:[{source:`## NbWindowService

Opens windows: panels with a component or template that are full screen over the page, docked at its bottom or
minimized to their header, and can be open side by side.`,title:`NbWindowService`,fragment:`nbwindowservice`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`window/window-showcase.component`,files:[`window/window-showcase.component.ts`,`window/components/form.component.ts`,`window/components/form.component.html`]}},{type:`text`,content:[{source:"### Installation\n\nAdd `provideNbWindow()` to the application providers:\n```ts\nbootstrapApplication(AppComponent, {\n  providers: [provideNbWindow(config)],\n});\n```\nIn a lazy loaded route, add `provideNbWindow()` to the route's `providers` instead, so the route gets its own\ninstance.\n\n### Usage\n\n`open` takes a component or template, and an optional config, and returns the window's `NbWindowRef`.\n\n```ts\nconst windowRef = this.windowService.open(MyComponent, { ... });\n```\n\n`NbWindowRef` controls the open window; the component rendered in the window can inject it.\n\n```ts\nthis.windowService.open(MyWindowComponent, { ... });\n\n// my.component.ts\nconstructor(protected windowRef: NbWindowRef) {\n}\n\nminimize() {\n  this.windowRef.minimize();\n}\n\nclose() {\n  this.windowRef.close();\n}\n```\n\nA window can show a `TemplateRef` instead of a component. The config's `context` is the template's `$implicit`,\nand the `NbWindowRef` is its `windowRef`, for `let-` variables.",title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Window content from TemplateRef`,id:`window/template-window.component`,files:[`window/template-window.component.ts`,`window/template-window.component.html`]}},{type:`text`,content:[{source:"The title can be a template too: `titleTemplate`, with `titleTemplateContext` as its context.",title:`The title`,fragment:`the-title`}]},{type:`stacked-example`,content:{name:`Title from TemplateRef`,id:`window/window-template-title.component`,files:[`window/window-template-title.component.ts`,`window/window-template-title.component.html`]}},{type:`text`,content:[{source:"A result passed to `NbWindowRef.close` is emitted to the `NbWindowRef.onClose` subscribers.",title:`A result`,fragment:`a-result`}]},{type:`stacked-example`,content:{name:`Result`,id:`window/window-result.component`,files:[`window/window-result.component.ts`,`window/window-result.component.html`,`window/components/visitors-form.component.ts`,`window/components/visitors-form.component.html`]}},{type:`text`,content:[{source:"### Configuration\n\n`open` takes a window's options; the app's defaults go to `provideNbWindow({ ... })`. The [API tab](components/modals-overlays/window/api#nbwindowconfig) lists them.",title:`Configuration`,fragment:`configuration`}]},{type:`stacked-example`,content:{name:`Configuration`,id:`window/windows-backdrop.component`,files:[`window/windows-backdrop.component.ts`,`window/windows-backdrop.component.html`]}},{type:`text`,content:[{source:"A window is full screen, over the page, docked at the bottom of the page, or minimized to its header there. `states`\nsets which of them it can be in, and it has a button to each other one: Minimize, Collapse (to docked, Restore from\nminimized) and Expand (to full screen). It opens in `initialState` when that's one of them, otherwise in the first,\nin that order; e.g. `states: ['docked', 'minimized']` keeps a window docked, like a chat. `closeButton: false` leaves\nout the close button.",title:`A window`,fragment:`a-window`}]},{type:`stacked-example`,content:{name:`States`,id:`window/window-controls.component`,files:[`window/window-controls.component.ts`,`window/window-controls.component.html`,`window/window-controls.component.scss`,`window/components/form.component.ts`,`window/components/form.component.html`]}}]},{kind:`class`,name:`NbWindowRef`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`componentRef`,shortDescription:`The rendered component, for a window opened with a component (not a template), once the window renders it.`,kind:`property`,type:`ComponentRef<T>`,isStatic:!1,required:null},{name:`layer`,shortDescription:`Where the window is in the stack of open windows, as its z-index: the window used last is on top.`,kind:`property`,type:`WritableSignal<number>`,isStatic:!1,required:null},{name:`componentInstance`,isDocsPrivate:!1,shortDescription:`The instance of the rendered component.`,kind:`property`,type:"Use `componentRef?.instance`, as with `NbDialogRef`.",isStatic:!1,required:null},{name:`frontRequests`,shortDescription:`Emits when the window asks to come to the top, e.g. as it's clicked or focused.`,kind:`property`,type:`Observable<void>`,isStatic:!1,required:null},{name:`onClose`,shortDescription:"Emits once, with the result passed to `close`, after the window has faded out and been removed.",kind:`property`,type:``,isStatic:!1,required:null},{name:`state`,shortDescription:"The window's state. Setting it moves the window and emits `stateChange`.",kind:`property`,type:`NbWindowState | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`minimized`,`docked`,`full-screen`]}},{name:`stateChange`,shortDescription:`Emits each change of state, and the current state on subscription.`,kind:`property`,type:`Observable<NbWindowStateChange>`,isStatic:!1,required:null},{name:`windowComponentRef`,shortDescription:"The window component around the content, which `NbWindowService` sets as it opens the window.",kind:`property`,type:`ComponentRef<NbWindowComponent>`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbWindowRef`],isStatic:!1,params:[{name:`config`,type:`NbWindowConfig`,shortDescription:``,description:``}]},{name:`close`,isDocsPrivate:!1,shortDescription:"Closes window: it fades out, then it's removed and `onClose` emits, as a dialog does.",description:``,type:[`void`],isStatic:!1,params:[{name:`res`,type:`R`,shortDescription:``,description:``}]},{name:`dock`,isDocsPrivate:!1,shortDescription:`Docks the window at the bottom of the page, open.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`fullScreen`,isDocsPrivate:!1,shortDescription:`Opens the window in the middle of the page, over the content.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`minimize`,isDocsPrivate:!1,shortDescription:`Minimizes the window to its header, docked at the bottom of the page.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`toFront`,isDocsPrivate:!1,shortDescription:`Brings the window above the other open windows.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`toPreviousState`,isDocsPrivate:!1,shortDescription:`Goes back to the state before the current one.`,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbwindowref`,overview:[{type:`text`,content:[{source:"## NbWindowRef\n\nControls an open window: its state, its place among the others and its closing. The content rendered in the\nwindow can inject it. As in `NbDialogRef`, `componentRef` is the component rendered in the window, and\n`windowComponentRef` is the window around it.",title:`NbWindowRef`,fragment:`nbwindowref`}]}]},{kind:`class`,name:`NbWindowConfig`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`closeButton`,shortDescription:"Whether the window has a close button. True by default. `closeOnEsc` and `NbWindowRef.close()` still close it.",kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`closeOnBackdropClick`,isDocsPrivate:!1,shortDescription:"Whether a click on the backdrop closes every open window (true, the default) or none (false). Windows share one\nbackdrop, so it's the app's setting, in `provideNbWindow()`, not a window's own.",kind:`property`,type:`boolean`,isStatic:!1,required:null,default:!0},{name:`closeOnEsc`,shortDescription:`Whether Escape closes the window, when it's the one in front; a minimized window is passed over. True by default.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`context`,shortDescription:"Data for the content: set as the component's properties, or the template's `$implicit`.",kind:`property`,type:`object`,isStatic:!1,required:null},{name:`hasBackdrop`,shortDescription:`Whether a backdrop covers the page while the window is full screen; docked and minimized windows leave
the page uncovered. Windows share one backdrop, shown while any of them that has one is full screen. True by
default.`,kind:`property`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`initialState`,shortDescription:"The state the window opens in, when it's one of `states`; otherwise the first of them, in the order full screen,\ndocked, minimized. Full screen by default.",kind:`property`,type:`NbWindowState`,isStatic:!1,required:null,control:{kind:`select`,options:[`minimized`,`docked`,`full-screen`]},default:`full-screen`},{name:`states`,shortDescription:"The states the window can be in, which its buttons move it between: `full-screen`, over the page; `docked`, open at\nthe bottom of the page; and `minimized`, collapsed to its header there. All three by default; e.g. `['docked',\n'minimized']` keeps a window docked, like a chat.",kind:`property`,type:`NbWindowState[]`,isStatic:!1,required:null},{name:`title`,isDocsPrivate:!1,shortDescription:`The title, which names the window for assistive technologies and takes the focus as it opens.`,kind:`property`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``,sample:`New message`},{name:`titleTemplate`,shortDescription:"A template in place of `title`, with `titleTemplateContext` as its `$implicit` context.",kind:`property`,type:`TemplateRef<unknown>`,isStatic:!1,required:null},{name:`titleTemplateContext`,shortDescription:"The `$implicit` context of `titleTemplate`.",kind:`property`,type:`object`,isStatic:!1,required:null},{name:`viewContainerRef`,shortDescription:`Where the attached component should live in Angular's *logical* component tree.
This affects what is available for injection and the change detection order for the
component instantiated inside of the window. This does not affect where the window
content will be rendered.`,kind:`property`,type:`ViewContainerRef`,isStatic:!1,required:null},{name:`windowClass`,isDocsPrivate:!1,shortDescription:`A class added to the window's element.`,kind:`property`,type:`string`,isStatic:!1,required:null,default:``}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbWindowConfig`],isStatic:!1,params:[{name:`configs`,type:`Array<NbPartialWindowConfig | undefined>`,shortDescription:``,description:``}]}],slag:`nbwindowconfig`,overview:[{type:`text`,content:[{source:"## NbWindowConfig\n\nA window's options: the app's defaults from `provideNbWindow()`, which `NbWindowService.open()` takes overrides of.",title:`NbWindowConfig`,fragment:`nbwindowconfig`}]}]}];var O={"window/window-showcase.component.ts":`import { Component, inject } from '@angular/core'
import { NbWindowService, NbButtonComponent } from '@liquid-js/lyr-core'
import { FormComponent } from './components/form.component'

@Component({
    selector: 'nb-window-showcase',
    template: '<button (click)="openWindow()" nbButton>Open window</button>',
    styleUrls: ['./window.scss'],
    imports: [NbButtonComponent]
})
export class WindowShowcaseComponent {
    private readonly windowService = inject(NbWindowService)

    openWindow() {
        this.windowService.open(FormComponent, { title: 'Window' })
    }
}
`,"window/components/form.component.ts":`import { Component, inject } from '@angular/core'
import { NbWindowRef, NbInputDirective } from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    templateUrl: './form.component.html',
    styleUrl: './form.scss',
    imports: [FormsModule, NbInputDirective]
})
export class FormComponent {
    readonly windowRef = inject(NbWindowRef)

    close() {
        this.windowRef.close()
    }
}
`,"window/components/form.component.html":`<form class="form">
    <label for="subject">Subject:</label>
    <input nbInput
        id="subject"
        type="text" />

    <label class="text-label"
        for="text">Text:</label>
    <textarea nbInput
        id="text"></textarea>
</form>
`,"window/template-window.component.ts":`import { Component, TemplateRef, inject, viewChild } from '@angular/core'
import { NbWindowService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-template-window',
    templateUrl: './template-window.component.html',
    styleUrls: ['./window.scss'],
    imports: [NbButtonComponent]
})
export class TemplateWindowComponent {
    private readonly windowService = inject(NbWindowService)

    readonly contentTemplate = viewChild.required<TemplateRef<any>>('contentTemplate')

    openWindow() {
        this.windowService.open(this.contentTemplate(), {
            title: 'Window content from template',
            context: { text: 'some text to pass into template' }
        })
    }
}
`,"window/template-window.component.html":`<button (click)="openWindow()"
    nbButton>Open window</button>

<ng-template #contentTemplate
    let-data>
    <p>Here is the text provided via config: "{{ data.text }}"</p>
</ng-template>
`,"window/window-template-title.component.ts":`import { Component, TemplateRef, inject, viewChild } from '@angular/core'
import { NbWindowService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-window-template-title',
    templateUrl: './window-template-title.component.html',
    imports: [NbButtonComponent]
})
export class WindowTemplateTitleComponent {
    private readonly windowService = inject(NbWindowService)

    readonly titleTemplate = viewChild.required<TemplateRef<any>>('titleTemplate')
    readonly contentTemplate = viewChild.required<TemplateRef<any>>('contentTemplate')

    openWindow() {
        this.windowService.open(this.contentTemplate(), {
            titleTemplate: this.titleTemplate(),
            titleTemplateContext: { text: 'some text to pass into template' }
        })
    }
}
`,"window/window-template-title.component.html":`<button (click)="openWindow()"
    nbButton>Open window</button>

<ng-template #titleTemplate
    let-data>
    <p>Here is the text provided via config: "{{ data.text }}"</p>
</ng-template>

<ng-template #contentTemplate
    let-data>
    <p>Content</p>
</ng-template>
`,"window/window-result.component.ts":`import { Component, inject, signal } from '@angular/core'
import { NbWindowService, NbButtonComponent } from '@liquid-js/lyr-core'
import { VisitorsFormComponent } from './components/visitors-form.component'

@Component({
    selector: 'nb-window-result',
    templateUrl: './window-result.component.html',
    styleUrls: ['./window.scss'],
    imports: [NbButtonComponent]
})
export class WindowResultComponent {
    private readonly windowService = inject(NbWindowService)

    readonly visitors = signal<string[]>([])

    openWindow() {
        const windowRef = this.windowService.open(VisitorsFormComponent, { title: 'Window' })

        windowRef.onClose.subscribe((visitor) => {
            if (typeof visitor === 'string') {
                this.visitors.update((visitors) => [...visitors, visitor])
            }
        })
    }
}
`,"window/window-result.component.html":`<button nbButton
    status="primary"
    (click)="openWindow()">Open window</button>
<br />
<h3 class="h5">Window visitors:</h3>
<ul>
    @for (visitor of visitors(); track visitor) {
    <li>{{ visitor }}</li>
    }
</ul>
`,"window/components/visitors-form.component.ts":`import { Component, inject } from '@angular/core'
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NbWindowRef, NbInputDirective, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    templateUrl: './visitors-form.component.html',
    styleUrl: './form.scss',
    imports: [FormsModule, ReactiveFormsModule, NbInputDirective, NbButtonComponent]
})
export class VisitorsFormComponent {
    private readonly fb = inject(FormBuilder)
    readonly windowRef = inject(NbWindowRef)

    form: FormGroup

    constructor() {
        const fb = this.fb

        this.form = fb.group({
            name: null
        })
    }

    onSubmit() {
        this.windowRef.close(this.form.value.name)
    }

    close() {
        this.windowRef.close()
    }
}
`,"window/components/visitors-form.component.html":`<form [formGroup]="form"
    (ngSubmit)="onSubmit()"
    class="form">
    <label for="name">Enter your name:</label>
    <input nbInput
        id="name"
        type="text"
        formControlName="name" />

    <button nbButton
        type="submit"
        status="success">Submit</button>
</form>
`,"window/windows-backdrop.component.ts":`import { Component, TemplateRef, inject, viewChild } from '@angular/core'
import { NbWindowService, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-windows-backdrop',
    templateUrl: './windows-backdrop.component.html',
    styleUrls: ['./window.scss'],
    imports: [NbButtonComponent]
})
export class WindowsBackdropComponent {
    private readonly windowService = inject(NbWindowService)

    readonly escCloseTemplate = viewChild.required('escClose', { read: TemplateRef })
    readonly disabledEscTemplate = viewChild.required('disabledEsc', { read: TemplateRef })

    openWindowWithBackdrop() {
        this.windowService.open(this.escCloseTemplate(), { title: 'Window with backdrop', hasBackdrop: true })
    }

    openWindowWithoutBackdrop() {
        this.windowService.open(this.disabledEscTemplate(), {
            title: 'Window without backdrop',
            hasBackdrop: false,
            closeOnEsc: false
        })
    }
}
`,"window/windows-backdrop.component.html":`<button (click)="openWindowWithBackdrop()"
    nbButton>Open window with backdrop</button>
<button (click)="openWindowWithoutBackdrop()"
    nbButton>Open window without backdrop</button>

<ng-template #disabledEsc> Disabled close on escape click. </ng-template>
<ng-template #escClose> Click escape to close. </ng-template>
`,"window/window-controls.component.ts":`import { Component, inject } from '@angular/core'
import {
    NbWindowService,
    NbWindowState,
    NbCardComponent,
    NbCardBodyComponent,
    NbCheckboxComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

import { FormComponent } from './components/form.component'

@Component({
    selector: 'nb-window-controls',
    templateUrl: 'window-controls.component.html',
    styleUrls: ['./window.scss', './window-controls.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent, NbButtonComponent]
})
export class WindowControlsComponent {
    private readonly windowService = inject(NbWindowService)

    fullScreen = true
    docked = true
    minimized = true
    closeButton = true

    openWindow() {
        const states = [
            this.fullScreen && NbWindowState.FULL_SCREEN,
            this.docked && NbWindowState.DOCKED,
            this.minimized && NbWindowState.MINIMIZED
        ].filter((state) => !!state)

        this.windowService.open(FormComponent, { title: 'Window', states, closeButton: this.closeButton })
    }
}
`,"window/window-controls.component.html":`<nb-card>
    <nb-card-body>
        <p class="subtitle config-title">States it can be in:</p>
        <nb-checkbox [(checked)]="fullScreen">Full screen</nb-checkbox>
        <nb-checkbox [(checked)]="docked">Docked</nb-checkbox>
        <nb-checkbox [(checked)]="minimized">Minimized</nb-checkbox>
        <nb-checkbox [(checked)]="closeButton">Close button</nb-checkbox>

        <button (click)="openWindow()"
            nbButton
            class="open-window">Open window</button>
    </nb-card-body>
</nb-card>
`,"window/window-controls.component.scss":`.config-title {
    margin-top: 0;
    margin-bottom: 0.25rem;
}

nb-checkbox {
    display: block;
}

.open-window {
    margin-top: 1rem;
}
`};function L(e,t){if(e&1&&bv(0,`ngd-window-examples`,3),e&2){let n=SS(),o=n.$implicit,F=n.host;wv(`id`,o)(`host`,F)}}function K(e,t){if(e&1&&hS(0,L,1,2,`ngd-window-examples`,3),e&2){let o=t.$implicit;mS(o.split(`/`)[0]===`window`?0:-1)}}var f=class e{constructor(){this.frame=j;this.components=P;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-modals-overlays-window-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(O)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,o){n&1&&(av(0,K,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,o.frame)(`tab`,o.tab),iC(),wv(`source`,o.components)(`tabs`,o.frame.tabs)(`tab`,o.tab))},dependencies:[Q,_e,G$1,m],encapsulation:2})}};export{f as default};