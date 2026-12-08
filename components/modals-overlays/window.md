# Window

## NbWindowService

Opens windows: panels with a component or template that are full screen over the page, docked at its bottom or
minimized to their header, and can be open side by side.

### Example: Showcase

`window/window-showcase.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`window/components/form.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`window/components/form.component.html`:

```html
<form class="form">
    <label for="subject">Subject:</label>
    <input nbInput
        id="subject"
        type="text" />

    <label class="text-label"
        for="text">Text:</label>
    <textarea nbInput
        id="text"></textarea>
</form>
```

### Installation

Add `provideNbWindow()` to the application providers:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbWindow(config)],
});
```
In a lazy loaded route, add `provideNbWindow()` to the route's `providers` instead, so the route gets its own
instance.

With NgModules:

Import `NbWindowModule` to your app module.
```ts
@NgModule({
  imports: [
    // ...
    NbWindowModule.forRoot(config),
  ],
})
export class AppModule { }
```

In a lazy loaded module, import `NbWindowModule.forChild()` instead:
```ts
@NgModule({
  imports: [
    // ...
    NbWindowModule.forChild(config),
  ],
})
export class LazyLoadedModule { }
```

### Usage

`open` takes a component or template, and an optional config, and returns the window's `NbWindowRef`.

```ts
const windowRef = this.windowService.open(MyComponent, { ... });
```

`NbWindowRef` controls the open window; the component rendered in the window can inject it.

```ts
this.windowService.open(MyWindowComponent, { ... });

// my.component.ts
constructor(protected windowRef: NbWindowRef) {
}

minimize() {
  this.windowRef.minimize();
}

close() {
  this.windowRef.close();
}
```

A window can show a `TemplateRef` instead of a component. The config's `context` is the template's `$implicit`,
and the `NbWindowRef` is its `windowRef`, for `let-` variables.

### Example: Window content from TemplateRef

`window/template-window.component.ts`:

```ts
import { Component, TemplateRef, inject, viewChild } from '@angular/core'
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
```

`window/template-window.component.html`:

```html
<button (click)="openWindow()"
    nbButton>Open window</button>

<ng-template #contentTemplate
    let-data>
    <p>Here is the text provided via config: "{{ data.text }}"</p>
</ng-template>
```

The title can be a template too: `titleTemplate`, with `titleTemplateContext` as its context.

### Example: Title from TemplateRef

`window/window-template-title.component.ts`:

```ts
import { Component, TemplateRef, inject, viewChild } from '@angular/core'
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
```

`window/window-template-title.component.html`:

```html
<button (click)="openWindow()"
    nbButton>Open window</button>

<ng-template #titleTemplate
    let-data>
    <p>Here is the text provided via config: "{{ data.text }}"</p>
</ng-template>

<ng-template #contentTemplate
    let-data>
    <p>Content</p>
</ng-template>
```

A result passed to `NbWindowRef.close` is emitted to the `NbWindowRef.onClose` subscribers.

### Example: Result

`window/window-result.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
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
```

`window/window-result.component.html`:

```html
<button nbButton
    status="primary"
    (click)="openWindow()">Open window</button>
<br />
<h3 class="h5">Window visitors:</h3>
<ul>
    @for (visitor of visitors(); track visitor) {
    <li>{{ visitor }}</li>
    }
</ul>
```

`window/components/visitors-form.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`window/components/visitors-form.component.html`:

```html
<form [formGroup]="form"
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
```

### Configuration

`open` takes a window's options; the app's defaults go to `provideNbWindow({ ... })` or
`NbWindowModule.forRoot({ ... })`. The [API tab](https://liquid-js.github.io/lyra/components/modals-overlays/window.md#nbwindowconfig) lists them.

### Example: Configuration

`window/windows-backdrop.component.ts`:

```ts
import { Component, TemplateRef, inject, viewChild } from '@angular/core'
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
```

`window/windows-backdrop.component.html`:

```html
<button (click)="openWindowWithBackdrop()"
    nbButton>Open window with backdrop</button>
<button (click)="openWindowWithoutBackdrop()"
    nbButton>Open window without backdrop</button>

<ng-template #disabledEsc> Disabled close on escape click. </ng-template>
<ng-template #escClose> Click escape to close. </ng-template>
```

A window is full screen, over the page, docked at the bottom of the page, or minimized to its header there. `states`
sets which of them it can be in, and it has a button to each other one: Minimize, Collapse (to docked, Restore from
minimized) and Expand (to full screen). It opens in `initialState` when that's one of them, otherwise in the first,
in that order; e.g. `states: ['docked', 'minimized']` keeps a window docked, like a chat. `closeButton: false` leaves
out the close button.

### Example: States

`window/window-controls.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`window/window-controls.component.html`:

```html
<nb-card>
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
```

`window/window-controls.component.scss`:

```scss
.config-title {
    margin-top: 0;
    margin-bottom: 0.25rem;
}

nb-checkbox {
    display: block;
}

.open-window {
    margin-top: 1rem;
}
```

`window/components/form.component.ts`, as above.

`window/components/form.component.html`, as above.

### Methods

- `open(windowContent: TemplateRef<unknown> | NbComponentType<T>, windowConfig: NbWindowOpenConfig): NbWindowRef<T>` — Opens a window with a component or template, on top of the open ones.

### Theme variables

- `window-background-color`: `#ffffff`, following `card-background-color`
- `window-border-color`: `rgba(0, 0, 0, 0)`
- `window-border-radius`: `0.25rem`, following `card-border-radius`
- `window-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `card-floating-shadow`
- `overlay-backdrop-background-color`: `rgba(0, 0, 0, 0.35)`

## NbWindowRef

Controls an open window: its state, its place among the others and its closing. The content rendered in the
window can inject it. As in `NbDialogRef`, `componentRef` is the component rendered in the window, and
`windowComponentRef` is the window around it.

### Properties

- `componentRef`: `ComponentRef<T>` — The rendered component, for a window opened with a component (not a template), once the window renders it.
- `layer`: `WritableSignal<number>` — Where the window is in the stack of open windows, as its z-index: the window used last is on top.
- `componentInstance`: `Use `componentRef?.instance`, as with `NbDialogRef`.` — The instance of the rendered component.
- `frontRequests`: `Observable<void>` — Emits when the window asks to come to the top, e.g. as it's clicked or focused.
- `onClose`: `` — Emits once, with the result passed to `close`, after the window has faded out and been removed.
- `state`: `NbWindowState | undefined` — The window's state. Setting it moves the window and emits `stateChange`.
- `stateChange`: `Observable<NbWindowStateChange>` — Emits each change of state, and the current state on subscription.
- `windowComponentRef`: `ComponentRef<NbWindowComponent>` — The window component around the content, which `NbWindowService` sets as it opens the window.

### Methods

- `close(res: R): void` — Closes window: it fades out, then it's removed and `onClose` emits, as a dialog does.
- `dock(): void` — Docks the window at the bottom of the page, open.
- `fullScreen(): void` — Opens the window in the middle of the page, over the content.
- `minimize(): void` — Minimizes the window to its header, docked at the bottom of the page.
- `toFront(): void` — Brings the window above the other open windows.
- `toPreviousState(): void` — Goes back to the state before the current one.

## NbWindowConfig

A window's options: the app's defaults from `provideNbWindow()`, which `NbWindowService.open()` takes overrides of.

### Properties

- `closeButton`: `boolean` — Whether the window has a close button. True by default. `closeOnEsc` and `NbWindowRef.close()` still close it.
- `closeOnBackdropClick`: `boolean` — Whether a click on the backdrop closes every open window (true, the default) or none (false). Windows share one backdrop, so it's the app's setting, in `provideNbWindow()` or `NbWindowModule.forRoot()`, not a window's own.
- `closeOnEsc`: `boolean` — Whether Escape closes the window, when it's the one in front; a minimized window is passed over. True by default.
- `context`: `object` — Data for the content: set as the component's properties, or the template's `$implicit`.
- `hasBackdrop`: `boolean` — Whether a backdrop covers the page while the window is full screen; docked and minimized windows leave the page uncovered. Windows share one backdrop, shown while any of them that has one is full screen. True by default.
- `initialState`: `NbWindowState` — The state the window opens in, when it's one of `states`; otherwise the first of them, in the order full screen, docked, minimized. Full screen by default.
- `states`: `NbWindowState[]` — The states the window can be in, which its buttons move it between: `full-screen`, over the page; `docked`, open at the bottom of the page; and `minimized`, collapsed to its header there. All three by default; e.g. `['docked', 'minimized']` keeps a window docked, like a chat.
- `title`: `string` — The title, which names the window for assistive technologies and takes the focus as it opens.
- `titleTemplate`: `TemplateRef<unknown>` — A template in place of `title`, with `titleTemplateContext` as its `$implicit` context.
- `titleTemplateContext`: `object` — The `$implicit` context of `titleTemplate`.
- `viewContainerRef`: `ViewContainerRef` — Where the attached component should live in Angular's *logical* component tree. This affects what is available for injection and the change detection order for the component instantiated inside of the window. This does not affect where the window content will be rendered.
- `windowClass`: `string` — A class added to the window's element.

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/window/
