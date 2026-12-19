# Dialog

## NbDialogService

Opens dialogs: a component or a template over the page, centred by default, with a backdrop that makes it modal.

### Example: Showcase

`dialog/dialog-showcase.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`dialog/components/showcase-dialog.component.ts`:

```ts
import { Component, inject, input } from '@angular/core'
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
```

`dialog/components/showcase-dialog.component.html`:

```html
<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
```

`open` takes the component or template and an optional configuration, and returns an `NbDialogRef` to close the
dialog with and to get its result from.

### Installation

Add `provideNbDialog()` to the application providers:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbDialog(config)],
});
```
In a lazy loaded route, add `provideNbDialog()` to the route's `providers` instead, so the route gets its own instance.

### Usage

```ts
const dialogRef = this.dialogService.open(MyDialogComponent, { ... });
```

`NbDialogRef` holds the rendered component, closes the dialog and emits its result. The dialog's component can
inject it:

```ts
this.dialogService.open(MyDialogComponent, { ... });

// my-dialog.component.ts
constructor(protected dialogRef: NbDialogRef) {
}

close() {
  this.dialogRef.close();
}
```

A dialog can be a template instead of a component:

### Example: Template ref

`dialog/dialog-template.component.ts`:

```ts
import { Component, TemplateRef, inject } from '@angular/core'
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
        this.dialogService.open(dialog, { context: 'This text is the template\'s data, given in the context it opens with.' })
    }
}
```

`dialog/dialog-template.component.html`:

```html
<ng-template #dialog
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
```

The dialog closes with a result, `dialogRef.close(result)`, which the opener gets from `onClose`:

### Example: Result

`dialog/dialog-result.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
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
```

`dialog/dialog-result.component.html`:

```html
<button nbButton
    status="primary"
    (click)="open()">Enter Name</button>
<br />
<h3 class="h5">Names:</h3>
<ul>
    @for (name of names(); track name) {
    <li>{{ name }}</li>
    }
</ul>
```

`dialog/components/name-prompt-dialog.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
    styles: `
      nb-card-footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 0.5rem;
      }
    `,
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
```

`dialog/components/name-prompt-dialog.component.html`:

```html
<nb-card>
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
```

`onClose` emits `unknown` unless `open` is told the result's type, after the content's:

```ts
this.dialogService
  .open<EditCustomerComponent, Customer>(EditCustomerComponent, { context: { customer } })
  .onClose.subscribe((saved) => saved && this.save(saved));
```

### Configuration

`open` takes options, and `provideNbDialog({ ... })` sets their defaults:

`context` - data for the content: a component gets its properties as its inputs, a template gets it as
`$implicit`.

```ts
this.dialogService.open(template, { context: 'Saved.' });
```

```html
<ng-template let-message>
  {{ message }}
</ng-template>
```

`hasBackdrop` - covers the page behind the dialog with a backdrop, so only the dialog can be used until it closes.
Default is true. Without it the page stays usable while the dialog is open, e.g. for a notice.

### Example: Backdrop

`dialog/dialog-has-backdrop.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
            ? { title: 'With a backdrop', text: 'The backdrop covers what\'s behind the dialog, which can\'t be used until it closes. A click on the backdrop closes it.' }
            : { title: 'Without a backdrop', text: 'What\'s behind the dialog can still be used while it\'s open: try the buttons that open it.' }
        this.dialogService.open(HasBackdropDialogComponent, { hasBackdrop, context })
    }
}
```

`dialog/dialog-has-backdrop.component.html`:

```html
<button nbButton
    (click)="openWithBackdrop()">With backdrop</button>
<button nbButton
    (click)="openWithoutBackdrop()">Without backdrop</button>
```

`dialog/components/has-backdrop-dialog.component.ts`:

```ts
import { Component, inject, input } from '@angular/core'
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
```

`dialog/components/has-backdrop-dialog.component.html`:

```html
<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
```

`closeOnBackdropClick` - closes the dialog with a click on the backdrop, outside the dialog. Default is true. Turn it
off where a stray click shouldn't lose what's in the dialog, e.g. a half-filled form.

### Example: Backdrop click

`dialog/dialog-backdrop-click.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
            : { title: 'Stays open on a backdrop click', text: 'A click on the backdrop leaves it open, e.g. so a form doesn\'t lose what was typed in it: close it with the button or Escape.' }
        this.dialogService.open(BackdropClickDialogComponent, { closeOnBackdropClick, context })
    }
}
```

`dialog/dialog-backdrop-click.component.html`:

```html
<button nbButton
    (click)="openWithBackdropClick()">Close on backdrop click</button>
<button nbButton
    (click)="openWithoutBackdropClick()">Stay open on backdrop click</button>
```

`dialog/components/backdrop-click-dialog.component.ts`:

```ts
import { Component, inject, input } from '@angular/core'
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
```

`dialog/components/backdrop-click-dialog.component.html`:

```html
<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
```

`closeOnEsc` - closes the dialog with Escape. Default is true. Without it Escape leaves the dialog open, and it closes
from its own buttons or a click on the backdrop.

### Example: Escape hit

`dialog/dialog-esc.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`dialog/dialog-esc.component.html`:

```html
<button nbButton
    (click)="openWithEscClose()">Close on Escape</button>
<button nbButton
    (click)="openWithoutEscClose()">Stay open on Escape</button>
```

`dialog/components/esc-dialog.component.ts`:

```ts
import { Component, inject, input } from '@angular/core'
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
```

`dialog/components/esc-dialog.component.html`:

```html
<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
```

`closeOnNavigation` - closes the dialog when a navigation leaves its page, e.g. with the browser's back button. A
navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open. Default is
false.

`hasScroll` - lets the page behind the dialog scroll while it's open. Default is false: the page stays where it is
until the dialog closes. Open each dialog and try to scroll the page.

### Example: Scroll

`dialog/dialog-scroll.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
            ? { title: 'With scroll', text: 'The page behind it still scrolls while it\'s open: try it.' }
            : { title: 'Without scroll', text: 'The page behind it doesn\'t scroll while it\'s open: try it.' }
        this.dialogService.open(ScrollDialogComponent, { hasScroll, context })
    }
}
```

`dialog/dialog-scroll.component.html`:

```html
<button nbButton
    (click)="openWithScroll()">With scroll</button>
<button nbButton
    (click)="openWithoutScroll()">Without scroll</button>
```

`dialog/components/scroll-dialog.component.ts`:

```ts
import { Component, inject, input } from '@angular/core'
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
```

`dialog/components/scroll-dialog.component.html`:

```html
<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
```

`autoFocus` - focuses the dialog's first focusable element once it opens. Default is true. Without it a modal
dialog takes the focus itself, e.g. so a phone doesn't open its keyboard for a field, and Tab goes to its first
element; either way the focus stays in it while it's open, and returns to the element that opened it when it
closes. A dialog without a backdrop, e.g. a notice, leaves the focus where it is without it.

### Example: Auto focus

`dialog/dialog-auto-focus.component.ts`:

```ts
import { Component, inject } from '@angular/core'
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
```

`dialog/dialog-auto-focus.component.html`:

```html
<button nbButton
    (click)="openWithAutoFocus()">With auto focus</button>
<button nbButton
    (click)="openWithoutAutoFocus()">Without auto focus</button>
```

`dialog/components/auto-focus-dialog.component.ts`:

```ts
import { Component, inject, input } from '@angular/core'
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
```

`dialog/components/auto-focus-dialog.component.html`:

```html
<nb-card class="dialog-card">
    <nb-card-header>{{ title() }}</nb-card-header>
    <nb-card-body>{{ text() }}</nb-card-body>
    <nb-card-footer>
        <button nbButton
            status="primary"
            (click)="dismiss()">Close</button>
    </nb-card-footer>
</nb-card>
```

`position` - where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start` or
`top-right`, with `positionOffset` as the space between it and the window's edges. A dialog without a backdrop in a
corner suits notices such as a cookie consent.

### Example: Position

`dialog/dialog-position.component.ts`:

```ts
import { Component, inject, TemplateRef } from '@angular/core'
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
```

`dialog/dialog-position.component.html`:

```html
<div class="example-items-rows">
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
```

`sheet` - a sheet along the bottom of the screen, as a phone's: a card's details under the thumb, as wide as the
screen up to 36rem, flush with the bottom. It slides up as it opens and back down as it closes, rather than fading.
One that `closeOnBackdropClick` closes is swiped down to close too, once its content is scrolled to the top.
```ts
this.dialogService.open(DetailsComponent, { sheet: true, closeOnBackdropClick: true })
```

`fullScreen` - the dialog over the whole window, e.g. a step that takes a phone's whole attention, its content
filling it with square corners. The content keeps clear of a phone's notch and home bar itself, e.g. with
`padding-top: env(safe-area-inset-top)`.
```ts
this.dialogService.open(RecordingComponent, { fullScreen: true, closeOnBackdropClick: false })
```

### Confirm dialog

`confirm` asks the user to confirm an action and resolves to whether they did. Pass `action` to run it from the
dialog: it stays open while the action runs, so a failed request can be retried, and closes once it succeeds.

### Example: Confirm

`dialog/dialog-confirm.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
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
            title: `Delete ${invoice}?`,
            message: 'The invoice is removed for everyone and can\'t be restored. The first attempt fails, to show a retry.',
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
```

`dialog/dialog-confirm.component.html`:

```html
<div class="example-items-rows">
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
```

Set the default button texts and status, e.g. to translate them, with `provideNbConfirmDialog`.

### Methods

- `confirm(options: NbConfirmDialogOptions, userConfig: Partial<NbDialogConfig>): Promise<boolean | undefined>` — Asks the user to confirm an action; resolves to `true` once they confirm and `action`, if given, completes, `false` when they press the cancel button, which may be a choice of its own, e.g. "Join the waitlist", or `undefined` when they close it otherwise, e.g. with Escape: either is falsy where only confirming counts.
  - `options`: what it asks, and its buttons: an `NbConfirmDialogOptions`
  - `userConfig`: the dialog's config, as `open()` takes it, e.g. `{ position: 'top', positionOffset: '6rem' }`
- `open(content: Type<T> | TemplateRef<T>, userConfig: Partial<NbDialogConfig<Partial<T> | string>>): NbDialogRef<T, R>` — Opens a dialog with the component or template. `R` is the type of the result the dialog closes with, which `onClose` emits, e.g. `open<EditComponent, Customer>(EditComponent)`.
  - `content`: the component or template the dialog shows
  - `userConfig`: an `NbDialogConfig`'s options over `provideNbDialog()`'s, e.g. its `context`, `position`
or `dialogClass`

### Theme variables

- `overlay-backdrop-background-color`: `rgba(0, 0, 0, 0.35)`

## NbDialogRef

A dialog `NbDialogService.open` opened: `close` closes it with a result, which `onClose` emits, `componentRef` is
the rendered component, as with `NbWindowRef`, and `onBackdropClick` the clicks on its backdrop. The dialog's
component can inject it.

### Properties

- `componentRef`: `ComponentRef<T>` — The rendered component, for a dialog opened with a component (not a template).
- `onBackdropClick`: `Observable<MouseEvent>` — Emits the clicks on the backdrop, whether or not they close the dialog.
- `onClose`: `Observable<R | undefined>` — Emits the result the dialog closes with: `undefined` when it's closed without one, e.g. by its backdrop.

### Methods

- `close(res: R): void` — Closes the dialog: it fades out, then it's removed and `onClose` emits `res`. Closing it again meanwhile does nothing.

## NbDialogConfig

The options of `NbDialogService.open`, and the defaults given to `provideNbDialog`.

### Properties

- `ariaDescribedBy`: `string` — Id of the element that describes the dialog, e.g. its message.
- `ariaLabelledBy`: `string` — Id of the element that names the dialog, usually its title. Without it, the dialog is named by its card's header, or else its first heading.
- `autoFocus`: `boolean` — Focuses the dialog's first focusable element once it opens; `true` by default. Otherwise a modal dialog takes the focus itself, and one without a backdrop leaves it where it was. A dialog with the focus keeps it while it's open, and returns it where it was when it closes.
- `backdropClass`: `string` — Class of the backdrop element.
- `closeOnBackdropClick`: `boolean` — Closes the dialog with a click on the backdrop; `true` by default.
- `closeOnEsc`: `boolean` — Closes the dialog with Escape; `true` by default. Either way the dialog takes Escape from what's under it.
- `closeOnNavigation`: `boolean` — Closes the dialog when a navigation leaves its page, e.g. with the browser's back button; `false` by default. A navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open.
- `context`: `NbComponentContext<D>` — Data for the content: a component's inputs, or what a template gets as `$implicit`.
- `dialogClass`: `string` — Class of the overlay pane around the dialog.
- `fullScreen`: `boolean` — Shows the dialog over the whole window, e.g. a task that takes a phone's whole attention, its content filling it with square corners; `position` and `positionOffset` don't apply. The content keeps clear of a phone's notch and home bar itself, e.g. with `env(safe-area-inset-top)`.
- `hasBackdrop`: `boolean` — Shows a backdrop under the dialog, which makes it modal; `true` by default.
- `hasScroll`: `boolean` — Lets the page scroll under the dialog; by default it can't.
- `position`: `NbDialogPosition` — Where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start`; `start` and `end` follow the layout direction.
- `positionOffset`: `string` — Space between the dialog and the viewport edges it's placed against, e.g. `1rem`.
- `role`: `'dialog' | 'alertdialog'` — The dialog's ARIA role: `dialog`, or `alertdialog` for one that asks the user to confirm or acknowledge something.
- `sheet`: `boolean` — Shows the dialog as a sheet along the bottom of the screen, as a phone's: at the bottom whatever its `position`, as wide as the screen up to 36rem, its content's bottom corners square and its end clear of a phone's home bar. With `closeOnBackdropClick`, it's swiped down to close too.
- `viewContainerRef`: `ViewContainerRef` — Where the attached component should live in Angular's *logical* component tree. This affects what is available for injection and the change detection order for the component instantiated inside of the dialog. This does not affect where the dialog content will be rendered.

## NbConfirmDialogOptions

What `NbDialogService.confirm` asks, and its buttons.

### Properties

- `action`: `() => Promise<unknown> | Observable<unknown>` — Runs when the user confirms. The dialog stays open until it completes, with the confirm button loading and the dialog not dismissable; if it fails, the dialog stays open so the user can retry or cancel, and the error goes to Angular's `ErrorHandler`.
- `cancelText`: `string` — The cancel button's text. Defaults to the `provideNbConfirmDialog` option, "Cancel" unless set.
- `confirmText`: `string` — The confirm button's text, e.g. "Delete". Defaults to the `provideNbConfirmDialog` option, "Confirm" unless set.
- `message`: `string | TemplateRef<void>` — More about what confirming does: text, or a template for richer content.
- `status`: `NbComponentOrCustomStatus` — The confirm button's status, e.g. `danger` for a destructive action. Defaults to the `provideNbConfirmDialog` option, `primary` unless set.
- `title`: `string` — The question, e.g. "Delete the invoice?".

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/dialog/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
