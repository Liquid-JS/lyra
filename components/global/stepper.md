# Stepper

## NbStepperComponent

Steps through a process one `nb-step` at a time: numbered labels in a header, with the selected step's content
under them.

### Example: Showcase

`stepper/stepper-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-showcase',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperShowcaseComponent {}
```

`stepper/stepper-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-stepper orientation="horizontal">
            <nb-step [label]="labelOne">
                <ng-template #labelOne>First step</ng-template>
                <h4>Step content #1</h4>
                <p class="lorem">
                    Start by choosing what to set up. Each step covers one part of it, and you can go back to any of them.
                </p>
                <button nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelTwo">
                <ng-template #labelTwo>Second step</ng-template>
                <h4>Step content #2</h4>
                <p class="lorem">
                    Fill in the details for this part. Nothing is saved until the last step.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Check the options below and change any that don't suit you.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelFour">
                <ng-template #labelFour>Fourth step</ng-template>
                <h4>Step content #4</h4>
                <p class="lorem">
                    Review everything once more, then finish to save it.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
```

### Installation

Import `NbStepperComponent`, `NbStepComponent` into your standalone component:
```ts
@Component({
  imports: [NbStepperComponent, NbStepComponent],
})
export class PageComponent { }
```

### Usage

A step's `label` is text, or a template for anything else, inside its `nb-step`, so steps made with `@for` are a step
each:
```html
<nb-stepper orientation="horizontal">
  <nb-step label="Step one">
    ...
  </nb-step>
  <nb-step [label]="stepLabel">
    <ng-template #stepLabel>
      <div>Step two</div>
    </ng-template>
    ...
  </nb-step>
</nb-stepper>
```

The stepper is `linear` by default: a step can be reached only once the steps before it are completed, so the
user can go back, but forward only one step at a time. A step is completed once the user has left it, or when
it's marked `completed`; `linear="false"` lets the user pick any step.

### Example: Linear

`stepper/stepper-linear.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent,
    NbStepperComponent,
    NbStepComponent,
    NbInputDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-stepper-linear',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-linear.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbStepperComponent,
        NbStepComponent,
        FormsModule,
        NbInputDirective,
        NbStepperNextDirective
    ]
})
export class StepperLinearComponent {
    linearMode = true

    toggleLinearMode() {
        this.linearMode = !this.linearMode
    }
}
```

`stepper/stepper-linear.component.html`:

```html
<nb-card>
    <nb-card-body>
        <button class="linear-mode-button"
            nbButton
            (click)="toggleLinearMode()">
            {{ linearMode ? 'Disable' : 'Enable' }} linear mode
        </button>

        <nb-stepper #stepper
            [linear]="linearMode">

            <nb-step [stepControl]="nameForm"
                label="Name">
                <form #nameForm="ngForm"
                    class="step-container">
                    <div class="input-container">
                        <input type="text"
                            placeholder="Enter your name"
                            name="name"
                            required
                            nbInput
                            ngModel
                            #name="ngModel"
                            [status]="name.invalid ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>

            <nb-step [stepControl]="movieForm"
                label="Movie">
                <form #movieForm="ngForm"
                    class="step-container">
                    <div class="input-container">
                        <input type="text"
                            placeholder="Enter your favorite movie"
                            name="movie"
                            required
                            nbInput
                            ngModel
                            #movie="ngModel"
                            [status]="movie.invalid ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>

            <nb-step [stepControl]="somethingForm"
                label="Something">
                <form #somethingForm="ngForm"
                    class="step-container">
                    <div class="input-container">
                        <input type="text"
                            placeholder="Enter something"
                            name="something"
                            required
                            nbInput
                            ngModel
                            #somethingInput="ngModel"
                            [status]="somethingInput.invalid ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>

            <nb-step [hidden]="true">
                <div class="step-container">
                    <h3>Wizard completed!</h3>
                    <button nbButton
                        (click)="stepper.reset()">Try again</button>
                </div>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
```

With a form as a step's `stepControl`, the step is completed only while the form is valid, so a linear stepper
moves on only when it is:
```html
<nb-stepper orientation="horizontal">
  <nb-step label="Step one" [stepControl]="form">
    <form [formGroup]="form">
      ...
    </form>
  </nb-step>
  ...
</nb-stepper>
```

### Example: Validation

`stepper/stepper-validation.component.ts`:

```ts
import { Component, inject } from '@angular/core'
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbInputDirective,
    NbButtonComponent,
    NbStepperNextDirective,
    NbStepperPreviousDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-validation',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-validation.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        FormsModule,
        ReactiveFormsModule,
        NbInputDirective,
        NbButtonComponent,
        NbStepperNextDirective,
        NbStepperPreviousDirective
    ]
})
export class StepperValidationComponent {
    private readonly fb = inject(FormBuilder)

    readonly firstForm = this.fb.group({
        firstCtrl: ['', Validators.required]
    })

    readonly secondForm = this.fb.group({
        secondCtrl: ['', Validators.required]
    })

    readonly thirdForm = this.fb.group({
        thirdCtrl: ['', Validators.required]
    })

    onFirstSubmit() {
        this.firstForm.markAsDirty()
    }

    onSecondSubmit() {
        this.secondForm.markAsDirty()
    }

    onThirdSubmit() {
        this.thirdForm.markAsDirty()
    }
}
```

`stepper/stepper-validation.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-stepper #stepper>
            <nb-step [stepControl]="firstForm"
                label="First step">
                <form [formGroup]="firstForm"
                    (ngSubmit)="onFirstSubmit()"
                    class="step-container">
                    <p class="lorem">
                        Tell us who you are. The next step opens once your name is filled in.
                    </p>
                    <div class="input-container">
                        <input nbInput
                            type="text"
                            placeholder="Enter your name"
                            formControlName="firstCtrl"
                            [status]="firstForm.invalid && (firstForm.dirty || firstForm.touched) ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>
            <nb-step [stepControl]="secondForm"
                label="Second step">
                <form [formGroup]="secondForm"
                    (ngSubmit)="onSecondSubmit()"
                    class="step-container">
                    <p class="lorem">
                        Pick a film to recommend to your team. You can go back and change your name at any point.
                    </p>
                    <div class="input-container">
                        <input nbInput
                            type="text"
                            placeholder="Enter favorite movie"
                            formControlName="secondCtrl"
                            [status]="secondForm.invalid && (secondForm.dirty || secondForm.touched) ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperPrevious>prev</button>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>
            <nb-step [stepControl]="thirdForm"
                label="Third step">
                <form [formGroup]="thirdForm"
                    (ngSubmit)="onThirdSubmit()"
                    class="step-container">
                    <p class="lorem">
                        Add a note for the team, then confirm to finish.
                    </p>
                    <div class="input-container">
                        <input nbInput
                            type="text"
                            placeholder="Enter something"
                            formControlName="thirdCtrl"
                            [status]="thirdForm.invalid && (thirdForm.dirty || thirdForm.touched) ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperPrevious>prev</button>
                    <button nbButton
                        nbStepperNext>Confirm</button>
                </form>
            </nb-step>
            <nb-step [stepControl]="thirdForm"
                [hidden]="true"
                label="Third step">
                <div class="step-container">
                    <h3>Wizard completed!</h3>
                    <button nbButton
                        (click)="stepper.reset()">Try again</button>
                </div>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
```

The steps run across (`horizontal`, the default) or down (`vertical`):

### Example: Vertical

`stepper/stepper-vertical.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-vertical',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-vertical.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperVerticalComponent {}
```

`stepper/stepper-vertical.component.html`:

```html
<nb-card size="medium">
    <nb-card-body>
        <nb-stepper orientation="vertical">
            <nb-step label="First step">
                <h4>Step content #1</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Second step">
                <h4>Step content #2</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Fourth step">
                <h4>Step content #4</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
```

The steps in the header are buttons: a click, Enter or Space selects one. `disableStepNavigation` turns that off,
so the user moves only with `nbStepperPrevious` and `nbStepperNext` buttons.

### Example: Disabled steps navigation

`stepper/stepper-disabled-step-nav.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-disabled-step-nav',
    templateUrl: './stepper-disabled-step-nav.component.html',
    styleUrls: ['./stepper-disabled-step-nav.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperDisabledStepNavComponent {}
```

`stepper/stepper-disabled-step-nav.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-stepper orientation="horizontal"
            disableStepNavigation>
            <nb-step [label]="labelOne">
                <ng-template #labelOne>First step</ng-template>
                <h4>Step content #1</h4>
                <p class="lorem">
                    Start by choosing what to set up. Each step covers one part of it, and you can go back to any of them.
                </p>
                <button class="prev-button"
                    nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelTwo">
                <ng-template #labelTwo>Second step</ng-template>
                <h4>Step content #2</h4>
                <p class="lorem">
                    Fill in the details for this part. Nothing is saved until the last step.
                </p>
                <button class="prev-button"
                    nbButton
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Check the options below and change any that don't suit you.
                </p>
                <button class="prev-button"
                    nbButton
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelFour">
                <ng-template #labelFour>Fourth step</ng-template>
                <h4>Step content #4</h4>
                <p class="lorem">
                    Review everything once more, then finish to save it.
                </p>
                <button class="prev-button"
                    nbButton
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
```

`stepper/stepper-disabled-step-nav.component.scss`:

```scss
.prev-button {
    margin-inline-end: 1rem;
}
```

Once the user is through, e.g. after a booking, `finished` shows every step completed and none current:
```html
<nb-stepper [finished]="booked()">…</nb-stepper>
```

Going back to a step keeps the steps after it completed. To start over, e.g. when the user cancels a booking,
`reset()` goes back to the first step and clears every step and its `stepControl`:
```ts
readonly stepper = viewChild.required(NbStepperComponent)

cancel() {
  this.stepper().reset()
}
```

On a narrow screen, up to 576 px wide, a horizontal stepper shows only the current step's label, under the steps'
indexes, so any number of steps fits across a phone; the other labels are still there for assistive technologies.
`compact="false"` keeps every label, for a few short ones:
```html
<nb-stepper compact="false">…</nb-stepper>
```

Steps without content show how far along something is, e.g. an order's stages: the stepper is its steps alone.
`disableStepNavigation` keeps them from being chosen:
```html
<nb-stepper [selectedIndex]="2" disableStepNavigation>
  <nb-step label="Ordered" [completed]="true" />
  <nb-step label="Packed" [completed]="true" />
  <nb-step label="Shipped" />
</nb-stepper>
```

A plan not yet under way, e.g. a route before the swim starts, has no current step: `[selectedIndex]="-1"` shows every
step as to come, until it's set to one.

`stepChange` emits an `NbStepChangeEvent` with the step selected and the one left:

### Example: Step change event

`stepper/stepper-step-change-event.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbStepChangeEvent,
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-step-change-event',
    templateUrl: './stepper-step-change-event.component.html',
    styleUrls: ['./stepper-step-change-event.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperStepChangeEventComponent {
    changeEvent?: NbStepChangeEvent

    handleStepChange(e: NbStepChangeEvent) {
        this.changeEvent = e
    }
}
```

`stepper/stepper-step-change-event.component.html`:

```html
<nb-card>
    <nb-card-body>
        @if (changeEvent) {
        <p>Previous step: {{ changeEvent.previouslySelectedIndex }}</p>
        }
        @if (changeEvent) {
        <p>Current step: {{ changeEvent.index }}</p>
        }

        <nb-stepper orientation="horizontal"
            (stepChange)="handleStepChange($event)">
            <nb-step [label]="labelOne">
                <ng-template #labelOne>First step</ng-template>
                <h4>Step content #1</h4>
                <p class="lorem">
                    Start by choosing what to set up. Each step covers one part of it, and you can go back to any of them.
                </p>
                <button nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelTwo">
                <ng-template #labelTwo>Second step</ng-template>
                <h4>Step content #2</h4>
                <p class="lorem">
                    Fill in the details for this part. Nothing is saved until the last step.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Check the options below and change any that don't suit you.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelFour">
                <ng-template #labelFour>Fourth step</ng-template>
                <h4>Step content #4</h4>
                <p class="lorem">
                    Review everything once more, then finish to save it.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
```

`stepper/stepper-step-change-event.component.scss`:

```scss
// Lined up with the text above them, a little apart.
button {
    margin-block: 0.5rem;
    margin-inline-end: 0.5rem;
}
```

### Inputs

- `compact`: `boolean` — On a narrow screen, up to 576 px wide, shows the current step's label alone, under the steps' indexes, so any number of steps fits across a phone; on by default. Off, a horizontal stepper keeps every label there, for a few short ones.
- `disableStepNavigation`: `boolean` — The steps in the header can't be picked; the user moves with `nbStepperPrevious` and `nbStepperNext` buttons.
- `finished`: `boolean` — Shows every step completed and none current, once the user is through them.
- `linear`: `boolean` — A step can be reached only once the steps before it are completed; on by default.
- `orientation`: `NbStepperOrientation` — Across (`horizontal`, the default) or down.
- `selectedIndex`: `number` — Selected step index. It supports two-way binding; a change from outside is applied like a step selection, so a linear stepper reverts to the current step when the steps before the new one aren't completed.

### Outputs

- `selectedIndexChange`: `number` — Emits when `selectedIndex` changes.
- `stepChange`: `NbStepChangeEvent` — Emits after another step is selected, or the stepper is reset, with the step and the one left.

### Methods

- `changeStep(step: NbStepComponent): void` — Selects a step the user picked in the header, unless `disableStepNavigation`.
- `isStepSelected(step: NbStepComponent): boolean`
- `next(): void` — Selects the next step that isn't hidden, if the stepper allows it.
- `previous(): void` — Selects the previous step that isn't hidden.
- `reset(): void` — Goes back to the first step and resets every step and its `stepControl`; emits `stepChange`.
- `selectIndex(index: number): void` — Selects the step at the index, if the stepper allows it, and emits `stepChange`. Leaving the current step marks it as visited, whether or not the move goes through.
- `selectStep(step: NbStepComponent): void` — Selects the step, if the stepper allows it.

### Theme variables

- `stepper-step-text-color`: `#8f9bb3`, following `text-hint-color`
- `stepper-step-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `stepper-step-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `stepper-step-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `stepper-step-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `stepper-step-selected-text-color`: `#2955b1`, following `text-primary-active-color`
- `stepper-step-completed-text-color`: `#3469d1`, following `text-primary-color`
- `stepper-step-index-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `stepper-step-index-border-style`: `solid`
- `stepper-step-index-border-width`: `1px`
- `stepper-step-index-border-radius`: `50%`
- `stepper-step-index-width`: `2rem`
- `stepper-step-index-selected-border-color`: `#2955b1`, following `color-primary-active`
- `stepper-step-index-completed-background-color`: `#3469d1`, following `color-primary-default`
- `stepper-step-index-completed-border-color`: `#3469d1`, following `color-primary-default`
- `stepper-step-index-completed-text-color`: `#ffffff`, following `text-control-primary-color`
- `stepper-connector-background-color`: `#e4e9f2`, following `border-basic-color-4`
- `stepper-connector-completed-background-color`: `#3469d1`, following `color-primary-default`
- `stepper-horizontal-step-margin`: `1rem`
- `stepper-horizontal-connector-margin`: `1rem`
- `stepper-vertical-connector-margin`: `1rem`
- `stepper-vertical-connector-length`: `2rem`
- `stepper-step-content-padding`: `1.25rem`
- `stepper-step-content-small-padding`: `1.25rem 0`
- `stepper-step-outline-width`: `0.375rem`, following `outline-width`
- `stepper-step-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`

## NbStepComponent

A step of an `nb-stepper`: its label in the header, and its content, shown while it's selected.

### Inputs

- `completed`: `boolean` — Marks the step as completed, whether or not it was visited or its `stepControl` is valid.
- `hidden`: `boolean` — Leaves the step out: it isn't shown or numbered, and `next` and `previous` skip it.
- `label`: `string | TemplateRef<unknown>` — The label in the header: text, or a template.
- `stepControl`: `{valid: boolean | null, reset: () => void}` — A form or control the step is completed by: the step counts as completed only while it's valid, and the stepper's `reset` resets it.

### Properties

- `content`: `Signal<TemplateRef<any>>` — The step's content, which the stepper renders while the step is selected.
- `interacted`: `WritableSignal<boolean>` — Whether the step was visited and left.
- `isCompleted`: `boolean` — Whether the step is completed: marked `completed`, or visited with a valid step control. It reads the control's validity, so it isn't a signal.

### Methods

- `reset(): void` — Forgets the visit and resets the `stepControl`.
- `select(): void` — Selects the step, if the stepper allows it.

## NbStepperNextDirective

Moves its stepper to the next step when clicked. In a form, a submit button (the default `type`) moves on once the
form is submitted, so the browser checks the form first.

### Inputs

- `type`: `string` — The button's `type`: `submit` (default) moves on once its form is submitted, any other moves on at once.

### Methods

- `ngOnDestroy(): void`
- `onClick(): void`

## NbStepperPreviousDirective

Moves its stepper to the previous step when clicked.

### Inputs

- `type`: `string` — The button's `type`, `button` by default.

### Methods

- `onClick(): void`

This page on the web: https://liquid-js.github.io/lyra/components/global/stepper/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
