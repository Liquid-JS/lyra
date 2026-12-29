# Select

## NbSelectComponent

A dropdown that selects one of its `nb-option`s, or several with `multiple`.

### Example: Showcase

`select/select-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-showcase',
    templateUrl: './select-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectShowcaseComponent {
    selectedItem = '2'
}
```

`select/select-showcase.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-select placeholder="Select Showcase"
            [(selected)]="selectedItem">
            <nb-option value="">Option empty</nb-option>
            <nb-option value="0">Option 0</nb-option>
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

### Installation

Import `NbSelectComponent`, `NbOptionComponent` into your standalone component:
```ts
@Component({
  imports: [NbSelectComponent, NbOptionComponent],
})
export class PageComponent { }
```

### Usage

Marked `multiple`, the select works with arrays only: it accepts and emits arrays.

Templates know which: `selectedChange` gives `T | null` for a single select and `T[]` for one marked `multiple`
(or `[multiple]="true"`), where `T` is the options' value type, so a handler can take exactly that. A `multiple`
bound to a `boolean` that may be either gives either. See `NbSelectValue`.

### Example: Multiple

`select/select-multiple.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-multiple',
    templateUrl: './select-multiple.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectMultipleComponent {
    // A multiple select gives the selected options' values as an array.
    readonly selected = signal(new Array<string>())
}
```

`select/select-multiple.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-select multiple
            placeholder="Multiple Select"
            [selected]="selected()"
            (selectedChange)="selected.set($event)">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
        <p>Selected: {{ selected().length ? selected().join(', ') : 'none' }}</p>
    </nb-card-body>
</nb-card>
```

With `chips`, a multiple select shows its selected options as tags of its own size, as far from its edges and from
each other as a tag list with an input of that size shows them, wrapping onto more rows. The select keeps its
background under the pointer while it shows them, as such a tag list does, so the tags stay apart from the field:

### Example: Chips

`select/select-chips.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbOptionComponent, NbSelectComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-chips',
    templateUrl: './select-chips.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectChipsComponent {
    readonly allergens = ['Gluten', 'Milk', 'Eggs', 'Nuts', 'Soy', 'Sesame']
    readonly selected = new FormControl(['Milk', 'Nuts'])
}
```

`select/select-chips.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-select multiple
            chips
            fullWidth
            placeholder="Allergens"
            [formControl]="selected">
            @for (allergen of allergens; track allergen) {
            <nb-option [value]="allergen">{{ allergen }}</nb-option>
            }
        </nb-select>
    </nb-card-body>
</nb-card>
```

With `searchable`, the open list has a search input that filters the options by their text, ignoring case and
accents; `searchFn` changes how options match. Focus stays in the input, and the arrow keys, Home, End and Enter
work the list:

### Example: Search

`select/select-search.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbOptionComponent,
    NbOptionGroupComponent,
    NbSelectComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-search',
    templateUrl: './select-search.component.html',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbSelectComponent,
        NbOptionComponent,
        NbOptionGroupComponent
    ]
})
export class SelectSearchComponent {
    readonly regions = [
        { name: 'Europe', countries: ['Austria', 'Belgium', 'France', 'Germany', 'Ireland', 'Italy', 'Spain'] },
        // Search ignores accents, so "curacao" finds Curaçao.
        { name: 'Americas', countries: ['Brazil', 'Canada', 'Curaçao', 'Mexico', 'United States'] },
        { name: 'Asia', countries: ['India', 'Japan', 'South Korea', 'Vietnam'] }
    ]
    readonly country = new FormControl<string | null>(null)
    readonly countries = new FormControl(new Array<string>())
}
```

`select/select-search.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-select searchable
            placeholder="Country"
            [formControl]="country">
            @for (region of regions; track region.name) {
            <nb-option-group [title]="region.name">
                @for (country of region.countries; track country) {
                <nb-option [value]="country">{{ country }}</nb-option>
                }
            </nb-option-group>
            }
        </nb-select>
        <nb-select searchable
            multiple
            chips
            placeholder="Countries"
            [formControl]="countries">
            @for (region of regions; track region.name) {
            <nb-option-group [title]="region.name">
                @for (country of region.countries; track country) {
                <nb-option [value]="country">{{ country }}</nb-option>
                }
            </nb-option-group>
            }
        </nb-select>
    </nb-card-body>
</nb-card>
```

In a multiple select, `<nb-option selectAll>` selects all enabled options (the ones a search shows), or clears them
when they're all selected; its checkbox shows when only some are. `maxSelections` caps how many options the user can
select, disabling the rest until one is deselected:

### Example: Select all and limits

`select/select-all.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbOptionComponent, NbSelectComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-all',
    templateUrl: './select-all.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectAllComponent {
    readonly toppings = ['Basil', 'Garlic', 'Mushrooms', 'Olives', 'Onion', 'Peppers', 'Tomato']
    readonly all = new FormControl(new Array<string>())
    readonly limited = new FormControl(['Basil'])
}
```

`select/select-all.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-select multiple
            chips
            searchable
            placeholder="Toppings"
            [formControl]="all">
            <nb-option selectAll>Select all</nb-option>
            @for (topping of toppings; track topping) {
            <nb-option [value]="topping">{{ topping }}</nb-option>
            }
        </nb-select>
        <nb-select multiple
            chips
            placeholder="Up to 3 toppings"
            [maxSelections]="3"
            [formControl]="limited">
            @for (topping of toppings; track topping) {
            <nb-option [value]="topping">{{ topping }}</nb-option>
            }
        </nb-select>
    </nb-card-body>
</nb-card>
```

Long lists stay fast: with 100 or more options shown, the list lays out only the ones near its view, and the rest
keep their place in the scroll. Options are still written as usual, e.g. with `@for`, can differ in height, and work
with search, the keyboard and assistive technology; this applies to every list of `nb-option`s, including
autocomplete.

An option without a value clears the selection, as writing `null` or `undefined` does.

### Example: Clean selection

`select/select-clean.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-clean',
    templateUrl: './select-clean.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectCleanComponent {}
```

`select/select-clean.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-select placeholder="Cleanable">
            <nb-option>Clean with option without value</nb-option>
            <nb-option [value]="null">Clean with null value</nb-option>
            <nb-option [value]="undefined">Clean with undefined value</nb-option>
            <nb-option [value]="0">Option 0</nb-option>
            <nb-option [value]="1">Option 1</nb-option>
            <nb-option [value]="2">Option 2</nb-option>
            <nb-option [value]="3">Option 3</nb-option>
            <nb-option [value]="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

With `nullable`, `null` is a value like any other: an option with a `null` value, e.g. "Auto", is selected and shown
when the value is `null`, and only options without a value clear the selection.

### Example: Nullable

`select/select-nullable.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbOptionComponent, NbSelectComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-nullable',
    templateUrl: './select-nullable.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectNullableComponent {
    // `null` lets the app pick the encoding; it's a choice of its own, shown as "Auto".
    readonly encoding = new FormControl<string | null>(null)
}
```

`select/select-nullable.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-select nullable
            placeholder="Encoding"
            [formControl]="encoding">
            <nb-option [value]="null">Auto</nb-option>
            <nb-option value="numeric">Numeric</nb-option>
            <nb-option value="alphanumeric">Alphanumeric</nb-option>
            <nb-option value="byte">Byte</nb-option>
        </nb-select>
        <span>Value: {{ encoding.value === null ? 'null' : encoding.value }}</span>
    </nb-card-body>
</nb-card>
```

The `ghost` appearance shows no background or border until the select is hovered, focused or open:

### Example: Ghost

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

The selection can be bound with the `selected` input:

```html
<nb-select [(selected)]="selected"></nb-select>
```

or with a form control or `ngModel`:

### Example: Select form binding

`select/select-form.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-form',
    templateUrl: './select-form.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbSelectComponent,
        FormsModule,
        NbOptionComponent,
        ReactiveFormsModule
    ]
})
export class SelectFormComponent {
    selectedItemNgModel?: string

    selectedItemFormControl = new FormControl()
}
```

`select/select-form.component.html`:

```html
<nb-card size="small">
    <nb-card-body class="example-items-col">
        <nb-select placeholder="NgModel"
            [(ngModel)]="selectedItemNgModel">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Form control"
            [formControl]="selectedItemFormControl">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

`nb-option-group` groups options under a title:

### Example: Grouping

`select/select-groups.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbSelectComponent,
    NbOptionGroupComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-groups',
    templateUrl: './select-groups.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbSelectComponent,
        NbOptionGroupComponent,
        NbOptionComponent
    ]
})
export class SelectGroupsComponent {}
```

`select/select-groups.component.html`:

```html
<nb-card size="medium">
    <nb-card-body>
        <nb-select placeholder="Select Groups">

            <nb-option-group title="Group 1">
                <nb-option value="1">Option 1</nb-option>
                <nb-option value="2">Option 2</nb-option>
                <nb-option value="3">Option 3</nb-option>
                <nb-option value="4">Option 4</nb-option>
            </nb-option-group>

            <nb-option-group title="Group 2">
                <nb-option value="21">Option 21</nb-option>
                <nb-option value="22">Option 22</nb-option>
                <nb-option value="23">Option 23</nb-option>
                <nb-option value="24">Option 24</nb-option>
            </nb-option-group>

            <nb-option-group title="Group 3">
                <nb-option value="31">Option 31</nb-option>
                <nb-option value="32">Option 32</nb-option>
                <nb-option value="33">Option 33</nb-option>
                <nb-option value="34">Option 34</nb-option>
            </nb-option-group>

        </nb-select>
    </nb-card-body>
</nb-card>
```

`nb-option-nested` puts options in a row that opens like a tree, as deep as needed; only options are selected, not
the nested options. The list shows up to `nestedLevels` levels at once (3 by default), and drills into deeper ones,
with a row to go back. The arrow keys move through the tree, Enter and Space open and close a row, and a search
shows the matching options with the nested options they're in:

### Example: Nested options

`select/select-nested.component.ts`:

```ts
import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbOptionComponent,
    NbOptionGroupComponent,
    NbOptionNestedComponent,
    NbSelectComponent
} from '@liquid-js/lyr-core'

interface Region {
    name: string
    countries: Array<{ name: string, cities: string[] }>
}

@Component({
    selector: 'nb-select-nested',
    templateUrl: './select-nested.component.html',
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbSelectComponent,
        NbOptionComponent,
        NbOptionGroupComponent,
        NbOptionNestedComponent
    ]
})
export class SelectNestedComponent {
    readonly source = new FormControl<string | null>(null)
    readonly cities = new FormControl(['London'])

    readonly regions: Region[] = [
        {
            name: 'Europe',
            countries: [
                { name: 'United Kingdom', cities: ['London', 'Manchester', 'Edinburgh'] },
                { name: 'Italy', cities: ['Rome', 'Milan', 'Venice'] },
                { name: 'France', cities: ['Paris', 'Lyon', 'Nice'] }
            ]
        },
        {
            name: 'Asia',
            countries: [
                { name: 'Japan', cities: ['Tokyo', 'Osaka', 'Kyoto'] },
                { name: 'India', cities: ['Mumbai', 'Delhi', 'Bengaluru'] }
            ]
        }
    ]
}
```

`select/select-nested.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-select placeholder="Import from"
            [formControl]="source">
            <nb-option value="device">This device</nb-option>
            <nb-option-nested title="Cloud storage">
                <nb-option value="drive">Google Drive</nb-option>
                <nb-option value="dropbox">Dropbox</nb-option>
                <nb-option-nested title="Object storage">
                    <nb-option value="s3">AWS S3</nb-option>
                    <nb-option value="azure">Azure Blob</nb-option>
                    <nb-option-nested title="Archives">
                        <nb-option value="glacier">S3 Glacier</nb-option>
                        <nb-option value="archive">Azure Archive</nb-option>
                    </nb-option-nested>
                </nb-option-nested>
            </nb-option-nested>
            <nb-option-group title="Recent">
                <nb-option value="plan">Project plan.docx</nb-option>
                <nb-option-nested title="Shared with me">
                    <nb-option value="budget">Budget.xlsx</nb-option>
                </nb-option-nested>
            </nb-option-group>
        </nb-select>

        <nb-select multiple
            chips
            searchable
            placeholder="Cities"
            [formControl]="cities">
            @for (region of regions; track region.name) {
            <nb-option-nested [title]="region.name">
                @for (country of region.countries; track country.name) {
                <nb-option-nested [title]="country.name">
                    @for (city of country.cities; track city) {
                    <nb-option [value]="city">{{ city }}</nb-option>
                    }
                </nb-option-nested>
                }
            </nb-option-nested>
            }
        </nb-select>
    </nb-card-body>
</nb-card>
```

A `placeholder` shows while nothing is selected:

### Example: Placeholder

`select/select-placeholder.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-placeholder',
    templateUrl: './select-placeholder.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectPlaceholderComponent {}
```

`select/select-placeholder.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-select placeholder="Placeholder">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

The select, single options and whole groups can be disabled:

### Example: Disabled select

`select/select-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbSelectComponent,
    NbOptionComponent,
    NbOptionGroupComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-disabled',
    templateUrl: './select-disabled.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbSelectComponent,
        NbOptionComponent,
        NbOptionGroupComponent
    ]
})
export class SelectDisabledComponent {}
```

`select/select-disabled.component.html`:

```html
<nb-card size="medium">
    <nb-card-body class="example-items-col">
        <nb-select disabled
            placeholder="Disabled">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Disabled option">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2"
                disabled>Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4"
                disabled>Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Disabled Groups">

            <nb-option-group title="Group 1">
                <nb-option value="1">Option 1</nb-option>
                <nb-option value="2"
                    disabled>Option 2</nb-option>
            </nb-option-group>

            <nb-option-group title="Disabled group"
                disabled>
                <nb-option value="21">Option 21</nb-option>
                <nb-option value="22">Option 22</nb-option>
            </nb-option-group>

        </nb-select>
    </nb-card-body>
</nb-card>
```

An `nb-select-label` in the content replaces the selected options' text while something is selected:

### Example: Custom label

`select/select-label.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbSelectComponent,
    NbSelectLabelComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-label-showcase',
    templateUrl: './select-label.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbSelectComponent,
        NbSelectLabelComponent,
        NbOptionComponent
    ]
})
export class SelectLabelShowcaseComponent {
    selectedItem?: string
}
```

`select/select-label.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-select placeholder="Custom label"
            [(selected)]="selectedItem">
            <nb-select-label>
                Selected: {{ selectedItem }}
            </nb-select-label>

            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

The `status` colours the select; it's `basic` by default:

### Example: Select statuses

`select/select-status.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-status',
    templateUrl: './select-status.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectStatusComponent {}
```

`select/select-status.component.html`:

```html
<nb-card size="giant">
    <nb-card-body class="example-items-col">
        <nb-select placeholder="Basic"
            status="basic">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Primary"
            status="primary">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Info"
            status="info">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Danger"
            status="danger">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Success"
            status="success">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Warning"
            status="warning">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <div class="control-status-example">
            <nb-select placeholder="Control"
                status="control">
                <nb-option value="1">Option 1</nb-option>
                <nb-option value="2">Option 2</nb-option>
                <nb-option value="3">Option 3</nb-option>
                <nb-option value="4">Option 4</nb-option>
            </nb-select>
        </div>
    </nb-card-body>
</nb-card>
```

There are five sizes, `medium` by default:

### Example: Select sizes

`select/select-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbComponentSize,
    NbCardComponent,
    NbCardBodyComponent,
    NbSelectComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-sizes',
    templateUrl: './select-sizes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectSizesComponent {
    sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
}
```

`select/select-sizes.component.html`:

```html
<nb-card size="medium">
    <nb-card-body class="example-items-col">
        @for (size of sizes; track size) {
        <nb-select [placeholder]="size"
            [size]="size">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
        }
    </nb-card-body>
</nb-card>
```

Besides `outline`, the `appearance` can be `filled`:

### Example: Filled select

`select/select-filled.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-filled',
    templateUrl: './select-filled.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectFilledComponent {}
```

`select/select-filled.component.html`:

```html
<nb-card size="medium">
    <nb-card-body class="example-items-col">
        <nb-select placeholder="Primary"
            filled
            status="primary">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Info"
            filled
            status="info">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Danger"
            filled
            status="danger">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Success"
            filled
            status="success">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Warning"
            filled
            status="warning">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

In the light themes, a `filled` `basic` select has the page's own colour, `color-basic-default` as
`layout-background-color`: on a card it shows, but directly on the page only its value does. There, keep it
`outline` or give it another status, or set `--select-filled-basic-background-color` where it sits.

and `hero`:

### Example: Select colors

`select/select-hero.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-hero',
    templateUrl: './select-hero.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectHeroComponent {}
```

`select/select-hero.component.html`:

```html
<nb-card size="medium">
    <nb-card-body class="example-items-col">

        <nb-select placeholder="Default"
            hero>
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Default"
            hero
            disabled>
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Primary"
            hero
            status="primary">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Info"
            hero
            status="info">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Danger"
            hero
            status="danger">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Success"
            hero
            status="success">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Warning"
            hero
            status="warning">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

The `shape` combines with the other properties:

### Example: Select shapes

`select/select-shapes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-shapes',
    templateUrl: './select-shapes.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectShapeComponent {}
```

`select/select-shapes.component.html`:

```html
<nb-card size="medium">
    <nb-card-body class="example-items-col">
        <nb-select placeholder="Round"
            shape="round">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Rectangle"
            shape="rectangle">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>

        <nb-select placeholder="Semi-round"
            shape="semi-round">
            <nb-option value="1">Option 1</nb-option>
            <nb-option value="2">Option 2</nb-option>
            <nb-option value="3">Option 3</nb-option>
            <nb-option value="4">Option 4</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

Options match the value by strict equality (`===`); `compareWith` changes how they match:

### Example: Select custom comparator

`select/select-compare-with.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-compare-with',
    templateUrl: './select-compare-with.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbSelectComponent, NbOptionComponent]
})
export class SelectCompareWithComponent {
    compareById(v1: { id: number }, v2: { id: number }): boolean {
        return v1.id === v2.id
    }
}
```

`select/select-compare-with.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-select [selected]="{ id: 1 }"
            [compareWith]="compareById">
            <nb-option [value]="{ id: 1 }">1</nb-option>
            <nb-option [value]="{ id: 2 }">2</nb-option>
            <nb-option [value]="{ id: 3 }">3</nb-option>
        </nb-select>
    </nb-card-body>
</nb-card>
```

An `nb-form-field` adds an icon to the select:

### Example: Select with icon

`select/select-icon.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbPrefixDirective,
    NbSelectComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-select-icon',
    templateUrl: './select-icon.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbPrefixDirective,
        NbSelectComponent,
        NbOptionComponent
    ]
})
export class SelectIconComponent {}
```

`select/select-icon.component.html`:

```html
<nb-card size="small">
    <nb-card-body>
        <nb-form-field>
            <nb-icon nbPrefix
                icon="alert-circle-outline" />
            <nb-select placeholder="Select Showcase">
                <nb-option>Reset</nb-option>
                <nb-option value="1">Option 1</nb-option>
                <nb-option value="2">Option 2</nb-option>
                <nb-option value="3">Option 3</nb-option>
            </nb-select>
        </nb-form-field>
    </nb-card-body>
</nb-card>
```

### Inputs

- `appearance`: `NbSelectAppearance | undefined` — `outline` (default), `filled`, `hero` or `ghost` (no background or border at rest; like `outline` under the pointer, with focus, and open). The `outline`, `filled`, `hero` and `ghost` attributes override it.
- `aria-label`: `string` — The select's name, where no element on the page labels it, e.g. a sort order's in a toolbar. Screen readers announce it and then the selected value.
- `aria-labelledby`: `string` — Id of the element that labels the select, e.g. a `<label>` next to it. Screen readers announce the label and then the selected value. Bind it as `[aria-labelledby]` (or set it as a plain attribute); `[attr.aria-labelledby]` bypasses the select.
- `chips`: `boolean` — In a multiple select, shows the selected options as tags instead of a comma-separated list.
- `compareWith`: `NbSelectCompareFunction<T>` — Compares an option's value with the select's; strict equality (`===`) by default. `null` and `undefined` never reach it: they only match themselves.
- `disabled`: `boolean` — Disables the select, until a form sets its disabled state; see `isDisabled`.
- `filled`: `boolean` — `appearance="filled"` as an attribute.
- `fullWidth`: `boolean` — Stretches the select to its container's width. Otherwise it's at least the theme's `select-<size>-width` wide and at most its `select-<size>-max-width`: set those, e.g. `--select-medium-width: 10rem`, for a narrower or wider select, rather than its `width`.
- `ghost`: `boolean` — `appearance="ghost"` as an attribute.
- `hero`: `boolean` — `appearance="hero"` as an attribute.
- `maxSelections`: `number` — In a multiple select, the most options the user can select; once reached, the others are disabled until one is deselected. A value written with more is kept as it is.
- `multiple`: `boolean` — Lets several options be selected; the value is then an array, and the list stays open as options are picked. Its type `M` sets the type of `selectedChange`; see `NbSelectValue`.
- `nestedLevels`: `number` — How many levels of nested options the list shows at once; opening a deeper one drills into it.
- `nullable`: `boolean` — Treats `null` as a value: an option with a `null` value is selected and shown like any other, e.g. "Auto" or "None". Without it, `null` clears the selection and shows the placeholder. Options without a value (`undefined`) clear the selection either way.
- `optionsListClass`: `NbClassInput` — Class of the options list (`nb-option-list`).
- `optionsPanelClass`: `string | string[]` — Class of the overlay pane the options open in.
- `optionsWidth`: `number` — Width of the options list in pixels; the select's width by default.
- `outline`: `boolean` — `appearance="outline"` as an attribute.
- `overlayOffset`: `number` — The options' distance from the select, in pixels.
- `placeholder`: `string` — Text shown while nothing is selected.
- `scrollStrategy`: `NbScrollStrategies` — What scrolling the page does while the options are open: `block` (default) prevents it, `close` closes them, `reposition` moves them along, and `noop` nothing.
- `searchable`: `boolean` — Adds a search input at the top of the open list that filters the options by their text. Focus stays in the input; the arrow keys, Home and End move through the matching options and Enter selects one.
- `searchFn`: `(option: NbOptionComponent<T>, query: string) => boolean` — Decides whether an option matches the search query; by default its text contains it, ignoring case and accents.
- `selected`: `T | T[] | null` — The selected value, or the selected values of a multiple select. It's written like a form value: a value whose options aren't rendered yet is kept until they are.
- `shape`: `NbComponentShape | undefined` — `rectangle` (default), `round` or `semi-round`.
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom status. With `nbValidation`, the status it gives takes over while the control shows errors or success.
- `tabIndex`: `number` — Tab index of the select button.

### Outputs

- `selectedChange`: `NbSelectValue<T, M>` — Emits when the user changes the selection, not when a value is written: the selected option's value (or `null`), or with `multiple`, the values of all selected options. See `NbSelectValue`.

### Properties

- `appearance`: `WritableSignal<NbSelectAppearance>` — The appearance in use: the input's, the app's default, or 'outline'.
- `customLabel`: `Signal<NbSelectLabelComponent | undefined>` — An `nb-select-label` passed as content, shown instead of the selected options' text.
- `isDisabled`: `WritableSignal<boolean>` — Whether the select is disabled: the `disabled` input, until a form changes it.
- `isHidden`: `Signal<boolean>` — Whether the options are closed.
- `isLimitReached`: `Signal<boolean>` — Whether a multiple select has as many options selected as `maxSelections` allows.
- `isOpen`: `Signal<boolean>` — Whether the options are open.
- `isTree`: `Signal<boolean>` — Whether the select has nested options, which make its list a tree.
- `nestedOptions`: `Signal<readonly NbOptionNestedComponent[]>` — The nested options passed as content.
- `nestedRoot`: `WritableSignal<NbOptionNestedComponent | undefined>` — The nested option the list is drilled into: only the options in it show, and a row at the top goes back.
- `options`: `Signal<readonly NbOptionComponent<T>[]>` — The options passed as content, at any depth.
- `overlayPosition`: `WritableSignal<NbPosition>` — Current overlay position, which the options list and the button render with.
- `selectAllState`: `Signal<"some" | "all" | "none">` — How many of the options a select-all option acts on are selected: `all`, `some` or `none`.
- `selectedValue`: `Signal<T | T[] | undefined>` — The selected value, or the values of the selected options in a multiple select.
- `selectionModel`: `WritableSignal<NbOptionComponent<T>[]>` — The selected options. Selecting the same options again isn't a change, so writing the value a select already shows doesn't wake what depends on it.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.
- `hostWidth`: `number` — The select button's width, in pixels.
- `selectionView`: `` — The text of the selected options, which the button shows; it's read from the DOM.

### Methods

- `hide(): void`
- `isEmptyValue(value: unknown): boolean` — Whether a value means "nothing selected": `undefined`, and `null` unless the select is `nullable`.
- `isLimited(option: Pick<NbOptionComponent, 'selected' | 'selectAll'>): boolean` — Whether an option can't be selected because `maxSelections` is reached.
- `nestedBack(): void` — Goes back from the nested option the list is drilled into, to the one it's in.
- `ngAfterContentChecked(): void`
- `ngAfterViewInit(): void`
- `ngOnDestroy(): void`
- `registerOnChange(fn: (value: T | T[] | null) => void): void`
- `registerOnTouched(fn: () => void): void`
- `revealNested(item: NbNestedItem): void` — Opens the nested options an option or nested option is in, and drills in or back as needed, so it shows.
- `setDisabledState(isDisabled: boolean): void`
- `show(): void`
- `toggleNested(nested: NbOptionNestedComponent): void` — Opens or closes a nested option. Opening one deeper than `nestedLevels` drills into it.
- `trySetTouched(): void` — Marks the control touched when the button loses focus while the options are closed; focus moving into the open options doesn't count.
- `writeValue(value: T | T[] | null): void`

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
- `select-cursor`: `pointer`
- `select-disabled-cursor`: `default`
- `select-ghost-background-color`: `rgba(0, 0, 0, 0)`, following `input-ghost-background-color`
- `select-ghost-border-color`: `rgba(0, 0, 0, 0)`, following `input-ghost-border-color`
- `select-tiny-width`: `11.25rem`, following `input-tiny-width`
- `select-small-width`: `11.5rem`, following `input-small-width`
- `select-medium-width`: `13rem`, following `input-medium-width`
- `select-large-width`: `13rem`, following `input-large-width`
- `select-giant-width`: `15.75rem`, following `input-giant-width`
- `select-icon-offset`: `2rem`
- `select-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `select-placeholder-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `select-tiny-text-font-size`: `0.75rem`, following `text-caption-2-font-size`
- `select-tiny-text-font-weight`: `600`, following `text-caption-2-font-weight`
- `select-tiny-text-line-height`: `1rem`, following `text-caption-2-line-height`
- `select-tiny-placeholder-text-font-size`: `0.75rem`, following `select-tiny-text-font-size`
- `select-tiny-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `select-tiny-max-width`: `20rem`
- `select-small-text-font-size`: `0.8125rem`, following `text-subtitle-2-font-size`
- `select-small-text-font-weight`: `600`, following `text-subtitle-2-font-weight`
- `select-small-text-line-height`: `1.5rem`, following `text-subtitle-2-line-height`
- `select-small-placeholder-text-font-size`: `0.8125rem`, following `select-small-text-font-size`
- `select-small-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `select-small-max-width`: `20rem`
- `select-medium-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `select-medium-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `select-medium-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `select-medium-placeholder-text-font-size`: `0.9375rem`, following `select-medium-text-font-size`
- `select-medium-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `select-medium-max-width`: `20rem`
- `select-large-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `select-large-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `select-large-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `select-large-placeholder-text-font-size`: `0.9375rem`, following `select-large-text-font-size`
- `select-large-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `select-large-max-width`: `30rem`
- `select-giant-text-font-size`: `1.125rem`, following `text-heading-6-font-size`
- `select-giant-text-font-weight`: `700`, following `text-heading-6-font-weight`
- `select-giant-text-line-height`: `1.5rem`, following `text-heading-6-line-height`
- `select-giant-placeholder-text-font-size`: `1.125rem`, following `select-giant-text-font-size`
- `select-giant-placeholder-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `select-giant-max-width`: `30rem`
- `select-rectangle-border-radius`: `0.25rem`, following `border-radius`
- `select-semi-round-border-radius`: `0.75rem`, following `border-radius`
- `select-round-border-radius`: `100rem`
- `select-outline-border-style`: `solid`
- `select-outline-border-width`: `1px`
- `select-outline-tiny-padding`: `calc(0.6875rem - 1px)`, following `control-tiny-inset`
- `select-outline-small-padding`: `calc(0.9375rem - 1px)`, following `control-small-inset`
- `select-outline-medium-padding`: `calc(1.1875rem - 1px)`, following `control-medium-inset`
- `select-outline-large-padding`: `calc(1.1875rem - 1px)`, following `control-large-inset`
- `select-outline-giant-padding`: `calc(1.4375rem - 1px)`, following `control-giant-inset`
- `select-outline-basic-icon-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-basic-text-color`: `#222b45`, following `text-basic-color`
- `select-outline-basic-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-basic-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-basic-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-basic-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `select-outline-basic-focus-and-hover-background-color`: `#edf1f7`, following `select-outline-basic-hover-background-color`
- `select-outline-basic-focus-and-hover-border-color`: `#e4e9f2`, following `select-outline-basic-hover-border-color`
- `select-outline-basic-focus-border-color`: `#3469d1`, following `color-primary-default`
- `select-outline-basic-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `select-outline-basic-hover-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-basic-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-basic-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-basic-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-primary-icon-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-primary-text-color`: `#222b45`, following `text-basic-color`
- `select-outline-primary-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-primary-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-primary-border-color`: `#3469d1`, following `color-primary-default`
- `select-outline-primary-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `select-outline-primary-focus-and-hover-background-color`: `#edf1f7`, following `select-outline-primary-hover-background-color`
- `select-outline-primary-focus-and-hover-border-color`: `#5c89e4`, following `select-outline-primary-hover-border-color`
- `select-outline-primary-focus-border-color`: `#2955b1`, following `color-primary-focus`
- `select-outline-primary-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `select-outline-primary-hover-border-color`: `#5c89e4`, following `color-primary-hover`
- `select-outline-primary-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-primary-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-primary-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-success-icon-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-success-text-color`: `#222b45`, following `text-basic-color`
- `select-outline-success-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-success-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-success-border-color`: `#03ce86`, following `color-success-default`
- `select-outline-success-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `select-outline-success-focus-and-hover-background-color`: `#edf1f7`, following `select-outline-success-hover-background-color`
- `select-outline-success-focus-and-hover-border-color`: `#3ae195`, following `select-outline-success-hover-border-color`
- `select-outline-success-focus-border-color`: `#02b184`, following `color-success-focus`
- `select-outline-success-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `select-outline-success-hover-border-color`: `#3ae195`, following `color-success-hover`
- `select-outline-success-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-success-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-success-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-info-icon-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-info-text-color`: `#222b45`, following `text-basic-color`
- `select-outline-info-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-info-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-info-border-color`: `#0095ff`, following `color-info-default`
- `select-outline-info-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `select-outline-info-focus-and-hover-background-color`: `#edf1f7`, following `select-outline-info-hover-background-color`
- `select-outline-info-focus-and-hover-border-color`: `#42aaff`, following `select-outline-info-hover-border-color`
- `select-outline-info-focus-border-color`: `#006fd6`, following `color-info-focus`
- `select-outline-info-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `select-outline-info-hover-border-color`: `#42aaff`, following `color-info-hover`
- `select-outline-info-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-info-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-info-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-warning-icon-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-warning-text-color`: `#222b45`, following `text-basic-color`
- `select-outline-warning-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-warning-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-warning-border-color`: `#ffaa00`, following `color-warning-default`
- `select-outline-warning-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `select-outline-warning-focus-and-hover-background-color`: `#edf1f7`, following `select-outline-warning-hover-background-color`
- `select-outline-warning-focus-and-hover-border-color`: `#ffc94d`, following `select-outline-warning-hover-border-color`
- `select-outline-warning-focus-border-color`: `#db8b00`, following `color-warning-focus`
- `select-outline-warning-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `select-outline-warning-hover-border-color`: `#ffc94d`, following `color-warning-hover`
- `select-outline-warning-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-warning-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-warning-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-danger-icon-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-danger-text-color`: `#222b45`, following `text-basic-color`
- `select-outline-danger-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-outline-danger-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-danger-border-color`: `#ff3d71`, following `color-danger-default`
- `select-outline-danger-focus-background-color`: `#ffffff`, following `background-basic-color-1`
- `select-outline-danger-focus-and-hover-background-color`: `#edf1f7`, following `select-outline-danger-hover-background-color`
- `select-outline-danger-focus-and-hover-border-color`: `#ff708d`, following `select-outline-danger-hover-border-color`
- `select-outline-danger-focus-border-color`: `#db2c66`, following `color-danger-focus`
- `select-outline-danger-hover-background-color`: `#edf1f7`, following `background-basic-color-3`
- `select-outline-danger-hover-border-color`: `#ff708d`, following `color-danger-hover`
- `select-outline-danger-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-outline-danger-disabled-border-color`: `#e4e9f2`, following `border-basic-color-4`
- `select-outline-danger-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-outline-control-icon-color`: `#ffffff`, following `color-basic-100`
- `select-outline-control-text-color`: `#ffffff`, following `color-basic-100`
- `select-outline-control-placeholder-text-color`: `#ffffff`, following `color-basic-100`
- `select-outline-control-background-color`: `rgba(255, 255, 255, 0.24)`, following `color-basic-control-transparent-300`
- `select-outline-control-border-color`: `rgba(255, 255, 255, 0.4)`, following `color-basic-control-transparent-500`
- `select-outline-control-focus-background-color`: `rgba(255, 255, 255, 0.4)`, following `color-basic-control-transparent-500`
- `select-outline-control-focus-and-hover-background-color`: `rgba(255, 255, 255, 0.32)`, following `select-outline-control-hover-background-color`
- `select-outline-control-focus-and-hover-border-color`: `#ffffff`, following `select-outline-control-hover-border-color`
- `select-outline-control-focus-border-color`: `#ffffff`, following `color-control-transparent-focus-border`
- `select-outline-control-hover-background-color`: `rgba(255, 255, 255, 0.32)`, following `color-basic-control-transparent-400`
- `select-outline-control-hover-border-color`: `#ffffff`, following `color-control-transparent-hover-border`
- `select-outline-control-disabled-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-control-transparent-disabled`
- `select-outline-control-disabled-border-color`: `rgba(255, 255, 255, 0.4)`, following `color-basic-control-transparent-500`
- `select-outline-control-disabled-icon-color`: `#ffffff`, following `color-basic-100`
- `select-outline-control-disabled-text-color`: `#ffffff`, following `color-basic-100`
- `select-outline-adjacent-border-style`: `solid`, following `select-outline-border-style`
- `select-outline-adjacent-border-width`: `1px`, following `select-outline-border-width`
- `select-outline-basic-open-border-color`: `#e4e9f2`, following `select-outline-basic-border-color`
- `select-outline-basic-adjacent-border-color`: `#e4e9f2`, following `select-outline-basic-border-color`
- `select-outline-primary-open-border-color`: `#3469d1`, following `select-outline-primary-border-color`
- `select-outline-primary-adjacent-border-color`: `#3469d1`, following `select-outline-primary-border-color`
- `select-outline-success-open-border-color`: `#03ce86`, following `select-outline-success-border-color`
- `select-outline-success-adjacent-border-color`: `#03ce86`, following `select-outline-success-border-color`
- `select-outline-info-open-border-color`: `#0095ff`, following `select-outline-info-border-color`
- `select-outline-info-adjacent-border-color`: `#0095ff`, following `select-outline-info-border-color`
- `select-outline-warning-open-border-color`: `#ffaa00`, following `select-outline-warning-border-color`
- `select-outline-warning-adjacent-border-color`: `#ffaa00`, following `select-outline-warning-border-color`
- `select-outline-danger-open-border-color`: `#ff3d71`, following `select-outline-danger-border-color`
- `select-outline-danger-adjacent-border-color`: `#ff3d71`, following `select-outline-danger-border-color`
- `select-outline-control-open-border-color`: `rgba(255, 255, 255, 0.4)`, following `select-outline-control-border-color`
- `select-outline-control-adjacent-border-color`: `rgba(255, 255, 255, 0.4)`, following `select-outline-control-border-color`
- `select-filled-border-style`: `solid`
- `select-filled-border-width`: `1px`
- `select-filled-tiny-padding`: `calc(0.6875rem - 1px)`, following `control-tiny-inset`
- `select-filled-small-padding`: `calc(0.9375rem - 1px)`, following `control-small-inset`
- `select-filled-medium-padding`: `calc(1.1875rem - 1px)`, following `control-medium-inset`
- `select-filled-large-padding`: `calc(1.1875rem - 1px)`, following `control-large-inset`
- `select-filled-giant-padding`: `calc(1.4375rem - 1px)`, following `control-giant-inset`
- `select-filled-basic-background-color`: `#edf1f7`, following `color-basic-default`
- `select-filled-basic-border-color`: `#edf1f7`, following `color-basic-default-border`
- `select-filled-basic-icon-color`: `#222b45`, following `color-basic-800`
- `select-filled-basic-text-color`: `#222b45`, following `color-basic-800`
- `select-filled-basic-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-filled-basic-focus-background-color`: `#e4e9f2`, following `color-basic-focus`
- `select-filled-basic-focus-and-hover-background-color`: `#f7f9fc`, following `select-filled-basic-hover-background-color`
- `select-filled-basic-focus-and-hover-border-color`: `#f7f9fc`, following `select-filled-basic-hover-border-color`
- `select-filled-basic-focus-border-color`: `#c5cee0`, following `color-basic-focus-border`
- `select-filled-basic-hover-background-color`: `#f7f9fc`, following `color-basic-hover`
- `select-filled-basic-hover-border-color`: `#f7f9fc`, following `color-basic-hover-border`
- `select-filled-basic-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-basic-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-basic-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-primary-background-color`: `#3469d1`, following `color-primary-default`
- `select-filled-primary-border-color`: `#3469d1`, following `color-primary-default-border`
- `select-filled-primary-icon-color`: `#ffffff`, following `text-control-primary-color`
- `select-filled-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `select-filled-primary-placeholder-text-color`: `#ffffff`, following `text-control-primary-color`
- `select-filled-primary-focus-background-color`: `#2955b1`, following `color-primary-focus`
- `select-filled-primary-focus-and-hover-background-color`: `#5c89e4`, following `select-filled-primary-hover-background-color`
- `select-filled-primary-focus-and-hover-border-color`: `#5c89e4`, following `select-filled-primary-hover-border-color`
- `select-filled-primary-focus-border-color`: `#1e4396`, following `color-primary-focus-border`
- `select-filled-primary-hover-background-color`: `#5c89e4`, following `color-primary-hover`
- `select-filled-primary-hover-border-color`: `#5c89e4`, following `color-primary-hover-border`
- `select-filled-primary-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-primary-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-primary-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-success-background-color`: `#03ce86`, following `color-success-default`
- `select-filled-success-border-color`: `#03ce86`, following `color-success-default-border`
- `select-filled-success-icon-color`: `#ffffff`, following `text-control-success-color`
- `select-filled-success-text-color`: `#ffffff`, following `text-control-success-color`
- `select-filled-success-placeholder-text-color`: `#ffffff`, following `text-control-success-color`
- `select-filled-success-focus-background-color`: `#02b184`, following `color-success-focus`
- `select-filled-success-focus-and-hover-background-color`: `#3ae195`, following `select-filled-success-hover-background-color`
- `select-filled-success-focus-and-hover-border-color`: `#3ae195`, following `select-filled-success-hover-border-color`
- `select-filled-success-focus-border-color`: `#00997a`, following `color-success-focus-border`
- `select-filled-success-hover-background-color`: `#3ae195`, following `color-success-hover`
- `select-filled-success-hover-border-color`: `#3ae195`, following `color-success-hover-border`
- `select-filled-success-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-success-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-success-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-info-background-color`: `#0095ff`, following `color-info-default`
- `select-filled-info-border-color`: `#0095ff`, following `color-info-default-border`
- `select-filled-info-icon-color`: `#ffffff`, following `text-control-info-color`
- `select-filled-info-text-color`: `#ffffff`, following `text-control-info-color`
- `select-filled-info-placeholder-text-color`: `#ffffff`, following `text-control-info-color`
- `select-filled-info-focus-background-color`: `#006fd6`, following `color-info-focus`
- `select-filled-info-focus-and-hover-background-color`: `#42aaff`, following `select-filled-info-hover-background-color`
- `select-filled-info-focus-and-hover-border-color`: `#42aaff`, following `select-filled-info-hover-border-color`
- `select-filled-info-focus-border-color`: `#0057c2`, following `color-info-focus-border`
- `select-filled-info-hover-background-color`: `#42aaff`, following `color-info-hover`
- `select-filled-info-hover-border-color`: `#42aaff`, following `color-info-hover-border`
- `select-filled-info-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-info-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-info-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `select-filled-warning-border-color`: `#ffaa00`, following `color-warning-default-border`
- `select-filled-warning-icon-color`: `#ffffff`, following `text-control-warning-color`
- `select-filled-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `select-filled-warning-placeholder-text-color`: `#ffffff`, following `text-control-warning-color`
- `select-filled-warning-focus-background-color`: `#db8b00`, following `color-warning-focus`
- `select-filled-warning-focus-and-hover-background-color`: `#ffc94d`, following `select-filled-warning-hover-background-color`
- `select-filled-warning-focus-and-hover-border-color`: `#ffc94d`, following `select-filled-warning-hover-border-color`
- `select-filled-warning-focus-border-color`: `#b86e00`, following `color-warning-focus-border`
- `select-filled-warning-hover-background-color`: `#ffc94d`, following `color-warning-hover`
- `select-filled-warning-hover-border-color`: `#ffc94d`, following `color-warning-hover-border`
- `select-filled-warning-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-warning-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-warning-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `select-filled-danger-border-color`: `#ff3d71`, following `color-danger-default-border`
- `select-filled-danger-icon-color`: `#ffffff`, following `text-control-danger-color`
- `select-filled-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `select-filled-danger-placeholder-text-color`: `#ffffff`, following `text-control-danger-color`
- `select-filled-danger-focus-background-color`: `#db2c66`, following `color-danger-focus`
- `select-filled-danger-focus-and-hover-background-color`: `#ff708d`, following `select-filled-danger-hover-background-color`
- `select-filled-danger-focus-and-hover-border-color`: `#ff708d`, following `select-filled-danger-hover-border-color`
- `select-filled-danger-focus-border-color`: `#b81d5b`, following `color-danger-focus-border`
- `select-filled-danger-hover-background-color`: `#ff708d`, following `color-danger-hover`
- `select-filled-danger-hover-border-color`: `#ff708d`, following `color-danger-hover-border`
- `select-filled-danger-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-danger-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-danger-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-control-background-color`: `#ffffff`, following `color-control-default`
- `select-filled-control-border-color`: `#ffffff`, following `color-control-default-border`
- `select-filled-control-icon-color`: `#222b45`, following `color-basic-800`
- `select-filled-control-text-color`: `#222b45`, following `color-basic-800`
- `select-filled-control-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-filled-control-focus-background-color`: `#edf1f7`, following `color-control-focus`
- `select-filled-control-focus-and-hover-background-color`: `#f7f9fc`, following `select-filled-control-hover-background-color`
- `select-filled-control-focus-and-hover-border-color`: `#f7f9fc`, following `select-filled-control-hover-border-color`
- `select-filled-control-focus-border-color`: `#c5cee0`, following `color-control-focus-border`
- `select-filled-control-hover-background-color`: `#f7f9fc`, following `color-control-hover`
- `select-filled-control-hover-border-color`: `#f7f9fc`, following `color-control-hover-border`
- `select-filled-control-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-filled-control-disabled-border-color`: `#f7f9fc`, following `border-basic-color-2`
- `select-filled-control-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-filled-control-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-gradient-direction`: `to right`, following `button-hero-gradient-direction`
- `select-hero-gradient-midpoint`: `50%`, following `button-hero-gradient-midpoint`
- `select-hero-text-shadow`: `0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)`, following `button-hero-text-shadow`
- `select-hero-bevel-size`: `0 0 0 0`, following `button-hero-bevel-size`
- `select-hero-glow-size`: `0 0 0 0`, following `button-hero-glow-size`
- `select-hero-shadow`: `0 0 rgba(0, 0, 0, 0)`, following `button-hero-shadow`
- `select-hero-tiny-padding`: `calc(0.6875rem - 1px)`, following `control-tiny-inset`
- `select-hero-small-padding`: `calc(0.9375rem - 1px)`, following `control-small-inset`
- `select-hero-medium-padding`: `calc(1.1875rem - 1px)`, following `control-medium-inset`
- `select-hero-large-padding`: `calc(1.1875rem - 1px)`, following `control-large-inset`
- `select-hero-giant-padding`: `calc(1.4375rem - 1px)`, following `control-giant-inset`
- `select-hero-basic-left-background-color`: `#f7f9fc`, following `button-hero-basic-left-background-color`
- `select-hero-basic-right-background-color`: `#edf1f7`, following `button-hero-basic-right-background-color`
- `select-hero-basic-icon-color`: `#222b45`, following `select-hero-basic-text-color`
- `select-hero-basic-text-color`: `#222b45`, following `color-basic-800`
- `select-hero-basic-bevel-color`: `#8f9bb3`, following `button-hero-basic-bevel-color`
- `select-hero-basic-glow-color`: `#2e3a59`, following `button-hero-basic-glow-color`
- `select-hero-basic-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-hero-basic-focus-left-background-color`: `#edf1f7`, following `button-hero-basic-focus-left-background-color`
- `select-hero-basic-focus-right-background-color`: `#e4e9f2`, following `button-hero-basic-focus-right-background-color`
- `select-hero-basic-focus-and-hover-left-background-color`: `#ffffff`, following `select-hero-basic-hover-left-background-color`
- `select-hero-basic-focus-and-hover-right-background-color`: `#f7f9fc`, following `select-hero-basic-hover-right-background-color`
- `select-hero-basic-hover-left-background-color`: `#ffffff`, following `button-hero-basic-hover-left-background-color`
- `select-hero-basic-hover-right-background-color`: `#f7f9fc`, following `button-hero-basic-hover-right-background-color`
- `select-hero-basic-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-basic-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-basic-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-primary-left-background-color`: `#5c89e4`, following `button-hero-primary-left-background-color`
- `select-hero-primary-right-background-color`: `#3469d1`, following `button-hero-primary-right-background-color`
- `select-hero-primary-icon-color`: `#ffffff`, following `select-hero-primary-text-color`
- `select-hero-primary-text-color`: `#ffffff`, following `button-hero-primary-text-color`
- `select-hero-primary-bevel-color`: `#2955b1`, following `button-hero-primary-bevel-color`
- `select-hero-primary-glow-color`: `#1e4396`, following `button-hero-primary-glow-color`
- `select-hero-primary-placeholder-text-color`: `#ffffff`, following `select-hero-primary-text-color`
- `select-hero-primary-focus-left-background-color`: `#3469d1`, following `button-hero-primary-focus-left-background-color`
- `select-hero-primary-focus-right-background-color`: `#2955b1`, following `button-hero-primary-focus-right-background-color`
- `select-hero-primary-focus-and-hover-left-background-color`: `#a0baf5`, following `select-hero-primary-hover-left-background-color`
- `select-hero-primary-focus-and-hover-right-background-color`: `#5c89e4`, following `select-hero-primary-hover-right-background-color`
- `select-hero-primary-hover-left-background-color`: `#a0baf5`, following `button-hero-primary-hover-left-background-color`
- `select-hero-primary-hover-right-background-color`: `#5c89e4`, following `button-hero-primary-hover-right-background-color`
- `select-hero-primary-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-primary-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-primary-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-success-left-background-color`: `#3ae195`, following `button-hero-success-left-background-color`
- `select-hero-success-right-background-color`: `#03ce86`, following `button-hero-success-right-background-color`
- `select-hero-success-icon-color`: `#ffffff`, following `select-hero-success-text-color`
- `select-hero-success-text-color`: `#ffffff`, following `button-hero-success-text-color`
- `select-hero-success-bevel-color`: `#02b184`, following `button-hero-success-bevel-color`
- `select-hero-success-glow-color`: `#00997a`, following `button-hero-success-glow-color`
- `select-hero-success-placeholder-text-color`: `#ffffff`, following `select-hero-success-text-color`
- `select-hero-success-focus-left-background-color`: `#03ce86`, following `button-hero-success-focus-left-background-color`
- `select-hero-success-focus-right-background-color`: `#02b184`, following `button-hero-success-focus-right-background-color`
- `select-hero-success-focus-and-hover-left-background-color`: `#8cfac7`, following `select-hero-success-hover-left-background-color`
- `select-hero-success-focus-and-hover-right-background-color`: `#3ae195`, following `select-hero-success-hover-right-background-color`
- `select-hero-success-hover-left-background-color`: `#8cfac7`, following `button-hero-success-hover-left-background-color`
- `select-hero-success-hover-right-background-color`: `#3ae195`, following `button-hero-success-hover-right-background-color`
- `select-hero-success-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-success-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-success-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-info-left-background-color`: `#42aaff`, following `button-hero-info-left-background-color`
- `select-hero-info-right-background-color`: `#0095ff`, following `button-hero-info-right-background-color`
- `select-hero-info-icon-color`: `#ffffff`, following `select-hero-info-text-color`
- `select-hero-info-text-color`: `#ffffff`, following `button-hero-info-text-color`
- `select-hero-info-bevel-color`: `#006fd6`, following `button-hero-info-bevel-color`
- `select-hero-info-glow-color`: `#0057c2`, following `button-hero-info-glow-color`
- `select-hero-info-placeholder-text-color`: `#ffffff`, following `select-hero-info-text-color`
- `select-hero-info-focus-left-background-color`: `#0095ff`, following `button-hero-info-focus-left-background-color`
- `select-hero-info-focus-right-background-color`: `#006fd6`, following `button-hero-info-focus-right-background-color`
- `select-hero-info-focus-and-hover-left-background-color`: `#94cbff`, following `select-hero-info-hover-left-background-color`
- `select-hero-info-focus-and-hover-right-background-color`: `#42aaff`, following `select-hero-info-hover-right-background-color`
- `select-hero-info-hover-left-background-color`: `#94cbff`, following `button-hero-info-hover-left-background-color`
- `select-hero-info-hover-right-background-color`: `#42aaff`, following `button-hero-info-hover-right-background-color`
- `select-hero-info-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-info-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-info-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-warning-left-background-color`: `#ffc94d`, following `button-hero-warning-left-background-color`
- `select-hero-warning-right-background-color`: `#ffaa00`, following `button-hero-warning-right-background-color`
- `select-hero-warning-icon-color`: `#ffffff`, following `select-hero-warning-text-color`
- `select-hero-warning-text-color`: `#ffffff`, following `button-hero-warning-text-color`
- `select-hero-warning-bevel-color`: `#db8b00`, following `button-hero-warning-bevel-color`
- `select-hero-warning-glow-color`: `#b86e00`, following `button-hero-warning-glow-color`
- `select-hero-warning-placeholder-text-color`: `#ffffff`, following `select-hero-warning-text-color`
- `select-hero-warning-focus-left-background-color`: `#ffaa00`, following `button-hero-warning-focus-left-background-color`
- `select-hero-warning-focus-right-background-color`: `#db8b00`, following `button-hero-warning-focus-right-background-color`
- `select-hero-warning-focus-and-hover-left-background-color`: `#ffe59e`, following `select-hero-warning-hover-left-background-color`
- `select-hero-warning-focus-and-hover-right-background-color`: `#ffc94d`, following `select-hero-warning-hover-right-background-color`
- `select-hero-warning-hover-left-background-color`: `#ffe59e`, following `button-hero-warning-hover-left-background-color`
- `select-hero-warning-hover-right-background-color`: `#ffc94d`, following `button-hero-warning-hover-right-background-color`
- `select-hero-warning-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-warning-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-warning-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-danger-left-background-color`: `#ff708d`, following `button-hero-danger-left-background-color`
- `select-hero-danger-right-background-color`: `#ff3d71`, following `button-hero-danger-right-background-color`
- `select-hero-danger-icon-color`: `#ffffff`, following `select-hero-danger-text-color`
- `select-hero-danger-text-color`: `#ffffff`, following `button-hero-danger-text-color`
- `select-hero-danger-bevel-color`: `#db2c66`, following `button-hero-danger-bevel-color`
- `select-hero-danger-glow-color`: `#b81d5b`, following `button-hero-danger-glow-color`
- `select-hero-danger-placeholder-text-color`: `#ffffff`, following `select-hero-danger-text-color`
- `select-hero-danger-focus-left-background-color`: `#ff3d71`, following `button-hero-danger-focus-left-background-color`
- `select-hero-danger-focus-right-background-color`: `#db2c66`, following `button-hero-danger-focus-right-background-color`
- `select-hero-danger-focus-and-hover-left-background-color`: `#ffa8b4`, following `select-hero-danger-hover-left-background-color`
- `select-hero-danger-focus-and-hover-right-background-color`: `#ff708d`, following `select-hero-danger-hover-right-background-color`
- `select-hero-danger-hover-left-background-color`: `#ffa8b4`, following `button-hero-danger-hover-left-background-color`
- `select-hero-danger-hover-right-background-color`: `#ff708d`, following `button-hero-danger-hover-right-background-color`
- `select-hero-danger-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-danger-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-danger-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-control-left-background-color`: `#ffffff`, following `button-hero-control-left-background-color`
- `select-hero-control-right-background-color`: `#ffffff`, following `button-hero-control-right-background-color`
- `select-hero-control-icon-color`: `#222b45`, following `select-hero-control-text-color`
- `select-hero-control-text-color`: `#222b45`, following `button-hero-control-text-color`
- `select-hero-control-bevel-color`: `#8f9bb3`, following `button-hero-control-bevel-color`
- `select-hero-control-glow-color`: `#2e3a59`, following `button-hero-control-glow-color`
- `select-hero-control-placeholder-text-color`: `#8f9bb3`, following `text-hint-color`
- `select-hero-control-focus-left-background-color`: `#f7f9fc`, following `button-hero-control-focus-left-background-color`
- `select-hero-control-focus-right-background-color`: `#edf1f7`, following `button-hero-control-focus-right-background-color`
- `select-hero-control-focus-and-hover-left-background-color`: `#ffffff`, following `select-hero-control-hover-left-background-color`
- `select-hero-control-focus-and-hover-right-background-color`: `#f7f9fc`, following `select-hero-control-hover-right-background-color`
- `select-hero-control-hover-left-background-color`: `#ffffff`, following `button-hero-control-hover-left-background-color`
- `select-hero-control-hover-right-background-color`: `#f7f9fc`, following `button-hero-control-hover-right-background-color`
- `select-hero-control-disabled-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `select-hero-control-disabled-icon-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`
- `select-hero-control-disabled-text-color`: `rgba(143, 155, 179, 0.48)`, following `text-disabled-color`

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

## NbOptionNestedComponent

Options in a `nb-select` that open from a row, as a tree. Only the options in them are selected, not the nested
options themselves. Nested options can hold more nested options, and sit in groups.

```html
<nb-select placeholder="Import from">
  <nb-option value="local">This device</nb-option>
  <nb-option-nested title="Cloud">
    <nb-option value="drive">Google Drive</nb-option>
    <nb-option-nested title="Object storage">
      <nb-option value="s3">AWS S3</nb-option>
    </nb-option-nested>
  </nb-option-nested>
</nb-select>
```

A row opens and closes on click, Enter or Space; ArrowRight opens it, or moves into it when it's open, and ArrowLeft
closes it or moves to its parent. The list shows up to `nestedLevels` levels of the select at once (3 by default):
opening a deeper one drills in, so the list starts at a nested option, with a row to go back. A collapsed row shows
when an option in it is selected, and opens to show an option that becomes active, e.g. the selected one as the
list opens. A search shows the matching options with the nested options they're in.

### Inputs

- `disabled`: `boolean` — Disables the nested option and the options in it.
- `expanded`: `boolean` — Whether its options show.
- `title`: `string` — The option's text, which opens its nested options.

### Outputs

- `expandedChange`: `boolean` — Emits when `expanded` changes.

### Properties

- `depth`: `number` — How deep it is in the select: 1 for a nested option at the top.
- `isDisabled`: `Signal<boolean>` — Whether it's disabled by itself, a group or a nested option it's in.
- `parentNested`: `NbOptionNestedComponent | null` — The nested option this one is in.

### Methods

- `addOption(option: NbNestedChildOption): void`
- `focus(): void`
- `getHostElement(): HTMLElement`
- `getLabel(): string`
- `getRowElement(): HTMLElement` — The row with its title, which shows in the list; the element holds the options in it too.
- `removeOption(option: NbNestedChildOption): void`
- `setActiveStyles(): void`
- `setInactiveStyles(): void`
- `setNestedView(collapsed: boolean, level: number, open: boolean, drilledInto: boolean): void` — Set by its select: whether its row is out of view (in a collapsed or drilled-past nested option), how deep it is in the view, whether its options show (it's expanded, or a search shows them), and whether the list is drilled into it or a nested option in it, so only its options show.

### Theme variables

- `option-nested-icon-color`: `#8f9bb3`, following `text-hint-color`
- `option-nested-selected-text-color`: `#3469d1`, following `text-primary-color`
- `option-nested-tiny-indent`: `0.75rem`
- `option-nested-small-indent`: `1rem`
- `option-nested-medium-indent`: `1.25rem`
- `option-nested-large-indent`: `1.25rem`
- `option-nested-giant-indent`: `1.5rem`

This page on the web: https://liquid-js.github.io/lyra/components/forms/select/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
