# Input

## NbInputDirective

Styles an `<input>` or `<textarea>` as a field of the design system.

```html
<input nbInput />
```

### Installation

Import `NbInputDirective` into your standalone component:
```ts
@Component({
  imports: [NbInputDirective],
})
export class PageComponent { }
```

### Usage

### Example: Showcase

`input/input-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-showcase',
    templateUrl: './input-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective]
})
export class InputsShowcaseComponent {}
```

`input/input-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <input type="text"
            nbInput
            placeholder="Text field" />
        <input type="text"
            nbInput
            placeholder="Disabled Text field"
            disabled />
    </nb-card-body>
</nb-card>
```

`status` colours the field:

### Example: Input Colors

`input/input-colors.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-colors',
    templateUrl: './input-colors.component.html',
    styleUrls: ['./input-colors.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective]
})
export class InputColorsComponent {}
```

`input/input-colors.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input type="text"
            nbInput
            fullWidth
            status="basic"
            placeholder="Default" />
        <input type="text"
            nbInput
            fullWidth
            status="primary"
            placeholder="Primary" />
        <input type="text"
            nbInput
            fullWidth
            status="info"
            placeholder="Info" />
        <input type="text"
            nbInput
            fullWidth
            status="success"
            placeholder="Success" />
        <input type="text"
            nbInput
            fullWidth
            status="warning"
            placeholder="Warning" />
        <input type="text"
            nbInput
            fullWidth
            status="danger"
            placeholder="Danger" />
        <div class="control-status-example">
            <input type="text"
                nbInput
                fullWidth
                status="control"
                placeholder="Control" />
        </div>
    </nb-card-body>
</nb-card>
```

`input/input-colors.component.scss`:

```scss
nb-card-body.example-items-col {
    align-items: stretch;
}
```

Inputs come in five sizes, `tiny`, `small`, `medium` (default), `large` and `giant`, set with `fieldSize`: on an
`<input>`, `size` is already the HTML attribute for its width in characters. Components that aren't a native field,
such as `nb-select`, the phone input and the colour picker, take `size`.

### Example: Input Sizes

`input/input-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-sizes',
    templateUrl: './input-sizes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective]
})
export class InputSizesComponent {}
```

`input/input-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input type="text"
            nbInput
            fullWidth
            fieldSize="tiny"
            placeholder="Tiny" />
        <input type="text"
            nbInput
            fullWidth
            fieldSize="small"
            placeholder="Small" />
        <input type="text"
            nbInput
            fullWidth
            fieldSize="medium"
            placeholder="Medium" />
        <input type="text"
            nbInput
            fullWidth
            fieldSize="large"
            placeholder="Large" />
        <input type="text"
            nbInput
            fullWidth
            fieldSize="giant"
            placeholder="Giant" />
    </nb-card-body>
</nb-card>
```

`shape` rounds the corners:

### Example: Input Shapes

`input/input-shapes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-shapes',
    templateUrl: './input-shapes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective]
})
export class InputShapesComponent {}
```

`input/input-shapes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input type="text"
            nbInput
            fullWidth
            shape="rectangle"
            placeholder="Rectangle" />
        <input type="text"
            nbInput
            fullWidth
            shape="semi-round"
            placeholder="Semi round" />
        <input type="text"
            nbInput
            fullWidth
            shape="round"
            placeholder="Round" />
    </nb-card-body>
</nb-card>
```

It applies to `input` and `textarea` elements:

### Example: Input Elements

`input/input-types.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-types',
    templateUrl: './input-types.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective]
})
export class InputTypesComponent {}
```

`input/input-types.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input type="text"
            nbInput
            fullWidth
            fieldSize="small"
            placeholder="Input" />
        <textarea nbInput
            fullWidth
            placeholder="Textarea"></textarea>
    </nb-card-body>
</nb-card>
```

`fullWidth` makes the field fill its container:

### Example: Full width inputs

`input/input-full-width.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-full-width',
    templateUrl: './input-full-width.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective]
})
export class InputFullWidthComponent {}
```

`input/input-full-width.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input type="text"
            nbInput
            placeholder="Initial width" />
        <input type="text"
            nbInput
            fullWidth
            placeholder="Full width" />
        <textarea nbInput
            placeholder="Initial width"></textarea>
        <textarea nbInput
            fullWidth
            placeholder="Full width"></textarea>
    </nb-card-body>
</nb-card>
```

A textarea with `nbAutosize` grows with its value, from its `rows`, or `minRows`, up to `maxRows`; see
`NbTextareaAutosizeDirective`:

### Example: Growing textarea

`input/input-autosize.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbTextareaAutosizeDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-autosize',
    templateUrl: './input-autosize.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbInputDirective, NbTextareaAutosizeDirective]
})
export class InputAutosizeComponent {}
```

`input/input-autosize.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <label for="input-autosize-note">Note to the courier</label>
        <textarea nbInput
            fullWidth
            nbAutosize
            minRows="1"
            maxRows="6"
            id="input-autosize-note"
            placeholder="Leave it with the neighbour at number 12"></textarea>

        <label for="input-autosize-description">Description</label>
        <textarea nbInput
            fullWidth
            nbAutosize
            rows="3"
            id="input-autosize-description">A hand-thrown stoneware mug, glazed in sea green. Each one is a little different, as the glaze runs in the kiln. Holds 350 ml and goes in the dishwasher.</textarea>
    </nb-card-body>
</nb-card>
```

A `ghost` input shows no background or border until it's hovered or focused, for fields edited in place:

### Example: Ghost inputs

`input/input-ghost.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-ghost',
    templateUrl: './input-ghost.component.html',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbSelectComponent,
        NbOptionComponent
    ]
})
export class InputGhostComponent {
    readonly title = new FormControl('Quarterly report')
    readonly status = new FormControl('draft')
}
```

`input/input-ghost.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <input nbInput
            ghost
            fieldSize="large"
            aria-label="Title"
            [formControl]="title" />
        <nb-select ghost
            size="large"
            aria-labelledby="input-ghost-status"
            [formControl]="status">
            <nb-option value="draft">Draft</nb-option>
            <nb-option value="review">In review</nb-option>
            <nb-option value="published">Published</nb-option>
        </nb-select>
        <span id="input-ghost-status"
            class="visually-hidden">Status</span>
        <input nbInput
            ghost
            fieldSize="large"
            disabled
            aria-label="Disabled field"
            value="Disabled" />
    </nb-card-body>
</nb-card>
```

It works with reactive forms and `ngModel` as any input does:

### Example: Input form binding

`input/input-form.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NbCardComponent, NbCardBodyComponent, NbInputDirective } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-form',
    templateUrl: './input-form.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        ReactiveFormsModule
    ]
})
export class InputFormComponent {
    inputItemNgModel?: string
    textareaItemNgModel?: string
    inputItemFormControl = new FormControl()
    textareaItemFormControl = new FormControl()
}
```

`input/input-form.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <input type="text"
            nbInput
            fullWidth
            fieldSize="small"
            placeholder="Input"
            [(ngModel)]="inputItemNgModel" />
        <textarea nbInput
            fullWidth
            placeholder="Textarea"
            [(ngModel)]="textareaItemNgModel"></textarea>
        <input type="text"
            nbInput
            fullWidth
            fieldSize="small"
            placeholder="Input"
            [formControl]="inputItemFormControl" />
        <textarea nbInput
            fullWidth
            placeholder="Textarea"
            [formControl]="textareaItemFormControl"> </textarea>
    </nb-card-body>
</nb-card>
```

Add `nbValidation` to show the control's validation errors and status, and label the field with `label[nbLabel]`,
whose `for` takes the control's `nbValidation`, with `NbValidationDirective`, `NbLabelComponent` and
`NbValidationErrorsComponent`, see [Validation](https://liquid-js.github.io/lyra/components/forms/validation.md):

```html
<label nbLabel [for]="email">Email</label>
<input nbInput formControlName="email" nbValidation #email="nbValidation" />
<nb-validation-errors [for]="email">We'll send the receipt here.</nb-validation-errors>
```

A field without `nbValidation` takes a plain label by its id, in the same text style: `<label class="label" for="email">`.
`nb-form-layout` lays out a form's labels, fields and errors in rows, see
[Form Layout](https://liquid-js.github.io/lyra/components/forms/form-layout.md).

`<nb-form-field>` adds content before (`nbPrefix`) or after (`nbSuffix`) the field, such as an icon or a button.

### Example: Prefix and suffix

`form-field/form-field-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbPrefixDirective,
    NbInputDirective,
    NbSuffixDirective,
    NbSelectComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'form-field-showcase-component',
    templateUrl: './form-field-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbPrefixDirective,
        NbInputDirective,
        NbSuffixDirective,
        NbSelectComponent,
        NbOptionComponent
    ]
})
export class FormFieldShowcaseComponent {}
```

`form-field/form-field-showcase.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-form-field>
            <nb-icon nbPrefix
                icon="star"
                pack="icons" />
            <input nbInput
                type="text" />
            <nb-icon nbSuffix
                icon="star"
                pack="icons" />
        </nb-form-field>

        <nb-form-field>
            <nb-icon nbPrefix
                icon="star"
                pack="icons" />
            <nb-select>
                <nb-option>1</nb-option>
            </nb-select>
        </nb-form-field>
    </nb-card-body>
</nb-card>
```

### Example: Input with icon

`form-field/form-field-input.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbPrefixDirective,
    NbInputDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-field-input',
    templateUrl: './form-field-input.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbPrefixDirective,
        NbInputDirective
    ]
})
export class FormFieldInputComponent {}
```

`form-field/form-field-input.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-form-field>
            <nb-icon nbPrefix
                icon="at-outline"
                pack="icons" />
            <input type="text"
                nbInput />
        </nb-form-field>
    </nb-card-body>
</nb-card>
```

### Example: Input with button

`form-field/form-field-password.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbFormFieldComponent,
    NbInputDirective,
    NbButtonComponent,
    NbSuffixDirective,
    NbIconComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-field-password',
    templateUrl: './form-field-password.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbInputDirective,
        NbButtonComponent,
        NbSuffixDirective,
        NbIconComponent
    ]
})
export class FormFieldPasswordComponent {
    showPassword = true

    getInputType() {
        if (this.showPassword) {
            return 'text'
        }
        return 'password'
    }

    toggleShowPassword() {
        this.showPassword = !this.showPassword
    }
}
```

`form-field/form-field-password.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-form-field>
            <input [type]="getInputType()"
                nbInput />
            <button nbSuffix
                nbButton
                ghost
                (click)="toggleShowPassword()">
                <nb-icon [icon]="showPassword ? 'eye-outline' : 'eye-off-2-outline'"
                    pack="icons"
                    [attr.aria-label]="showPassword ? 'hide password' : 'show password'" />
            </button>
        </nb-form-field>
    </nb-card-body>
</nb-card>
```

Addons grow to fit text, e.g. a unit or a URL scheme, and the input's padding follows their width:

### Example: Input with text

`form-field/form-field-text.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbInputDirective,
    NbPrefixDirective,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-field-text',
    templateUrl: './form-field-text.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbInputDirective,
        NbPrefixDirective,
        NbSuffixDirective
    ]
})
export class FormFieldTextComponent {}
```

`form-field/form-field-text.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-form-field>
            <span nbPrefix
                dir="ltr">https://</span>
            <input type="text"
                nbInput
                placeholder="example.com"
                aria-label="Website" />
        </nb-form-field>

        <nb-form-field>
            <input type="number"
                nbInput
                value="90"
                aria-label="Rotation" />
            <span nbSuffix>deg</span>
        </nb-form-field>
    </nb-card-body>
</nb-card>
```

### Inputs

- `fieldSize`: `NbComponentSize | undefined` — Field size: `tiny`, `small`, `medium` (default), `large` or `giant`. Not `size`, which on an `<input>` is the HTML attribute for its width in characters.
- `fullWidth`: `boolean` — Fills the container's width.
- `ghost`: `boolean` — Shows no background or border at rest; under the pointer and with focus the input looks as usual. Fits fields edited in place, e.g. a title.
- `shape`: `NbComponentShape | undefined` — `rectangle` (default), `semi-round` or `round`.
- `status`: `NbComponentOrCustomStatus` — Colours the field: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`. With `nbValidation`, the validation status takes over while the control shows errors or success.

### Properties

- `fieldSize`: `WritableSignal<NbComponentSize>` — The fieldSize in use: the input's, the app's default, or 'medium'.
- `focused`: `WritableSignal<boolean>` — Whether the field has focus, for the form field around it.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.

### Methods

- `ngDoCheck(): void`

### Theme variables

- `control-tiny-height`: `calc(1.375rem + 2px)`, following `input-tiny-text-line-height`
- `control-small-height`: `calc(1.875rem + 2px)`, following `input-small-text-line-height`
- `control-medium-height`: `calc(2.375rem + 2px)`, following `input-medium-text-line-height`
- `control-large-height`: `calc(2.875rem + 2px)`, following `input-large-text-line-height`
- `control-giant-height`: `calc(3.375rem + 2px)`, following `input-giant-text-line-height`
- `control-tiny-inset`: `0.6875rem`
- `control-small-inset`: `0.9375rem`
- `control-medium-inset`: `1.1875rem`
- `control-large-inset`: `1.1875rem`
- `control-giant-inset`: `1.4375rem`
- `input-ghost-background-color`: `rgba(0, 0, 0, 0)`
- `input-ghost-border-color`: `rgba(0, 0, 0, 0)`
- `input-tiny-width`: `11.25rem`
- `input-small-width`: `11.5rem`
- `input-medium-width`: `13rem`
- `input-large-width`: `13rem`
- `input-giant-width`: `15.75rem`
- `input-border-style`: `solid`
- `input-border-width`: `1px`
- `input-placeholder-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `input-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `input-basic-text-color`: `#222b45`, following `text-basic-color`
- `input-basic-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `input-basic-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-basic-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-basic-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `input-basic-focus-and-hover-background-color`: `#edf1f7`, following `input-basic-hover-background-color`
- `input-basic-focus-and-hover-border-color`: `#e4e9f2`, following `input-basic-hover-border-color`
- `input-basic-focus-border-color`: `#3469d1`, following `color-primary-default-border`
- `input-basic-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `input-basic-hover-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-basic-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-basic-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-basic-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-primary-text-color`: `#222b45`, following `text-basic-color`
- `input-primary-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `input-primary-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-primary-border-color`: `#3469d1`, following `color-primary-default`
- `input-primary-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `input-primary-focus-and-hover-background-color`: `#edf1f7`, following `input-primary-hover-background-color`
- `input-primary-focus-and-hover-border-color`: `#5c89e4`, following `input-primary-hover-border-color`
- `input-primary-focus-border-color`: `#1e4396`, following `color-primary-focus-border`
- `input-primary-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `input-primary-hover-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `input-primary-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-primary-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-primary-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-success-text-color`: `#222b45`, following `text-basic-color`
- `input-success-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `input-success-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-success-border-color`: `#03ce86`, following `color-success-default`
- `input-success-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `input-success-focus-and-hover-background-color`: `#edf1f7`, following `input-success-hover-background-color`
- `input-success-focus-and-hover-border-color`: `#3ae195`, following `input-success-hover-border-color`
- `input-success-focus-border-color`: `#00997a`, following `color-success-focus-border`
- `input-success-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `input-success-hover-border-color`: `#3ae195`, following `color-success-hover-border`
- `input-success-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-success-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-success-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-info-text-color`: `#222b45`, following `text-basic-color`
- `input-info-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `input-info-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-info-border-color`: `#0095ff`, following `color-info-default`
- `input-info-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `input-info-focus-and-hover-background-color`: `#edf1f7`, following `input-info-hover-background-color`
- `input-info-focus-and-hover-border-color`: `#42aaff`, following `input-info-hover-border-color`
- `input-info-focus-border-color`: `#0057c2`, following `color-info-focus-border`
- `input-info-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `input-info-hover-border-color`: `#42aaff`, following `color-info-hover-border`
- `input-info-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-info-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-info-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-warning-text-color`: `#222b45`, following `text-basic-color`
- `input-warning-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `input-warning-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-warning-border-color`: `#ffaa00`, following `color-warning-default`
- `input-warning-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `input-warning-focus-and-hover-background-color`: `#edf1f7`, following `input-warning-hover-background-color`
- `input-warning-focus-and-hover-border-color`: `#ffc94d`, following `input-warning-hover-border-color`
- `input-warning-focus-border-color`: `#b86e00`, following `color-warning-focus-border`
- `input-warning-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `input-warning-hover-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `input-warning-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-warning-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-warning-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-danger-text-color`: `#222b45`, following `text-basic-color`
- `input-danger-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `input-danger-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-danger-border-color`: `#ff3d71`, following `color-danger-default`
- `input-danger-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `input-danger-focus-and-hover-background-color`: `#edf1f7`, following `input-danger-hover-background-color`
- `input-danger-focus-and-hover-border-color`: `#ff708d`, following `input-danger-hover-border-color`
- `input-danger-focus-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `input-danger-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `input-danger-hover-border-color`: `#ff708d`, following `color-danger-hover-border`
- `input-danger-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `input-danger-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `input-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-danger-disabled-placeholder-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `input-control-text-color`: `#ffffff`, following `text-control-color`
- `input-control-placeholder-text-color`: `#ffffff`, following `text-control-color`
- `input-control-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-basic-control-transparent-300`
- `input-control-border-color`: `rgba(255, 255, 255, 0.4)`, following `color-basic-control-transparent-500`
- `input-control-focus-background-color`: `rgba(255, 255, 255, 0.4)`, following `color-basic-control-transparent-500`
- `input-control-focus-and-hover-background-color`: `rgba(255, 255, 255, 0.32)`, following `input-control-hover-background-color`
- `input-control-focus-and-hover-border-color`: `#ffffff`, following `input-control-hover-border-color`
- `input-control-focus-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `input-control-hover-background-color`: `rgba(255, 255, 255, 0.32)`, following `color-basic-control-transparent-400`
- `input-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `input-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-control-transparent-disabled`
- `input-control-disabled-border-color`: `rgba(143, 155, 179, 0.24)`, following `color-control-transparent-disabled-border`
- `input-control-disabled-text-color`: `#ffffff`, following `text-control-color`
- `input-control-disabled-placeholder-text-color`: `#ffffff`, following `text-control-color`
- `input-rectangle-border-radius`: `0.25rem`, following `border-radius`
- `input-semi-round-border-radius`: `0.75rem`, following `border-radius`
- `input-round-border-radius`: `100rem`
- `input-textarea-max-border-radius`: `1rem`
- `input-tiny-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `input-tiny-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `input-tiny-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `input-tiny-placeholder-text-font-size`: `0.75rem`, following `input-tiny-text-font-size`
- `input-tiny-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `input-tiny-placeholder-text-line-height`: `1rem`, following `input-tiny-text-line-height`
- `input-tiny-padding`: `calc(0.6875rem - 1px)`, following `control-tiny-inset`
- `input-tiny-max-width`: `20rem`
- `input-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `input-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `input-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `input-small-placeholder-text-font-size`: `0.8125rem`, following `input-small-text-font-size`
- `input-small-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `input-small-placeholder-text-line-height`: `1.5rem`, following `input-small-text-line-height`
- `input-small-padding`: `calc(0.9375rem - 1px)`, following `control-small-inset`
- `input-small-max-width`: `20rem`
- `input-medium-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `input-medium-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `input-medium-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `input-medium-placeholder-text-font-size`: `0.9375rem`, following `input-medium-text-font-size`
- `input-medium-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `input-medium-placeholder-text-line-height`: `1.5rem`, following `input-medium-text-line-height`
- `input-medium-padding`: `calc(1.1875rem - 1px)`, following `control-medium-inset`
- `input-medium-max-width`: `20rem`
- `input-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `input-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `input-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `input-large-placeholder-text-font-size`: `0.9375rem`, following `input-large-text-font-size`
- `input-large-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `input-large-placeholder-text-line-height`: `1.5rem`, following `input-large-text-line-height`
- `input-large-padding`: `calc(1.1875rem - 1px)`, following `control-large-inset`
- `input-large-max-width`: `30rem`
- `input-giant-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `input-giant-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `input-giant-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `input-giant-placeholder-text-font-size`: `1.125rem`, following `input-giant-text-font-size`
- `input-giant-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `input-giant-placeholder-text-line-height`: `1.5rem`, following `input-giant-text-line-height`
- `input-giant-padding`: `calc(1.4375rem - 1px)`, following `control-giant-inset`
- `input-giant-max-width`: `30rem`

## NbNumberInputDirective

A number input whose value is scaled for display, e.g. a fraction shown as a percent, or radians shown in degrees.
Use it on an `nbInput`, and show the unit in a form field suffix:

```html
<nb-form-field>
  <input nbInput nbNumberInput [scale]="100" min="0" max="100" [(ngModel)]="opacity" />
  <span nbSuffix>%</span>
</nb-form-field>
```

With `scale` at 100 the input shows 50 for a value of 0.5. `min`, `max` and `step` are in the units it shows,
as on any number input, and so are the `min` and `max` errors it gives forms. While the text isn't a number, e.g.
`1e`, the value stays the last one and the field has the `nbNumberInputParse` error. Its errors are
`{ kind, message, …data }`, with the messages of `nb-validation-errors`, in reactive, template-driven and signal
forms alike.

### Example: Number input

`input/input-number.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbNumberInputDirective,
    NbFormFieldComponent,
    NbSuffixDirective,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-number',
    templateUrl: './input-number.component.html',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbSuffixDirective,
        NbInputDirective,
        NbNumberInputDirective,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class InputNumberComponent {
    readonly radiansToDegrees = 180 / Math.PI

    // A fraction, shown as a percent.
    readonly opacity = new FormControl(0.5)
    // Radians, shown in degrees.
    readonly rotation = new FormControl(Math.PI / 2)
}
```

`input/input-number.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <label for="input-number-opacity">Opacity</label>
        <div>
            <nb-form-field>
                <input nbInput
                    nbNumberInput
                    id="input-number-opacity"
                    [scale]="100"
                    min="0"
                    max="100"
                    [formControl]="opacity"
                    nbValidation
                    #opacityValidation="nbValidation" />
                <span nbSuffix>%</span>
            </nb-form-field>
            <nb-validation-errors [for]="opacityValidation" />
        </div>
        <p class="caption">Value: {{ opacity.value }}</p>

        <label for="input-number-rotation">Rotation</label>
        <nb-form-field>
            <input nbInput
                nbNumberInput
                id="input-number-rotation"
                [scale]="radiansToDegrees"
                min="0"
                max="360"
                step="15"
                [formControl]="rotation" />
            <span nbSuffix>deg</span>
        </nb-form-field>
        <p class="caption">Value: {{ rotation.value }}</p>
    </nb-card-body>
</nb-card>
```

The arrow keys step the value, as on any number input, and Page Up and Page Down by ten steps. `stepUp()` and
`stepDown()` step it from code, and `canStepUp` and `canStepDown` say whether a step is possible: not at a limit,
nor while the input is disabled or read-only.

`nb-spin-buttons` adds buttons that step it, see `NbSpinButtonsComponent`.

It's in an entry point of its own, as it brings `@angular/forms` with it: import `NbNumberInputDirective` from `@liquid-js/lyr-core/number-input` beside `NbInputDirective`.

It sets the input's type; leave the `type` attribute out, as Angular's own `min` and `max` validators apply to
inputs with it, and they compare the value without its scale.

### Inputs

- `max`: `number | undefined` — The greatest number it accepts, in the units it shows.
- `min`: `number | undefined` — The least number it accepts, in the units it shows.
- `scale`: `number` — How many of the units it shows make up one of the value's, e.g. 100 for a fraction shown as a percent.
- `step`: `number | 'any' | undefined` — How far the arrow keys and the spin buttons move it, in the units it shows; `any` for no steps, which steps by 1. 1 by default, as on any number input.

### Properties

- `canStepDown`: `Signal<boolean>` — Whether a step down is possible now: above `min`, and the input neither disabled nor read-only.
- `canStepUp`: `Signal<boolean>` — Whether a step up is possible now: below `max`, and the input neither disabled nor read-only.

### Methods

- `ngOnInit(): void`
- `registerOnChange(fn: (value: number | null) => void): void`
- `registerOnTouched(fn: () => void): void`
- `registerOnValidatorChange(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `stepDown(count: ): void` — Steps the value down by `count` steps, as the arrow key does: onto the next step from `min`, at least to `min`. The form control updates and the input fires `input` and `change`, as when it's typed. Nothing changes at the limit, or while the input is disabled or read-only.
- `stepUp(count: ): void` — Steps the value up by `count` steps, as the arrow key does: onto the next step from `min`, at most to `max`. The form control updates and the input fires `input` and `change`, as when it's typed. Nothing changes at the limit, or while the input is disabled or read-only.
- `validate(control: AbstractControl): ValidationErrors | null`
- `writeValue(value: unknown): void`

## NbSpinButtonsComponent

Buttons that step a number input up and down, beside it, e.g. for a quantity. Put them in the field's suffix, where
they step its `nbNumberInput`:

```html
<nb-form-field>
  <input nbInput nbNumberInput min="1" max="20" [(ngModel)]="guests" />
  <nb-spin-buttons nbSuffix />
</nb-form-field>
```

Elsewhere, `for` names the input: its `nbNumberInput`, e.g. `#guests="nbNumberInput"`, or its element.

### Example: Spin buttons

`input/input-spin-buttons.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbSpinButtonsComponent,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-spin-buttons',
    templateUrl: './input-spin-buttons.component.html',
    // The buttons beside the field, rather than in it.
    styles: '.price { display: flex; align-items: center; gap: 0.5rem; }',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbSuffixDirective,
        NbInputDirective,
        NbNumberInputDirective,
        NbSpinButtonsComponent
    ]
})
export class InputSpinButtonsComponent {
    readonly guests = new FormControl(2)
    readonly nightlyPrice = new FormControl(120)
}
```

`input/input-spin-buttons.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <label for="input-spin-guests">Guests</label>
        <nb-form-field>
            <input nbInput
                nbNumberInput
                id="input-spin-guests"
                min="1"
                max="8"
                [formControl]="guests" />
            <nb-spin-buttons nbSuffix />
        </nb-form-field>

        <label for="input-spin-price">Price per night (USD)</label>
        <div class="price">
            <input nbInput
                nbNumberInput
                #price="nbNumberInput"
                id="input-spin-price"
                min="50"
                max="500"
                step="10"
                [formControl]="nightlyPrice" />
            <nb-spin-buttons layout="inline"
                [for]="price" />
        </div>
        <p class="caption">{{ guests.value }} guests, {{ nightlyPrice.value }} USD a night</p>
    </nb-card-body>
</nb-card>
```

A button steps the value as the arrow keys do, within `min` and `max` and by `step`, and the form control updates as
when it's typed. Held down, it steps again after 0.4 seconds, then 20 times a second, until it's released, the
pointer leaves it or the window loses the focus. Each button is disabled at its limit, and both while the input is
disabled or read-only.

The buttons don't take the focus: keyboard users step with the arrow keys and Page Up and Page Down in the input
itself, so the buttons are skipped by Tab, and a mouse press on one puts the focus in the input, as the browser's
own spin buttons do; a touch doesn't, so it doesn't open the on-screen keyboard. Screen readers name them
"Increase" and "Decrease", the `numberInput` texts of `provideNbTexts`. With them, the browser's own spin buttons
are hidden.

`layout` is `stacked` (the default), two small arrows one above the other at the field's end, as on macOS and in
KDE, or `inline`, a decrease and an increase button side by side, as on Windows, in GNOME and on phones. The app's
default is `spinButtons.layout` in `provideNbComponentDefaults`, which each platform look sets to its own.

### Example: Spin button layouts

`input/input-spin-buttons-layouts.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbComponentSize,
    NbFormFieldComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbSpinButtonsComponent,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-input-spin-buttons-layouts',
    templateUrl: './input-spin-buttons-layouts.component.html',
    styles: '.row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbSuffixDirective,
        NbInputDirective,
        NbNumberInputDirective,
        NbSpinButtonsComponent
    ]
})
export class InputSpinButtonsLayoutsComponent {
    readonly sizes: NbComponentSize[] = ['small', 'medium', 'large']
    readonly quantity = new FormControl(3)
}
```

`input/input-spin-buttons-layouts.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        @for (size of sizes; track size) {
            <div class="row">
                <nb-form-field>
                    <input nbInput
                        nbNumberInput
                        [fieldSize]="size"
                        min="0"
                        max="99"
                        [attr.aria-label]="'Stacked, ' + size"
                        [formControl]="quantity" />
                    <nb-spin-buttons nbSuffix
                        layout="stacked" />
                </nb-form-field>
                <nb-form-field>
                    <input nbInput
                        nbNumberInput
                        [fieldSize]="size"
                        min="0"
                        max="99"
                        [attr.aria-label]="'Inline, ' + size"
                        [formControl]="quantity" />
                    <nb-spin-buttons nbSuffix
                        layout="inline" />
                </nb-form-field>
            </div>
        }
    </nb-card-body>
</nb-card>
```

They take the size of the field. In a right-to-left page they're at the field's left end, and in the `inline` layout
the increase button is the leftmost; the arrows still point up and down.

It's in the number input's entry point: import `NbSpinButtonsComponent` from `@liquid-js/lyr-core/number-input`.

### Inputs

- `for`: `NbNumberInputDirective | HTMLInputElement` — The number input the buttons step: its `nbNumberInput`, e.g. `#guests="nbNumberInput"`, or its element. In an `nb-form-field`, its number input by default.
- `layout`: `NbSpinButtonsLayout | undefined` — `stacked`, two small arrows one above the other, or `inline`, a decrease and an increase button side by side. Unset, it follows the app's default, or `stacked`.

### Properties

- `layout`: `WritableSignal<NbSpinButtonsLayout>` — The layout in use: the input's, the app's default, or 'stacked'.
- `target`: `Signal<NbNumberInputDirective | undefined>` — The number input the buttons step: the one `for` names, or the form field's.

### Theme variables

- `spin-buttons-padding`: `0.1875rem`
- `spin-buttons-gap`: `0`
- `spin-buttons-border-radius`: `0.25rem`, following `border-radius`
- `spin-buttons-background-color`: `rgba(0, 0, 0, 0)`
- `spin-buttons-text-color`: `#8f9bb3`, following `text-hint-color`
- `spin-buttons-hover-background-color`: `rgba(143, 155, 179, 0.08)`, following `color-basic-transparent-100`
- `spin-buttons-hover-text-color`: `#222b45`, following `text-basic-color`
- `spin-buttons-active-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `spin-buttons-active-text-color`: `#222b45`, following `text-basic-color`
- `spin-buttons-disabled-background-color`: `rgba(0, 0, 0, 0)`
- `spin-buttons-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `spin-buttons-stacked-tiny-width`: `1rem`
- `spin-buttons-stacked-small-width`: `1.125rem`
- `spin-buttons-stacked-medium-width`: `1.25rem`
- `spin-buttons-stacked-large-width`: `1.5rem`
- `spin-buttons-stacked-giant-width`: `1.75rem`
- `spin-buttons-stacked-tiny-icon-size`: `0.75rem`
- `spin-buttons-stacked-small-icon-size`: `0.875rem`
- `spin-buttons-stacked-medium-icon-size`: `1rem`
- `spin-buttons-stacked-large-icon-size`: `1.125rem`
- `spin-buttons-stacked-giant-icon-size`: `1.25rem`
- `spin-buttons-inline-tiny-width`: `calc(-0.375rem + calc(1.375rem + 2px))`, following `control-tiny-height`
- `spin-buttons-inline-small-width`: `calc(-0.375rem + calc(1.875rem + 2px))`, following `control-small-height`
- `spin-buttons-inline-medium-width`: `calc(-0.375rem + calc(2.375rem + 2px))`, following `control-medium-height`
- `spin-buttons-inline-large-width`: `calc(-0.375rem + calc(2.875rem + 2px))`, following `control-large-height`
- `spin-buttons-inline-giant-width`: `calc(-0.375rem + calc(3.375rem + 2px))`, following `control-giant-height`
- `spin-buttons-inline-tiny-icon-size`: `0.75rem`, following `form-field-addon-tiny-icon-size`
- `spin-buttons-inline-small-icon-size`: `1rem`, following `form-field-addon-small-icon-size`
- `spin-buttons-inline-medium-icon-size`: `1.25rem`, following `form-field-addon-medium-icon-size`
- `spin-buttons-inline-large-icon-size`: `1.5rem`, following `form-field-addon-large-icon-size`
- `spin-buttons-inline-giant-icon-size`: `1.5rem`, following `form-field-addon-giant-icon-size`

## NbTextareaAutosizeDirective

Grows an `nbInput` textarea with its value, from its `rows`, or `minRows`, up to `maxRows`, after which it scrolls:

```html
<textarea nbInput fullWidth nbAutosize maxRows="6" placeholder="Notes"></textarea>
```

Its rows are lines of the field's size, with its padding and border around them, so a one-row textarea is as tall as
a one-line input. An empty one fits its placeholder. It can't be resized by hand, as its value sets its height.

### Example: Growing textarea

`input/input-autosize.component.ts`, as above.

`input/input-autosize.component.html`, as above.

The CDK's `cdkTextareaAutosize` measures its lines before `nbInput` gives the field its size, and sets the height of
the text without the field's padding, so a field it sizes is too short: use `nbAutosize` instead.

### Inputs

- `maxRows`: `number | undefined` — The most rows it grows to; a longer value scrolls. Unset by default, so it grows with any value.
- `minRows`: `number | undefined` — The fewest rows it shows, empty or not. By default, its `rows`, which is 2 unless it's set.

## NbFormFieldComponent

Shows content before and after a control, such as `nbInput`: an icon, a button or text marked `nbPrefix` or
`nbSuffix`.

Addons are at least `form-field-addon-{size}-width` wide, and grow to fit their content, e.g. a unit or a URL
scheme; the control's padding follows their width.

The form field is `form-field-{size}-width` wide, at most `form-field-{size}-max-width`, as its control is. Make the
control `fullWidth` to have both fill their container, rather than setting a width on `nb-form-field`.

### Methods

- `ngAfterContentChecked(): void`

### Theme variables

- `form-field-addon-basic-text-color`: `#8f9bb3`, following `text-hint-color`
- `form-field-addon-basic-highlight-text-color`: `#3469d1`, following `color-primary-500`
- `form-field-addon-primary-text-color`: `#3469d1`, following `color-primary-500`
- `form-field-addon-primary-highlight-text-color`: `#2955b1`, following `color-primary-600`
- `form-field-addon-success-text-color`: `#03ce86`, following `color-success-500`
- `form-field-addon-success-highlight-text-color`: `#02b184`, following `color-success-600`
- `form-field-addon-info-text-color`: `#0095ff`, following `color-info-500`
- `form-field-addon-info-highlight-text-color`: `#006fd6`, following `color-info-600`
- `form-field-addon-warning-text-color`: `#ffaa00`, following `color-warning-500`
- `form-field-addon-warning-highlight-text-color`: `#db8b00`, following `color-warning-600`
- `form-field-addon-danger-text-color`: `#ff3d71`, following `color-danger-500`
- `form-field-addon-danger-highlight-text-color`: `#db2c66`, following `color-danger-600`
- `form-field-addon-control-text-color`: `#ffffff`, following `color-control-default`
- `form-field-addon-control-highlight-text-color`: `#ffffff`, following `color-control-default`
- `form-field-addon-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `form-field-addon-tiny-height`: `calc(1.375rem + 2px)`, following `control-tiny-height`
- `form-field-addon-tiny-width`: `calc(1.375rem + 2px)`, following `form-field-addon-tiny-height`
- `form-field-tiny-width`: `11.25rem`, following `input-tiny-width`
- `form-field-small-width`: `11.5rem`, following `input-small-width`
- `form-field-medium-width`: `13rem`, following `input-medium-width`
- `form-field-large-width`: `13rem`, following `input-large-width`
- `form-field-giant-width`: `15.75rem`, following `input-giant-width`
- `form-field-tiny-max-width`: `20rem`, following `input-tiny-max-width`
- `form-field-small-max-width`: `20rem`, following `input-small-max-width`
- `form-field-medium-max-width`: `20rem`, following `input-medium-max-width`
- `form-field-large-max-width`: `30rem`, following `input-large-max-width`
- `form-field-giant-max-width`: `30rem`, following `input-giant-max-width`
- `form-field-addon-tiny-icon-size`: `0.75rem`, following `button-tiny-icon-size`
- `form-field-addon-tiny-font-size`: `0.625rem`, following `text-button-tiny-font-size`
- `form-field-addon-tiny-line-height`: `0.75rem`, following `text-button-tiny-line-height`
- `form-field-addon-tiny-font-weight`: `700`, following `text-button-font-weight`
- `form-field-addon-small-height`: `calc(1.875rem + 2px)`, following `control-small-height`
- `form-field-addon-small-width`: `calc(1.875rem + 2px)`, following `form-field-addon-small-height`
- `form-field-addon-small-icon-size`: `1rem`, following `button-small-icon-size`
- `form-field-addon-small-font-size`: `0.75rem`, following `text-button-small-font-size`
- `form-field-addon-small-line-height`: `1rem`, following `text-button-small-line-height`
- `form-field-addon-small-font-weight`: `700`, following `text-button-font-weight`
- `form-field-addon-medium-height`: `calc(2.375rem + 2px)`, following `control-medium-height`
- `form-field-addon-medium-width`: `calc(2.375rem + 2px)`, following `form-field-addon-medium-height`
- `form-field-addon-medium-icon-size`: `1.25rem`, following `button-medium-icon-size`
- `form-field-addon-medium-font-size`: `0.875rem`, following `text-button-medium-font-size`
- `form-field-addon-medium-line-height`: `1rem`, following `text-button-medium-line-height`
- `form-field-addon-medium-font-weight`: `700`, following `text-button-font-weight`
- `form-field-addon-large-height`: `calc(2.875rem + 2px)`, following `control-large-height`
- `form-field-addon-large-width`: `calc(2.875rem + 2px)`, following `form-field-addon-large-height`
- `form-field-addon-large-icon-size`: `1.5rem`, following `button-large-icon-size`
- `form-field-addon-large-font-size`: `1rem`, following `text-button-large-font-size`
- `form-field-addon-large-line-height`: `1.25rem`, following `text-button-large-line-height`
- `form-field-addon-large-font-weight`: `700`, following `text-button-font-weight`
- `form-field-addon-giant-height`: `calc(3.375rem + 2px)`, following `control-giant-height`
- `form-field-addon-giant-width`: `calc(3.375rem + 2px)`, following `form-field-addon-giant-height`
- `form-field-addon-giant-icon-size`: `1.5rem`, following `button-giant-icon-size`
- `form-field-addon-giant-font-size`: `1.125rem`, following `text-button-giant-font-size`
- `form-field-addon-giant-line-height`: `1.5rem`, following `text-button-giant-line-height`
- `form-field-addon-giant-font-weight`: `700`, following `text-button-font-weight`

## NbPrefixDirective

Marks content of an `nb-form-field` to show before its control, e.g. an icon.

## NbSuffixDirective

Marks content of an `nb-form-field` to show after its control, e.g. a button that shows a password.

This page on the web: https://liquid-js.github.io/lyra/components/forms/input/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
