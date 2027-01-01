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

`autoFocus` - focuses the dialog's first focusable element once it opens, or the one marked `cdkFocusInitial`, e.g.
the Cancel button of a dialog that deletes something. Default is true. Without it a modal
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
One that `closeOnBackdropClick` closes is swiped down to close too, once its content is scrolled to the top. The
page dims under it by the theme's `dialog-sheet-backdrop-background-color`, the dialogs' backdrop colour unless set.
`sheetOffset` floats it that far from the screen's sides and bottom with all its corners round, as iOS's sheets, and
`sheetHandle` shows a drag handle at its top, as Android's handle and iOS's grabber.
```ts
this.dialogService.open(DetailsComponent, { sheet: true, closeOnBackdropClick: true })
```

`sheetDetents` - the heights a sheet rests at, e.g. `['8rem', '50%', '100%']`: lengths, percentages of the most a
sheet can be, or `content`. Its handle, a button, cycles through them and its arrow keys step them; dragging the
handle, or the content where it can't scroll that way, moves the sheet between them. `sheetInitialDetent` is the one
it opens at, `sheetBackdropFrom` the smallest at which it dims the page and is modal, and `NbDialogRef.sheetDetent`
the one it's at. While it's open, `--nb-sheet-height` on the document's root is how much of the screen it covers,
e.g. for a map's buttons to stay above it; at its tallest it has the `full-height` class.
```ts
this.dialogService.open(PlacesComponent, { sheet: true, hasBackdrop: false, sheetDetents: ['7.5rem', '50%', '100%'] })
```

`fullScreen` - the dialog over the whole window, e.g. a step that takes a phone's whole attention, its content
filling it with square corners. The content keeps clear of a phone's notch and home bar itself, e.g. with
`padding-top: env(safe-area-inset-top)`, or `fullScreenSafeArea` pads it clear of them, its colour reaching the
screen's edges and a card's own padding sharing their space.
```ts
this.dialogService.open(RecordingComponent, { fullScreen: true, fullScreenSafeArea: true, closeOnBackdropClick: false })
```

### Motion

The pane fades in from `dialog-hidden-transform`, a slight scale, and out to it, over the times and curves of the
`dialog-enter-animation-*` and `dialog-leave-animation-*` theme variables; a sheet slides as `dialog-sheet-*` set,
over a time that suits its height while it's `auto`. Set a duration to `0` to give the pane an animation of the app's
own instead. With reduced motion, the pane doesn't move.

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

Its buttons follow the options, as each platform lays them out: `buttonOrder` puts the confirm button first,
`buttonLayout` shares the width between them (`fill`) or stacks them (`stack`), `confirmAppearance`,
`cancelAppearance` and `cancelStatus` style each, e.g. as text buttons, and `focusedButton` gives the confirm
button the focus, so Enter presses it. `icon` shows an icon before the title.

### Example: Confirm buttons

`dialog/dialog-confirm-buttons.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbConfirmDialogOptions, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-confirm-buttons',
    templateUrl: './dialog-confirm-buttons.component.html',
    imports: [NbButtonComponent]
})
export class DialogConfirmButtonsComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly answer = signal('')

    private readonly question: NbConfirmDialogOptions = {
        title: 'Delete the project?',
        message: 'Its 12 tasks are deleted too. This can\'t be undone.',
        confirmText: 'Delete',
        status: 'danger'
    }

    // Stacked full-width buttons, the confirming one on top, as phone apps lay them out.
    stacked() {
        void this.ask({ buttonLayout: 'stack', buttonOrder: 'confirm-first', cancelAppearance: 'ghost' })
    }

    // Buttons sharing the width, the confirming one first, as some desktops order them.
    filled() {
        void this.ask({ buttonLayout: 'fill', buttonOrder: 'confirm-first' })
    }

    // Text buttons at the end, the confirming one focused.
    text() {
        void this.ask({ confirmAppearance: 'ghost', cancelAppearance: 'ghost', cancelStatus: 'primary', focusedButton: 'confirm' })
    }

    // A warning icon before the title, the buttons left as they are.
    withIcon() {
        void this.ask({ icon: { icon: 'alert-triangle-outline', status: 'warning' }, status: 'basic', confirmAppearance: 'outline' })
    }

    private async ask(options: Partial<NbConfirmDialogOptions>) {
        const confirmed = await this.dialogService.confirm({ ...this.question, ...options })
        this.answer.set(confirmed ? 'Deleted' : 'Kept')
    }
}
```

`dialog/dialog-confirm-buttons.component.html`:

```html
<div class="example-items-rows">
    <button nbButton
        outline
        (click)="stacked()">Stacked</button>
    <button nbButton
        outline
        (click)="filled()">Sharing the width</button>
    <button nbButton
        outline
        (click)="text()">Text buttons</button>
    <button nbButton
        outline
        (click)="withIcon()">With an icon</button>
</div>
@if (answer(); as answer) {
<p>{{ answer }}</p>
}
```

`destructive: true` marks an action that destroys something, e.g. deleting: the confirm button takes the
`destructiveStatus` of `provideNbConfirmDialog` (`danger` unless set; a platform look's may differ, e.g. Windows draws
it in the accent), and `focusedButton: 'auto'` focuses Cancel for it, so Enter doesn't destroy anything by mistake,
and the confirm button otherwise. `focusedButton: 'none'` focuses the dialog itself, so Enter presses neither. The
focused button has the `response-default` class, which a theme may tint as its platform's default button.

Set their defaults, e.g. a platform's button order, or the button texts to translate them, with
`provideNbConfirmDialog`:
```ts
provideNbConfirmDialog({ buttonOrder: 'confirm-first', buttonLayout: 'fill', focusedButton: 'auto' })
```

### Questions

`ask` asks a question with any number of responses, e.g. "Save", "Don't save" and "Cancel", and resolves to the
value of the one chosen, or `undefined` when the dialog closes otherwise, e.g. with Escape. Each response has a
`role`: `confirm` carries out what the dialog asks, `destructive` does so by destroying something, `cancel` leaves
things as they were, and `other` is any other choice. The roles place the buttons: with `confirm-first`, the
confirming response (the first `confirm` one, or else the first `destructive` one), then the others as given, then
Cancel; `cancel-first` is the reverse. They style them too, by the `provideNbConfirmDialog` options: the confirming
button takes `confirmAppearance`, the others `cancelAppearance`; a `confirm` response takes `status`, a `destructive`
one `destructiveStatus`, the others `cancelStatus`, unless a response gives its own. A response's `action` runs
before it resolves, as `confirm`'s does. Each button has the `response-<role>` class, e.g. `response-cancel`.
`stackFrom` stacks the buttons once there are at least that many, as an iOS or macOS alert stacks three or more: the
confirming one on top, Cancel at the bottom, whatever `buttonOrder` says; with fewer, `buttonLayout` applies.

### Example: Questions

`dialog/dialog-ask.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-ask',
    templateUrl: './dialog-ask.component.html',
    imports: [NbButtonComponent]
})
export class DialogAskComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly answer = signal('')

    async close() {
        const answer = await this.dialogService.ask({
            title: 'Save the changes to "Quarterly report"?',
            message: 'Your changes will be lost if you don\'t save them.',
            responses: [
                // Stands in for a request.
                { value: 'saved', text: 'Save', role: 'confirm', action: () => new Promise((resolve) => setTimeout(resolve, 1000)) },
                { value: 'discarded', text: 'Don\'t save', role: 'destructive' },
                { value: 'kept open', text: 'Cancel', role: 'cancel' }
            ]
        })
        this.answer.set(answer ? `The report was ${answer}.` : 'The question was dismissed.')
    }
}
```

`dialog/dialog-ask.component.html`:

```html
<button nbButton
    (click)="close()">Close report</button>
@if (answer(); as answer) {
<p>{{ answer }}</p>
}
```

A response's `icon` shows before its text, by name or config, as `confirm`'s `confirmIcon` and `cancelIcon` do on its
buttons. Give it no `status`: it then takes the button's text colour, which reads on the button in every status and
look, where e.g. a `danger` icon would vanish on a red button. `responseIcons` in `provideNbConfirmDialog` gives each
role's buttons an icon where a response sets none, as the KDE look does with KDE's standard buttons' icons; `''`
gives a response, or a role, none.

### Example: Question icons

`dialog/dialog-ask-icons.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-ask-icons',
    templateUrl: './dialog-ask-icons.component.html',
    imports: [NbButtonComponent]
})
export class DialogAskIconsComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly answer = signal('')

    async delete() {
        const answer = await this.dialogService.ask({
            title: 'Delete "Quarterly report"?',
            message: 'It moves to the bin, where it stays for 30 days.',
            responses: [
                // No status on the icon: it takes the button's text colour.
                { value: 'deleted', text: 'Delete', role: 'destructive', icon: 'trash-2-outline' },
                { value: 'archived', text: 'Archive', role: 'other', icon: 'archive-outline' },
                { value: 'kept', text: 'Cancel', role: 'cancel' }
            ]
        })
        this.answer.set(answer ? `The report was ${answer}.` : 'The question was dismissed.')
    }
}
```

`dialog/dialog-ask-icons.component.html`:

```html
<button nbButton
    (click)="delete()">Delete report</button>
@if (answer(); as answer) {
<p>{{ answer }}</p>
}
```

### Anchored dialogs

`anchor` is the element a dialog is about, usually the button that opened it. The dialog shows by it as a modal
popover, at `anchorPlacement` (`bottom` unless set) or another side where that doesn't fit, e.g. a small confirmation
by its button; a click beside it closes it, and `confirm` and `ask` resolve to `undefined` then. `anchored: false`,
e.g. in `provideNbDialog`, shows it as any other dialog, and a `sheet` or `fullScreen` dialog shows as such all the
same, e.g. on a phone. Either way the focus returns to the anchor as the dialog closes, and the dialog grows from it
as it opens. The theme's `dialog-anchored-*` variables set the space between them, the arrow that points at the
anchor (none unless set) and the backdrop (see-through unless set). An `anchor` is an element or an `ElementRef` of
one: a dialog given anything else, e.g. a component a `viewChild` found, shows as one without an anchor, and in dev
mode the console says so; read the element from the query with `{ read: ElementRef }`.
```ts
this.dialogService.confirm({ title: 'Empty the cart?', confirmText: 'Empty cart', destructive: true }, { anchor: button })
```

### Example: Anchored

`dialog/dialog-anchored.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbButtonComponent, NbDialogService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-dialog-anchored',
    templateUrl: './dialog-anchored.component.html',
    imports: [NbButtonComponent]
})
export class DialogAnchoredComponent {
    private readonly dialogService = inject(NbDialogService)

    readonly items = signal(['Desk lamp', 'Notebook', 'Fountain pen'])

    // The button clicked is the confirmation's anchor.
    async empty(event: Event) {
        const button = event.currentTarget as HTMLElement
        const emptied = await this.dialogService.confirm(
            { title: 'Empty the cart?', message: 'All items will be removed.', confirmText: 'Empty cart', destructive: true },
            { anchor: button }
        )
        if (emptied) {
            this.items.set([])
        }
    }

    async remove(item: string, event: Event) {
        const button = event.currentTarget as HTMLElement
        const removed = await this.dialogService.confirm(
            { title: `Remove ${item}?`, confirmText: 'Remove', destructive: true },
            { anchor: button, anchorPlacement: 'end' }
        )
        if (removed) {
            this.items.update((items) => items.filter((i) => i !== item))
        }
    }
}
```

`dialog/dialog-anchored.component.html`:

```html
<div class="example-items-rows">
    @for (item of items(); track item) {
    <button nbButton
        ghost
        (click)="remove(item, $event)">Remove {{ item }}</button>
    } @empty {
    <p>The cart is empty.</p>
    }
    <button nbButton
        outline
        status="danger"
        [disabled]="!items().length"
        (click)="empty($event)">Empty cart</button>
</div>
```

### Methods

- `ask(options: NbAskDialogOptions<T>, userConfig: Partial<NbDialogConfig>): Promise<T | undefined>` — Asks a question with any number of responses, e.g. "Save", "Don't save" and "Cancel"; resolves to the `value` of the one chosen, once its `action`, if it has one, completes, or to `undefined` when the dialog closes otherwise, e.g. with Escape, as `confirm` does. Each response's `role` places its button and styles it, following the `provideNbConfirmDialog` options, as `confirm`'s buttons do.
  - `options`: what it asks, and its responses: an `NbAskDialogOptions`
  - `userConfig`: the dialog's config, as `open()` takes it, e.g. `{ anchor: button }`
- `confirm(options: NbConfirmDialogOptions, userConfig: Partial<NbDialogConfig>): Promise<boolean | undefined>` — Asks the user to confirm an action; resolves to `true` once they confirm and `action`, if given, completes, `false` when they press the cancel button, which may be a choice of its own, e.g. "Join the waitlist", or `undefined` when they close it otherwise, e.g. with Escape: either is falsy where only confirming counts.
  - `options`: what it asks, and its buttons: an `NbConfirmDialogOptions`
  - `userConfig`: the dialog's config, as `open()` takes it, e.g. `{ position: 'top', positionOffset: '6rem' }`,
or `{ anchor: button }` to show it by the button that asks
- `open(content: Type<T> | TemplateRef<T>, userConfig: Partial<NbDialogConfig<Partial<T> | string>>): NbDialogRef<T, R>` — Opens a dialog with the component or template. `R` is the type of the result the dialog closes with, which `onClose` emits, e.g. `open<EditComponent, Customer>(EditComponent)`.
  - `content`: the component or template the dialog shows
  - `userConfig`: an `NbDialogConfig`'s options over `provideNbDialog()`'s, e.g. its `context`, `position`
or `dialogClass`

### Theme variables

- `overlay-backdrop-background-color`: `rgba(0, 0, 0, 0.35)`
- `dialog-sheet-backdrop-background-color`: `rgba(0, 0, 0, 0.35)`, following `overlay-backdrop-background-color`
- `dialog-sheet-handle-color`: `#8f9bb3`, following `text-hint-color`
- `dialog-sheet-handle-width`: `2rem`
- `dialog-sheet-handle-height`: `0.25rem`
- `dialog-sheet-handle-border-radius`: `0.125rem`
- `dialog-sheet-handle-margin`: `0.75rem`
- `dialog-sheet-top-margin`: `0rem`
- `dialog-anchored-backdrop-background-color`: `rgba(0, 0, 0, 0)`
- `dialog-anchored-offset`: `0.5rem`
- `dialog-anchored-arrow-size`: `0`
- `overlay-backdrop-transition-duration`: `150ms`
- `dialog-enter-animation-duration`: `150ms`
- `dialog-enter-animation-timing-function`: `ease-out`
- `dialog-leave-animation-duration`: `100ms`
- `dialog-leave-animation-timing-function`: `ease-in`
- `dialog-hidden-transform`: `scale(0.96)`
- `dialog-sheet-enter-animation-duration`: `auto`
- `dialog-sheet-enter-animation-timing-function`: `cubic-bezier(0.2, 0.8, 0.2, 1)`
- `dialog-sheet-leave-animation-duration`: `auto`
- `dialog-sheet-leave-animation-timing-function`: `cubic-bezier(0.4, 0, 1, 1)`

## NbDialogRef

A dialog `NbDialogService.open` opened: `close` closes it with a result, which `onClose` emits, `componentRef` is
the rendered component, as with `NbWindowRef`, and `onBackdropClick` the clicks on its backdrop. The dialog's
component can inject it.

### Properties

- `componentRef`: `ComponentRef<T>` — The rendered component, for a dialog opened with a component (not a template).
- `onBackdropClick`: `Observable<MouseEvent>` — Emits the clicks on the backdrop, whether or not they close the dialog.
- `onClose`: `Observable<R | undefined>` — Emits the result the dialog closes with: `undefined` when it's closed without one, e.g. by its backdrop.
- `sheetDetent`: `Signal<NbSheetDetent | undefined>` — The detent a sheet with `sheetDetents` is at, as they give it, e.g. `50%`, following drags as they settle; `undefined` for a dialog without detents.

### Methods

- `attachSheetDetents(detents: NbSheetDetents): void`
- `close(res: R): void` — Closes the dialog: it fades out, then it's removed and `onClose` emits `res`. Closing it again meanwhile does nothing.
- `setSheetDetent(detent: NbSheetDetent): void` — Moves a sheet with `sheetDetents` to one of them, e.g. to `100%` as a search in it starts.

## NbDialogConfig

The options of `NbDialogService.open`, and the defaults given to `provideNbDialog`.

### Properties

- `anchor`: `Element | ElementRef<Element>` — The element the dialog is about, usually the button that opened it: with `anchored`, the dialog shows by it as a popover, unless it's a `sheet` or `fullScreen`. Either way the focus returns to it as the dialog closes, and the dialog grows from it as it opens.
- `anchored`: `boolean` — Shows a dialog that has an `anchor` by it, as a modal popover, e.g. a small confirmation by its button; `true` by default. A `sheet` or a `fullScreen` dialog shows as such all the same, e.g. on a phone. A click beside it reaches its backdrop, which is see-through unless the theme's `dialog-anchored-backdrop-background-color` says.
- `anchorPlacement`: `NbPositionValues` — Where an anchored dialog shows by its anchor: `bottom` (default), `top`, `start`, `end`, or a corner such as `bottom-start`; it moves to another side where it doesn't fit.
- `ariaDescribedBy`: `string` — Id of the element that describes the dialog, e.g. its message.
- `ariaLabelledBy`: `string` — Id of the element that names the dialog, usually its title. Without it, the dialog is named by its card's header, or else its first heading.
- `autoFocus`: `boolean` — Focuses the dialog's first focusable element, or the one marked `cdkFocusInitial`, once it opens, showing the focus ring only if a click or a tap didn't open it; `true` by default. Otherwise a modal dialog takes the focus itself, and one without a backdrop leaves it where it was. A dialog with the focus keeps it while it's open, and returns it where it was when it closes.
- `backdropClass`: `string` — Class of the backdrop element.
- `closeOnBackdropClick`: `boolean` — Closes the dialog with a click on the backdrop; `true` by default.
- `closeOnEsc`: `boolean` — Closes the dialog with Escape; `true` by default. Either way the dialog takes Escape from what's under it.
- `closeOnNavigation`: `boolean` — Closes the dialog when a navigation leaves its page, e.g. with the browser's back button; `false` by default. A navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open.
- `context`: `NbComponentContext<D>` — Data for the content: a component's inputs, or what a template gets as `$implicit`.
- `dialogClass`: `string` — Class of the overlay pane around the dialog.
- `fullScreen`: `boolean` — Shows the dialog over the whole window, e.g. a task that takes a phone's whole attention, its content (as for `sheet`) filling it with square corners; `position` and `positionOffset` don't apply. The content keeps clear of a phone's notch and home bar itself, e.g. with `env(safe-area-inset-top)`, unless `fullScreenSafeArea` does it.
- `fullScreenSafeArea`: `boolean` — Pads a `fullScreen` dialog's content clear of a phone's notch, home bar and rounded corners, as a sheet's is of the home bar: its colour reaches the screen's edges, and its own top and bottom padding shares the space, a card's by the theme's `card-safe-area-overlap` and a component's host that draws the dialog itself by its `--nb-sheet-safe-area-overlap`. The padding replaces the content's own, so a host that draws the dialog pads an element inside it.
- `hasBackdrop`: `boolean` — Shows a backdrop under the dialog, which makes it modal; `true` by default.
- `hasScroll`: `boolean` — Lets the page scroll under the dialog; by default it can't.
- `position`: `NbDialogPosition` — Where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start`; `start` and `end` follow the layout direction.
- `positionOffset`: `string` — Space between the dialog and the viewport edges it's placed against, e.g. `1rem`.
- `role`: `'dialog' | 'alertdialog'` — The dialog's ARIA role: `dialog`, or `alertdialog` for one that asks the user to confirm or acknowledge something.
- `sheet`: `boolean` — Shows the dialog as a sheet along the bottom of the screen, as a phone's: at the bottom whatever its `position`, as wide as the screen up to 36rem, its content's bottom corners square and its end clear of a phone's home bar. The content is what the dialog shows, or the card that a component's template is. Its own bottom padding shares the home bar's space: a card's by the theme's `card-safe-area-overlap`, and a component's host that draws the sheet itself by its `--nb-sheet-safe-area-overlap`, e.g. its bottom padding. A component's own styles on its card win over the sheet's: one that changes the bottom padding of the card or of its last part sets the card's `--nb-sheet-safe-area-overlap` to as much of it as may lie over the home bar, e.g. `0px` for none. With `closeOnBackdropClick`, it's swiped down to close too.
- `sheetBackdropFrom`: `NbSheetDetent` — The smallest of `sheetDetents` at which a sheet dims the page and is modal; below it, the page stays usable, as with no backdrop, e.g. a map under a list that peeks. Unset, the backdrop is there at every detent.
- `sheetDetents`: `ReadonlyArray<NbSheetDetent>` — The heights a sheet rests at, which it's dragged between by its handle and by its content, e.g. `['8rem', '50%', '100%']`: a length, a percentage of the most a sheet can be (the window, less a phone's status bar and the theme's `dialog-sheet-top-margin`), or `content`, its content's own height. With two or more, the sheet has its handle, which cycles through them, and `NbDialogRef.sheetDetent` says which it's at. Without, it's as tall as its content.
- `sheetExpandsOnScroll`: `boolean` — Dragging a sheet's content up grows the sheet to its next detent before the content scrolls, and dragging it down at its top shrinks it, as on iOS and Android; `true` by default. Without, only the handle resizes it.
- `sheetHandle`: `boolean` — Shows a drag handle at the top of a sheet, as Android's handle and iOS's grabber, over room that the content's top padding makes for it, a card's above its own; it pairs with `closeOnBackdropClick`, which lets the sheet be swiped down. The theme's `dialog-sheet-handle-*` variables draw it. The iOS look's sheets have none unless set, as iOS shows a grabber only on a sheet that resizes.
- `sheetInitialDetent`: `NbSheetDetent` — The detent a sheet opens at, one of `sheetDetents`; the smallest unless set.
- `sheetOffset`: `string` — Space between a sheet and the screen's sides and bottom, e.g. `0.5rem`, as iOS's floating sheets have; with it, the sheet's bottom corners keep their radius. A phone's home bar may lie over the space: the content's bottom padding is what's left of it. A zero, e.g. `0px`, keeps the sheet flush, as without one, e.g. over an app's default.
- `viewContainerRef`: `ViewContainerRef` — Where the attached component should live in Angular's *logical* component tree. This affects what is available for injection and the change detection order for the component instantiated inside of the dialog. This does not affect where the dialog content will be rendered.

## NbConfirmDialogOptions

What `NbDialogService.confirm` asks, and its buttons.

### Properties

- `action`: `() => Promise<unknown> | Observable<unknown>` — Runs when the user confirms. The dialog stays open until it completes, with the confirm button loading and the dialog not dismissable; if it fails, the dialog stays open so the user can retry or cancel, and the error goes to Angular's `ErrorHandler`.
- `buttonLayout`: `NbConfirmDialogButtonLayout` — How the buttons are laid out: `end`, side by side at the end (default); `fill`, sharing the width, all as wide, each on a row of its own when they don't fit so, the confirming one on top, as stacked; or `stack`, one above the other at full width. Defaults to the `provideNbConfirmDialog` option.
- `buttonOrder`: `NbConfirmDialogButtonOrder` — Which button comes first: on the start side, or on top when `buttonLayout` stacks them; `cancel-first` (default) or `confirm-first`. Defaults to the `provideNbConfirmDialog` option.
- `cancelAppearance`: `NbButtonAppearance` — The cancel button's appearance. Defaults to the `provideNbConfirmDialog` option, `outline` unless set.
- `cancelIcon`: `string | NbIconConfig` — An icon before the cancel button's text. Defaults to the `provideNbConfirmDialog` option `responseIcons.cancel`; `''` for none.
- `cancelStatus`: `NbComponentOrCustomStatus` — The cancel button's status. Defaults to the `provideNbConfirmDialog` option, `basic` unless set.
- `cancelText`: `string` — The cancel button's text. Defaults to the `provideNbConfirmDialog` option, "Cancel" unless set.
- `confirmAppearance`: `NbButtonAppearance` — The confirm button's appearance, e.g. `ghost` for a text button. Defaults to the `provideNbConfirmDialog` option, or else the app's default for buttons.
- `confirmIcon`: `string | NbIconConfig` — An icon before the confirm button's text, by name or config, e.g. `trash-2-outline` for "Delete"; without a `status`, it's in the button's text colour. Defaults to the `provideNbConfirmDialog` option `responseIcons` for its role, `confirm` or `destructive`; `''` for none.
- `confirmText`: `string` — The confirm button's text, e.g. "Delete". Defaults to the `provideNbConfirmDialog` option, "Confirm" unless set.
- `destructive`: `boolean` — Whether confirming destroys something, e.g. deletes it: the confirm button takes the `destructive` role, so its status is the `provideNbConfirmDialog` option `destructiveStatus` (`danger` unless set) and `focusedButton: 'auto'` focuses Cancel.
- `focusedButton`: `NbConfirmDialogFocus` — The button that has the focus as the dialog opens, so Enter presses it: `cancel` (default), `confirm`, `auto` (Cancel when confirming is `destructive`, else the confirm button), or `none`, the dialog itself, so Enter presses neither, as the dialog's `autoFocus: false` does. Its button gets the `response-default` class, which a theme may tint as its platform's default button. Defaults to the `provideNbConfirmDialog` option.
- `icon`: `string | NbIconConfig` — An icon before the title, by name or config, e.g. `{ icon: 'alert-triangle-outline', status: 'warning' }`. Defaults to the `provideNbConfirmDialog` option, none unless set.
- `message`: `string | TemplateRef<void>` — More about what confirming does: text, or a template for richer content.
- `stackFrom`: `number` — The number of buttons from which they stack whatever `buttonLayout` says, e.g. `3`, as an iOS alert stacks three or more: the one that confirms on top, then the others, Cancel at the bottom, whatever `buttonOrder` says. With fewer, `buttonLayout` and `buttonOrder` apply; unset, the number never stacks them. Defaults to the `provideNbConfirmDialog` option.
- `status`: `NbComponentOrCustomStatus` — The confirm button's status, e.g. `danger` for a destructive action. Defaults to the `provideNbConfirmDialog` option, `primary` unless set; with `destructive`, its `destructiveStatus`.
- `title`: `string` — The question, e.g. "Delete the invoice?".

This page on the web: https://liquid-js.github.io/lyra/components/modals-overlays/dialog/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
