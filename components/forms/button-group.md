# Button Group

## NbButtonGroupComponent

Groups buttons into one strip, and sets their appearance, size, shape, status and disabled state as a group.

### Example: Button Group Showcase

`button-group/button-group-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-showcase',
    templateUrl: './button-group-showcase.component.html',
    styleUrls: ['./button-group-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupShowcaseComponent {
    isBold = false
    isItalic = true
    isUnderline = false
}
```

`button-group/button-group-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-button-group multiple>
            <button nbButtonToggle
                [(pressed)]="isBold">Bold</button>
            <button nbButtonToggle
                [(pressed)]="isItalic"
                class="text-italic">Italic</button>
            <button nbButtonToggle
                [(pressed)]="isUnderline"
                class="text-underline">Underline</button>
        </nb-button-group>

        <p [class.subtitle]="isBold"
            [class.text-italic]="isItalic"
            [class.text-underline]="isUnderline"
            class="text">
            A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases.
        </p>
    </nb-card-body>
</nb-card>
```

`button-group/button-group-showcase.component.scss`:

```scss
@use "@liquid-js/lyr-core/styles/theming" as *;

.text {
    margin: 1rem 0 0;

    // Set constant line height to prevent text shifting.
    line-height: nb-theme(text-subtitle-line-height);
}

.text-italic {
    font-style: italic;
}

.text-underline {
    text-decoration: underline;
}
```

### Installation

Import `NbButtonGroupComponent`, `NbButtonToggleDirective` into your standalone component:
```ts
@Component({
  imports: [NbButtonGroupComponent, NbButtonToggleDirective],
})
export class PageComponent { }
```

With NgModules:

Import `NbButtonGroupModule` to your feature module.
```ts
@NgModule({
  imports: [
    // ...
    NbButtonGroupModule,
  ],
})
export class PageModule { }
```

### Usage

A group holds `[nbButton]`s or `[nbButtonToggle]`s.

### Example: Button and Button Toggle Groups

`button-group/button-and-button-toggle-groups.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-and-button-toggle-groups',
    templateUrl: './button-and-button-toggle-groups.component.html',
    styleUrls: ['./button-group-spacing.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonGroupComponent,
        NbButtonComponent,
        NbButtonToggleDirective
    ]
})
export class ButtonAndButtonToggleGroupsComponent {
}
```

`button-group/button-and-button-toggle-groups.component.html`:

```html
<nb-card>
    <nb-card-body>
        <p>A group of buttons:</p>
        <nb-button-group>
            <button nbButton>A</button>
            <button nbButton>B</button>
            <button nbButton>C</button>
            <button nbButton>D</button>
            <button nbButton>E</button>
        </nb-button-group>

        <p>A group of button toggles:</p>
        <nb-button-group multiple>
            <button nbButtonToggle
                pressed>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
        </nb-button-group>
    </nb-card-body>
</nb-card>
```

By default only one toggle in a group is pressed at a time, as in a radio group, and clicking it again keeps it
pressed. With `multiple` on the group any number of toggles stays pressed.

### Example: Button Group Multiple

`button-group/button-group-multiple.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-multiple',
    templateUrl: './button-group-multiple.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupMultipleComponent {
}
```

`button-group/button-group-multiple.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-button-group multiple>
            <button nbButtonToggle
                pressed>A</button>
            <button nbButtonToggle
                pressed>B</button>
            <button nbButtonToggle>C</button>
        </nb-button-group>
    </nb-card-body>
</nb-card>
```

The group's value is the value of the pressed toggle, given to a toggle with its `value` input, or `null` when none
is pressed; with `multiple`, it's the values of all pressed toggles, as a select's. Listen to `(valueChange)`, bind
`value` both ways, e.g. `<nb-button-group [(value)]="track">`, to press toggles from the app too, or use the group
in a form, as a radio group, with `formControl`, `ngModel` or `formField`; the values have the type of what it's
bound to.

### Example: Button Group Value Change

`button-group/button-group-value-change.component.ts`:

```ts
import { ChangeDetectorRef, Component, inject } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'
import { JsonPipe } from '@angular/common'

@Component({
    selector: 'nb-button-group-value-change',
    templateUrl: './button-group-value-change.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        JsonPipe
    ]
})
export class ButtonGroupValueChangeComponent {
    private readonly cd = inject(ChangeDetectorRef)

    singleSelectGroupValue: unknown = null
    multiSelectGroupValue = new Array<unknown>()

    updateSingleSelectGroupValue(value: unknown) {
        this.singleSelectGroupValue = value
        this.cd.markForCheck()
    }

    updateMultiSelectGroupValue(value: unknown[]) {
        this.multiSelectGroupValue = value
        this.cd.markForCheck()
    }
}
```

`button-group/button-group-value-change.component.html`:

```html
<nb-card>
    <nb-card-body>
        <p>
            Group with single select value: {{ singleSelectGroupValue | json }}
        </p>

        <nb-button-group (valueChange)="updateSingleSelectGroupValue($event)">
            <button nbButtonToggle
                value="One">One</button>
            <button nbButtonToggle
                value="Two">Two</button>
            <button nbButtonToggle
                value="Three">Three</button>
        </nb-button-group>
    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>
        <p>
            Group with multiple select value: {{ multiSelectGroupValue | json }}
        </p>

        <nb-button-group multiple
            (valueChange)="updateMultiSelectGroupValue($event)">
            <button nbButtonToggle
                value="One">One</button>
            <button nbButtonToggle
                value="Two">Two</button>
            <button nbButtonToggle
                value="Three">Three</button>
        </nb-button-group>
    </nb-card-body>
</nb-card>
```

Links with `nbButtonToggle` make a segmented control of pages, e.g. a route each: the link to the current page is
pressed, and `aria-current="page"`. Its `pressed` follows the page, e.g. from `routerLinkActive`; a click follows the
link. Put the group in a `nav` with an `aria-label` to name the set of pages.

### Example: Button Group Links

`button-group/button-group-links.component.ts`:

```ts
import { Component } from '@angular/core'
import { IsActiveMatchOptions, Params, RouterLink, RouterLinkActive } from '@angular/router'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-links',
    templateUrl: './button-group-links.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        RouterLink,
        RouterLinkActive
    ]
})
export class ButtonGroupLinksComponent {
    // Each view is a page of its own, at an address of its own.
    readonly views: Array<{ title: string, params?: Params }> = [
        { title: 'Day' },
        { title: 'Week', params: { view: 'week' } },
        { title: 'Month', params: { view: 'month' } }
    ]

    readonly exact: IsActiveMatchOptions = {
        paths: 'exact',
        queryParams: 'exact',
        fragment: 'ignored',
        matrixParams: 'ignored'
    }
}
```

`button-group/button-group-links.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nav aria-label="Calendar view">
            <nb-button-group>
                @for (view of views; track view.title) {
                <a nbButtonToggle
                    routerLink="."
                    [queryParams]="view.params"
                    routerLinkActive
                    #active="routerLinkActive"
                    ariaCurrentWhenActive="page"
                    [routerLinkActiveOptions]="exact"
                    [pressed]="active.isActive">{{ view.title }}</a>
                }
            </nb-button-group>
        </nav>
    </nb-card-body>
</nb-card>
```

`disabled` on the group, or its form control, disables all its buttons.

### Example: Button Group Disabled

`button-group/button-group-disabled.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-disabled',
    templateUrl: './button-group-disabled.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupDisabledComponent {
}
```

`button-group/button-group-disabled.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-button-group disabled>
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
        </nb-button-group>
    </nb-card-body>
</nb-card>
```

The group's `appearance`, `status`, `size` and `shape` replace those of its buttons.

Button group appearances:

### Example: Button Group Appearances

`button-group/button-group-appearances.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-appearances',
    templateUrl: './button-group-appearances.component.html',
    styleUrls: ['./button-group-spacing.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupAppearancesComponent {
}
```

`button-group/button-group-appearances.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-button-group filled>
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

        <nb-button-group outline>
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

        <nb-button-group ghost>
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>
    </nb-card-body>
</nb-card>
```

Button group statuses:

### Example: Button Group Statuses

`button-group/button-group-statuses.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-statuses',
    templateUrl: './button-group-statuses.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonComponent]
})
export class ButtonGroupStatusesComponent {
}
```

`button-group/button-group-statuses.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-button-group status="basic">
            <button nbButton>A</button>
            <button nbButton>B</button>
            <button nbButton>C</button>
        </nb-button-group>

        <nb-button-group status="primary">
            <button nbButton>A</button>
            <button nbButton>B</button>
            <button nbButton>C</button>
        </nb-button-group>

        <nb-button-group status="info">
            <button nbButton>A</button>
            <button nbButton>B</button>
            <button nbButton>C</button>
        </nb-button-group>

        <nb-button-group status="warning">
            <button nbButton>A</button>
            <button nbButton>B</button>
            <button nbButton>C</button>
        </nb-button-group>

        <nb-button-group status="danger">
            <button nbButton>A</button>
            <button nbButton>B</button>
            <button nbButton>C</button>
        </nb-button-group>

        <div class="control-status-example">
            <nb-button-group status="control">
                <button nbButton>A</button>
                <button nbButton>B</button>
                <button nbButton>C</button>
            </nb-button-group>
        </div>
    </nb-card-body>
</nb-card>
```

Button group sizes:

### Example: Button Group Sizes

`button-group/button-group-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-button-group-sizes',
    templateUrl: './button-group-sizes.component.html',
    styleUrls: ['./button-group-spacing.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonGroupComponent, NbButtonToggleDirective]
})
export class ButtonGroupSizesComponent {
}
```

`button-group/button-group-sizes.component.html`:

```html
<nb-card>
    <nb-card-body class="example-items-col">
        <nb-button-group size="tiny">
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

        <nb-button-group size="small">
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

        <nb-button-group size="medium">
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

        <nb-button-group size="large">
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

        <nb-button-group size="giant">
            <button nbButtonToggle>A</button>
            <button nbButtonToggle>B</button>
            <button nbButtonToggle>C</button>
            <button nbButtonToggle>D</button>
            <button nbButtonToggle>E</button>
            <button nbButtonToggle>F</button>
        </nb-button-group>

    </nb-card-body>
</nb-card>
```

Buttons group shapes:

### Inputs

- `appearance`: `NbButtonToggleAppearance | undefined` — Appearance of the buttons: `filled`, `outline` or `ghost`. Unset, it follows the app's default, or `filled`.
- `disabled`: `boolean` — Disables the buttons in the group; a form control's disabled state does too.
- `filled`: `boolean` — Sets the `filled` appearance, over `appearance`.
- `fullWidth`: `boolean` — The group takes its container's width, its buttons sharing it, e.g. a segmented control across a form.
- `ghost`: `boolean` — Sets the `ghost` appearance, over `appearance`, `filled` and `outline`.
- `multiple`: `boolean` — Lets any number of toggles stay pressed, and makes the value an array. Off by default: the toggle pressed last stays pressed, and clicking it again doesn't unpress it.
- `outline`: `boolean` — Sets the `outline` appearance, over `appearance` and `filled`.
- `separate`: `boolean` — Keeps the buttons apart, each with its own corners and border, wrapping onto more rows as they need, e.g. for times to pick from; by default they're joined in one strip.
- `shape`: `NbComponentShape | undefined` — Shape of the buttons: `rectangle`, `semi-round` or `round`. Unset, it follows the app's default, or `rectangle`.
- `size`: `NbComponentSize | undefined` — Size of the buttons: `tiny`, `small`, `medium`, `large` or `giant`. Unset, it follows the app's default, or `medium`.
- `status`: `NbComponentOrCustomStatus` — Status of the buttons: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom one.
- `value`: `T | T[] | null` — The value of the pressed toggle, or `null`; with `multiple`, the values of the pressed toggles. `valueChange` emits as they're pressed; set it, or bind it both ways with `[(value)]`, to press the toggles with those values.

### Outputs

- `valueChange`: `NbButtonGroupValue<T, M>` — Emits the value after the change detection that pressed or unpressed a toggle, and only when it differs.

### Properties

- `appearance`: `WritableSignal<NbButtonToggleAppearance>` — The appearance in use: the input's, the app's default, or 'filled'.
- `buttonProperties`: `Signal<NbButtonProperties>` — The properties the buttons in the group render with.
- `isDisabled`: `WritableSignal<boolean>` — Whether the buttons are disabled: the `disabled` input, or the form's disabled state, whichever changed last.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `registerOnChange(fn: (value: NbButtonGroupValue<T, M>) => void): void`
- `registerOnTouched(fn: () => void): void`
- `setDisabledState(isDisabled: boolean): void`
- `writeValue(value: NbButtonGroupValue<T, M> | undefined): void`

### Theme variables

- `button-group-filled-button-basic-text-color`: `#8f9bb3`, following `text-hint-color`
- `button-group-filled-button-primary-text-color`: `#ffffff`, following `button-filled-primary-text-color`
- `button-group-filled-button-success-text-color`: `#ffffff`, following `button-filled-success-text-color`
- `button-group-filled-button-info-text-color`: `#ffffff`, following `button-filled-info-text-color`
- `button-group-filled-button-warning-text-color`: `#ffffff`, following `button-filled-warning-text-color`
- `button-group-filled-button-danger-text-color`: `#ffffff`, following `button-filled-danger-text-color`
- `button-group-filled-button-control-text-color`: `#222b45`, following `button-filled-control-text-color`
- `button-group-filled-basic-divider-color`: `#c5cee0`, following `color-basic-focus-border`
- `button-group-filled-primary-divider-color`: `#2955b1`, following `color-primary-focus`
- `button-group-filled-success-divider-color`: `#02b184`, following `color-success-focus`
- `button-group-filled-info-divider-color`: `#006fd6`, following `color-info-focus`
- `button-group-filled-warning-divider-color`: `#db8b00`, following `color-warning-focus`
- `button-group-filled-danger-divider-color`: `#db2c66`, following `color-danger-focus`
- `button-group-filled-control-divider-color`: `#edf1f7`, following `color-control-focus`
- `button-group-ghost-divider-color`: `#c5cee0`, following `color-basic-focus-border`
- `button-group-separate-gap`: `0.5rem`

## NbButtonToggleDirective

A button with a pressed state, `aria-pressed` for assistive technologies. It's `basic` until pressed, then in its
status, or `primary` for a `basic` one. In an `nb-button-group` without `multiple` a click doesn't unpress it, as
with radio buttons.

On a link, `a[nbButtonToggle]`, it's one of a set of pages, such as a segmented control of routes: a click follows
the link and leaves the pressed state to `pressed`, which shows as `aria-current="page"`. Bind it to the link's
`routerLinkActive`, and give that `ariaCurrentWhenActive="page"` too, as it clears `aria-current` otherwise:
```html
<a nbButtonToggle routerLink="/generator/wifi" routerLinkActive #wifi="routerLinkActive"
   ariaCurrentWhenActive="page" [pressed]="wifi.isActive">WiFi</a>
```

### Inputs

- `appearance`: `NbButtonToggleAppearance | undefined` — Button appearance: `filled`, `outline`, `ghost` or, for `nbButton` only, `hero`. Unset, it follows the app's default, or `filled`.
- `disabled`: `boolean` — Disables the button, an `a` too: it ignores clicks, is skipped by Tab and is `aria-disabled`.
- `edge`: `NbButtonEdge` — Lines up the button's label or icon, instead of its box, with the content around it, at its `start` or `end`: the button reaches past that side by as much as its content is inset, e.g. a ghost button at the end of a card header, whose icon then ends where the header's text does. It follows the page's direction, and the button's size.
- `filled`: `boolean` — Sets the `filled` appearance, over `appearance`.
- `fullWidth`: `boolean` — Fills the width of the container.
- `ghost`: `boolean` — Sets the `ghost` appearance, over `appearance`, `filled` and `outline`.
- `inline`: `boolean` — Takes no more room in a row than its label does, as text would: its box reaches above and below into the space around it, e.g. in a card header, which then is as tall as with its title alone. For a ghost button, whose box shows only when hovered or pressed; with `edge`, it lines up as text would on every side.
- `outline`: `boolean` — Sets the `outline` appearance, over `appearance` and `filled`.
- `pressed`: `boolean` — Whether the button is pressed; on a link, whether it's the current page. Supports two-way binding with `[(pressed)]`.
- `shape`: `NbComponentShape | undefined` — Button shape: `rectangle`, `semi-round` or `round`. Unset, it follows the app's default, or `rectangle`.
- `size`: `NbComponentSize | undefined` — Button size: `tiny`, `small`, `medium`, `large` or `giant`. Unset, it follows the app's default, or `medium`.
- `status`: `NbComponentOrCustomStatus` — Button status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger`, `control` or a custom one.
- `tabIndex`: `number | undefined` — Tabindex of the button, e.g. `tabIndex="-1"`, as a select's.
- `value`: `unknown` — Value the button group emits in `valueChange` while the toggle is pressed.

### Outputs

- `pressedChange`: `boolean` — Emits when a click or the button group changes the pressed state.

### Properties

- `appearance`: `WritableSignal<NbButtonToggleAppearance>` — The appearance in use: the input's, or the app's default for buttons, or `filled`.
- `isPressed`: `WritableSignal<boolean>` — The current pressed state: the `pressed` input, until a click or the button group changes it.
- `properties`: `Signal<NbButtonProperties>` — The properties the button renders with: its own, or its group's.
- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'rectangle'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `ngAfterContentChecked(): void`
- `onClick(): void`
- `setPressed(pressed: boolean): void` — Sets the pressed state and emits `pressedChange` when it changes.

This page on the web: https://liquid-js.github.io/lyra/components/forms/button-group/
