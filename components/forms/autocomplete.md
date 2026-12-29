# Autocomplete

## NbAutocompleteDirective

Attaches an `nb-autocomplete` to an input: its options open below the input when the user focuses or
clicks it, or types, and the chosen one fills the input.

The input is a combobox. Up and Down open the options and move the active one, Enter selects it, Escape closes
the options and keeps the text, and they close when the focus leaves them. A form control bound to the input gets
the typed text as well as the value of a chosen option.

### Example: Showcase

`autocomplete/autocomplete-showcase.component.ts`:

```ts
import { Component, ElementRef, signal, viewChild } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-showcase',
    templateUrl: './autocomplete-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbAutocompleteDirective,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteShowcaseComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly filteredOptions = signal(this.options)

    readonly input = viewChild.required<ElementRef<HTMLInputElement>>('autoInput')

    private filter(value: string): string[] {
        const filterValue = value.toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    onChange() {
        this.filteredOptions.set(this.filter(this.input().nativeElement.value))
    }

    onSelectionChange(value?: string) {
        this.filteredOptions.set(this.filter(value ?? ''))
    }

}
```

`autocomplete/autocomplete-showcase.component.html`:

```html
<nb-card size="small">
    <nb-card-body>

        <input #autoInput
            nbInput
            type="text"
            (input)="onChange()"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto
            (selectedChange)="onSelectionChange($event)">

            @for (option of filteredOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
```

### Installation

Import `NbAutocompleteDirective`, `NbAutocompleteComponent`, `NbOptionComponent` into your standalone component:
```ts
@Component({
  imports: [NbAutocompleteDirective, NbAutocompleteComponent, NbOptionComponent],
})
export class PageComponent { }
```

### Usage

The input binds to a form control or `ngModel`:

### Example: Autocomplete form binding

`autocomplete/autocomplete-form.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-form',
    templateUrl: './autocomplete-form.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteFormComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly inputFormControl = new FormControl()
    readonly filteredControlOptions = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )
    readonly filteredNgModelOptions = signal(this.options)
    value?: string

    private filter(value: string): string[] {
    // The model is null or undefined when the input is cleared.
        const filterValue = (value ?? '').toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    onModelChange(value: string) {
        this.filteredNgModelOptions.set(this.filter(value))
    }
}
```

`autocomplete/autocomplete-form.component.html`:

```html
<nb-card size="small">
    <nb-card-body class="example-items-rows">

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Form control"
            [nbAutocomplete]="autoControl" />

        <nb-autocomplete #autoControl>

            @for (option of filteredControlOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

        <input [ngModel]="value"
            (ngModelChange)="onModelChange($event)"
            nbInput
            type="text"
            placeholder="ngModel"
            [nbAutocomplete]="autoNgModel" />

        <nb-autocomplete #autoNgModel>

            @for (option of filteredNgModelOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
```

Options are grouped with `nb-option-group`:

### Example: Grouping

`autocomplete/autocomplete-group.component.ts`:

```ts
import { Component } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionGroupComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

export interface Group {
    name: string
    children: string[]
}

@Component({
    selector: 'nb-autocomplete-group',
    templateUrl: './autocomplete-group.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionGroupComponent,
        NbOptionComponent
    ]
})
export class AutocompleteGroupComponent {

    readonly groups: Group[] = [
        {
            name: 'Group 1',
            children: ['Option 11', 'Option 12', 'Option 13']
        },
        {
            name: 'Group 2',
            children: ['Option 21', 'Option 22', 'Option 23']
        },
        {
            name: 'Group 3',
            children: ['Option 31', 'Option 32', 'Option 33']
        }
    ]

    readonly inputFormControl = new FormControl()
    readonly filteredGroups = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )

    private filterChildren(children: string[], filterValue: string) {
        return children.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    private filter(value: string): Group[] {
        const filterValue = value.toLowerCase()
        return this.groups
            .map((group) => ({
                name: group.name,
                children: this.filterChildren(group.children, filterValue)
            }))
            .filter((group) => group.children.length)
    }

    trackByFn(index: number, item: Group) {
        return item.name
    }

}
```

`autocomplete/autocomplete-group.component.html`:

```html
<nb-card size="medium">
    <nb-card-body>

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto>

            @for (group of filteredGroups(); track trackByFn($index, group)) {
            <nb-option-group [title]="group.name">
                @for (option of group.children; track option) {
                <nb-option [value]="option">
                    {{ option }}
                </nb-option>
                }
            </nb-option-group>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
```

`handleDisplayFn` turns a value into the text shown in the input, e.g. for options with object values:

### Example: Custom display

`autocomplete/autocomplete-custom-display.component.ts`:

```ts
import { Component } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-custom-display',
    templateUrl: './autocomplete-custom-display.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteCustomDisplayComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly inputFormControl = new FormControl()
    readonly filteredOptions = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )

    private filter(value: string): string[] {
        const filterValue = value.toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    viewHandle(value: string) {
        return value.toUpperCase()
    }
}
```

`autocomplete/autocomplete-custom-display.component.html`:

```html
<nb-card size="small">
    <nb-card-body>

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto
            [handleDisplayFn]="viewHandle">

            @for (option of filteredOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
```

With `activeFirst` the first option is active as soon as the options open, so Enter selects it:

### Example: Active first

`autocomplete/autocomplete-active-first.component.ts`:

```ts
import { Component } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-active-first',
    templateUrl: './autocomplete-active-first.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteActiveFirstComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly inputFormControl = new FormControl()
    readonly filteredOptions = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )

    private filter(value: string): string[] {
        const filterValue = value.toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

}
```

`autocomplete/autocomplete-active-first.component.html`:

```html
<nb-card size="small">
    <nb-card-body>

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto
            activeFirst>

            @for (option of filteredOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
```

The input is disabled with `disabled`, or through its form control:

### Example: Disabled

`autocomplete/autocomplete-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-disabled',
    templateUrl: './autocomplete-disabled.component.html',
    styleUrls: ['./autocomplete-disabled.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbInputDirective,
        NbAutocompleteDirective,
        FormsModule,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteDisabledComponent {
    options = ['Option 1', 'Option 2', 'Option 3']
    disabled = true
    inputFormControl = new FormControl({ value: null, disabled: true })

    toggleDisabled() {
        this.disabled = !this.disabled
        if (this.disabled) {
            this.inputFormControl.disable()
        } else {
            this.inputFormControl.enable()
        }
    }
}
```

`autocomplete/autocomplete-disabled.component.html`:

```html
<nb-card size="small">
    <nb-card-body class="example-items-col">

        <button (click)="toggleDisabled()"
            nbButton>Toggle disabled</button>

        <label>
            <span class="label">Disabled via <i>disabled</i> attribute</span>
            <input [nbAutocomplete]="auto"
                [disabled]="disabled"
                nbInput
                type="text"
                placeholder="Plain input" />
        </label>

        <label>
            <span class="label">Disabled via <i>formControl</i></span>
            <input [nbAutocomplete]="auto"
                [formControl]="inputFormControl"
                nbInput
                type="text"
                placeholder="Form control" />
        </label>

        <nb-autocomplete #auto>
            @for (option of options; track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }
        </nb-autocomplete>

    </nb-card-body>
</nb-card>
```

`autocomplete/autocomplete-disabled.component.scss`:

```scss
.label {
    display: block;
    margin-bottom: 0.5rem;
}
```

### Inputs

- `nbAutocomplete`: `NbAutocompleteComponent<T>` — The `nb-autocomplete` with the options.
- `customOverlayHost`: `ElementRef` — An element to position the options at instead of the input.
- `overlayOffset`: `number` — The options' distance from the input, in pixels.
- `scrollStrategy`: `NbScrollStrategies` — What scrolling the page does while the options are open: `block` (default) prevents it, `close` closes them, `reposition` moves them along, and `noop` leaves them where they are.

### Properties

- `isClosed`: `Signal<boolean>` — Whether the options are closed.
- `isOpen`: `Signal<boolean>` — Whether the options are open.
- `overlayHost`: `WritableSignal<ElementRef<any> | undefined>` — The element the options overlay is positioned at: `customOverlayHost` until a component such as `nb-tag-list` sets another, or else the input.
- `hasActiveOption`: `boolean` — Whether the open options have an active option, which Enter selects.

### Methods

- `countGroupLabelsBeforeOption(optionIndex: number, options: ReadonlyArray<NbOptionComponent<T>>, optionGroups: ReadonlyArray<NbOptionGroupComponent>): number` — The position of the option's group among the groups, counting from 1, or 0 for an option outside groups.
- `getOptionScrollPosition(optionOffset: number, optionHeight: number, currentScrollPosition: number, portalHeight: number): number`
- `handleBlur(): void`
- `handleInput(): void`
- `handleKeydown(): void`
- `hide(): void`
- `ngAfterViewInit(): void`
- `ngOnDestroy(): void`
- `registerOnChange(fn: (value: T | string) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(disabled: boolean): void`
- `show(): void`
- `writeValue(value: T): void`

## NbAutocompleteComponent

The options of an `input[nbAutocomplete]`, which the directive shows in an overlay below the input.

### Inputs

- `activeFirst`: `boolean` — Makes the first option active whenever the options open or change, so Enter selects it at once.
- `handleDisplayFn`: `(value: T | string) => string` — Turns a value into the text shown in the input, e.g. an object's name. It's given the text typed in the input too.
- `optionsListClass`: `NbClassInput` — Class of the `nb-option-list` holding the options.
- `optionsPanelClass`: `string | string[]` — Class of the overlay panel around the options list.
- `optionsWidth`: `number` — Width of the options list, in pixels; the input's width by default.
- `size`: `NbComponentSize | undefined` — The size of the options: `tiny`, `small`, `medium`, `large` or `giant`. Unset, they match the field the autocomplete is attached to, as a select's options match the select.

### Outputs

- `selectedChange`: `T | undefined` — Emits the value of an option chosen with a click or Enter, and a value the form control writes.

### Properties

- `fieldLabelledBy`: `WritableSignal<string | null>` — What names the field it's attached to, which the list is named by; `NbAutocompleteDirective` sets them.
- `hostRef`: `ElementRef<HTMLElement>` — The element the options are positioned at, which `NbAutocompleteDirective` sets when they first open.
- `id`: `string` — Id of the listbox, which the input's `aria-controls` points to while the options are open.
- `options`: `Signal<readonly NbOptionComponent<T>[]>` — The options in the content, inside groups or not.
- `overlayPosition`: `WritableSignal<NbPosition>` — Current overlay position, which `NbAutocompleteDirective` sets and the options list renders with.
- `portal`: `Signal<NbPortalDirective | undefined>` — The portal with the options list, which the directive attaches to its overlay.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the field's, the app's default for fields, or 'medium'.
- `hostWidth`: `number` — The width of the element the options are positioned at, which the options take unless `optionsWidth` is set.

### Methods

- `emitSelected(selected: T): void`
- `setHost(hostRef: ElementRef<HTMLElement>, fieldSize: Signal<NbComponentSize>): void` — Called by `NbAutocompleteDirective` when the options first open, with the element they are positioned at, for their width, and the size of the field they match.

## NbOptionComponent

An option of an `nb-select` or `nb-autocomplete`, with the `value` it selects; its content is its label. A
`disabled` option can't be chosen.

### Inputs

- `disabled`: `boolean` — Disables the option. An option in a disabled `nb-option-group` is disabled too.
- `selectAll`: `boolean` — In a multiple select, makes this the option that selects all others, or clears them when they're all selected. It acts on the options a search shows, and up to `maxSelections`.
- `value`: `unknown` — The value the select gets when the option is selected; an option without one clears the selection.

### Outputs

- `selectionChange`: `NbOptionComponent<T>` — Emits the option as it's selected or deselected.

### Properties

- `depth`: `number` — How deep it is in its select: 1 at the top, 2 in a nested option, and so on.
- `filtered`: `WritableSignal<boolean>` — Whether a select's search left the option out.
- `id`: `string` — Unique id of the element, for ARIA references such as `aria-activedescendant`.
- `multiple`: `Signal<boolean>` — Whether the option is in a multiple select.
- `ownDisabled`: `Signal<boolean>` — Whether the option is disabled by itself or its group, as opposed to by its select's `maxSelections`.
- `parentNested`: `NbOptionNestedComponent | null` — The nested option this one is in.
- `selected`: `Signal<boolean>` — Whether the option is selected.
- `withCheckbox`: `Signal<boolean>` — Whether the option shows a checkbox: in a multiple select, unless it clears the selection (`null` is a value in a `nullable` select).
- `disabled`: `boolean` — Whether the option is disabled: by itself, its group, a nested option it's in, or its select's `maxSelections`. A plain boolean, which the keyboard managers read.

### Methods

- `deselect(): void`
- `focus(): void`
- `getHostElement(): HTMLElement`
- `getLabel(): string`
- `onClick(event: Event): void`
- `select(): void`
- `setActiveStyles(): void`
- `setInactiveStyles(): void`
- `setNestedView(collapsed: boolean, level: number): void` — Set by a select with nested options: whether the option is out of view (in a collapsed or drilled-past nested option), and how deep it is in the view, as an item of its tree.

### Theme variables

- `option-background-color`: `#ffffff`, following `background-basic-color-1`
- `option-text-color`: `#222b45`, following `text-basic-color`
- `option-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `option-hover-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-hover`
- `option-hover-text-color`: `#222b45`, following `text-basic-color`
- `option-active-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-active`
- `option-active-text-color`: `#222b45`, following `text-basic-color`
- `option-focus-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-focus`
- `option-focus-text-color`: `#222b45`, following `text-basic-color`
- `option-selected-background-color`: `#3469d1`, following `color-primary-default`
- `option-selected-text-color`: `#ffffff`, following `text-control-primary-color`
- `option-selected-hover-background-color`: `#5c89e4`, following `color-primary-hover`
- `option-selected-hover-text-color`: `#ffffff`, following `text-control-primary-color`
- `option-selected-active-background-color`: `#2955b1`, following `color-primary-active`
- `option-selected-active-text-color`: `#ffffff`, following `text-control-primary-color`
- `option-selected-focus-background-color`: `#2955b1`, following `color-primary-focus`
- `option-selected-focus-text-color`: `#ffffff`, following `text-control-primary-color`
- `option-disabled-background-color`: `#ffffff`, following `background-basic-color-1`
- `option-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `option-tiny-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `option-tiny-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `option-tiny-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `option-tiny-padding`: `0.1875rem`
- `option-tiny-padding-inline`: `0.625rem`, following `control-tiny-inset`
- `option-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `option-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `option-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `option-small-padding`: `0.1875rem`
- `option-small-padding-inline`: `0.875rem`, following `control-small-inset`
- `option-medium-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `option-medium-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `option-medium-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `option-medium-padding`: `0.4375rem`
- `option-medium-padding-inline`: `1.125rem`, following `control-medium-inset`
- `option-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `option-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `option-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `option-large-padding`: `0.6875rem`
- `option-large-padding-inline`: `1.125rem`, following `control-large-inset`
- `option-giant-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `option-giant-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `option-giant-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `option-giant-padding`: `0.9375rem`
- `option-giant-padding-inline`: `1.375rem`, following `control-giant-inset`

## NbOptionListComponent

The scrolling container of options, groups and nested options, which a select or autocomplete opens in an overlay.
With 100 or more options shown, it lays out only the ones near its view; see `NbOptionListWindowing`.

### Inputs

- `label`: `string | null` — The list's name for assistive technology, where nothing in the page names it.
- `labelledBy`: `string | null` — Ids of what names the list for assistive technology, e.g. its field's label.
- `listId`: `string` — Id of the listbox, for a search input that controls it.
- `listRole`: `'listbox' | 'tree'` — The role of the list: a `tree` when it has nested options.
- `multiple`: `boolean` — Whether more than one option can be selected, for assistive technology.

### Methods

- `getScrollTop(): number`
- `ngAfterViewInit(): void`
- `setScrollTop(scrollTop: number): void`

### Theme variables

- `option-list-max-height`: `20rem`
- `option-list-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `option-list-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `option-list-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `option-list-shadow`: `none`
- `option-list-background-color`: `#ffffff`, following `background-basic-color-1`
- `option-list-border-style`: `solid`
- `option-list-border-width`: `0.0625rem`
- `option-list-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `option-list-border-radius`: `0.25rem`, following `border-radius`
- `option-list-adjacent-border-color`: `#e4e9f2`, following `option-list-border-color`
- `option-list-adjacent-border-style`: `solid`, following `option-list-border-style`
- `option-list-adjacent-border-width`: `0.0625rem`, following `option-list-border-width`
- `overlay-enter-animation-duration`: `120ms`
- `overlay-enter-animation-timing-function`: `ease-out`
- `overlay-leave-animation-duration`: `100ms`
- `overlay-leave-animation-timing-function`: `ease-out`
- `overlay-hidden-transform`: `translateY(-0.25rem)`

## NbOptionGroupComponent

Groups the options of a select or autocomplete under a `title`; a `disabled` group disables its options. The group
hides while a search leaves out all its options.

### Inputs

- `disabled`: `boolean` — Disables the options in the group.
- `title`: `string` — The group's heading, which names its options for assistive technology too.

### Methods

- `addOption(option: {filtered: Signal<boolean>}): void`
- `removeOption(option: {filtered: Signal<boolean>}): void`
- `setNestedView(collapsed: boolean, drilledInto: boolean): void` — Set by its select: whether nothing in the group is in view, e.g. the list is drilled into a nested option outside it, which hides it; or whether the list is drilled into a nested option in it, which hides only its title.

### Theme variables

- `option-group-text-color`: `#8f9bb3`, following `text-hint-color`
- `option-group-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `option-group-tiny-start-padding`: `1.875rem`, following `option-tiny-padding-inline`
- `option-group-small-start-padding`: `2.125rem`, following `option-small-padding-inline`
- `option-group-medium-start-padding`: `2.375rem`, following `option-medium-padding-inline`
- `option-group-large-start-padding`: `2.375rem`, following `option-large-padding-inline`
- `option-group-giant-start-padding`: `2.625rem`, following `option-giant-padding-inline`

This page on the web: https://liquid-js.github.io/lyra/components/forms/autocomplete/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
