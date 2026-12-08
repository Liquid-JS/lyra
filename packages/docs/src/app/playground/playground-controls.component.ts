import { Component, input, output } from '@angular/core'
import {
    NbButtonComponent,
    NbIconComponent,
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent,
    NbToggleComponent,
    NbTooltipDirective
} from '@liquid-js/lyr-core'

import type { NgdDocControl } from '../docs.model'
import type { NgdArgs } from './story-builder'

/** An arg the playground sets: one of the component's inputs, or the story's own content, e.g. a button's label. */
export interface NgdControlRow {
    name: string
    description?: string
    control: NgdDocControl
    default?: unknown
    /** Text of several lines, e.g. markdown, edited in a text area. */
    multiline?: boolean
}

/** A change to an arg; `undefined` unsets it, so the input's default applies. */
export interface NgdArgChange {
    name: string
    value: unknown
}

// The select's option that unsets the arg: an object of its own, which no option's value can be.
const UNSET = { unset: true }

/**
 * The story's args, each with a control by its type: a toggle, a select of the values it takes, or a field for text,
 * a number, a colour or JSON. Each shows its default until it's set, and can be reset to it.
 */
@Component({
    selector: 'ngd-playground-controls',
    template: `
    @for (group of groups(); track group.title) {
      @if (group.rows.length) {
        <h3 class="group">{{ group.title }}</h3>
        @for (row of group.rows; track row.name) {
          <div class="row" [class.set]="args()[row.name] !== undefined" [class.wide]="row.control.kind === 'json' || row.multiline">
            <div class="about">
              <label class="name" [attr.for]="'ngd-control-' + row.name">{{ row.name }}</label>
              @if (row.description) {
                <!-- On one line, so no space comes between the text and its code. -->
                <p class="description">@for (part of parts(row.description); track $index) {@if ($odd) {<code>{{ part }}</code>} @else {{{ part }}}}</p>
              }
            </div>
            <div class="control">
              @switch (row.control.kind) {
                @case ('boolean') {
                  <nb-toggle
                    [checked]="!!(args()[row.name] ?? row.default)"
                    [aria-label]="row.name"
                    (checkedChange)="set(row, $event)" />
                }
                @case ('select') {
                  <nb-select
                    size="small"
                    fullWidth
                    [aria-label]="row.name"
                    [selected]="selected(row)"
                    (selectedChange)="set(row, $event === unset ? undefined : $event)">
                    <nb-option [value]="unset">{{ defaultLabel(row) }}</nb-option>
                    @for (option of options(row); track option) {
                      <nb-option [value]="option">{{ option === '' ? '(empty)' : option }}</nb-option>
                    }
                  </nb-select>
                }
                @case ('number') {
                  <input
                    nbInput
                    fullWidth
                    fieldSize="small"
                    type="number"
                    [id]="'ngd-control-' + row.name"
                    [placeholder]="placeholder(row)"
                    [value]="args()[row.name] ?? ''"
                    (input)="setNumber(row, $event)" />
                }
                @case ('color') {
                  <div class="color">
                    <input
                      type="color"
                      [attr.aria-label]="row.name + ' colour'"
                      [value]="args()[row.name] ?? '#000000'"
                      (input)="setText(row, $event)" />
                    <input
                      nbInput
                      fullWidth
                      fieldSize="small"
                      [id]="'ngd-control-' + row.name"
                      [placeholder]="placeholder(row)"
                      [value]="args()[row.name] ?? ''"
                      (input)="setText(row, $event)" />
                  </div>
                }
                @case ('json') {
                  <textarea
                    nbInput
                    fullWidth
                    fieldSize="small"
                    class="json"
                    [rows]="lines(json(args()[row.name]))"
                    [id]="'ngd-control-' + row.name"
                    [status]="invalid[row.name] ? 'danger' : 'basic'"
                    [placeholder]="placeholder(row)"
                    [value]="json(args()[row.name])"
                    (change)="setJson(row, $event)"></textarea>
                }
                @default {
                  @if (row.multiline) {
                    <textarea
                      nbInput
                      fullWidth
                      fieldSize="small"
                      rows="5"
                      [id]="'ngd-control-' + row.name"
                      [placeholder]="placeholder(row)"
                      [value]="args()[row.name] ?? ''"
                      (input)="setText(row, $event)"></textarea>
                  } @else {
                    <input
                      nbInput
                      fullWidth
                      fieldSize="small"
                      [id]="'ngd-control-' + row.name"
                      [placeholder]="placeholder(row)"
                      [value]="args()[row.name] ?? ''"
                      (input)="setText(row, $event)" />
                  }
                }
              }
              <button
                nbButton
                ghost
                size="tiny"
                class="reset"
                type="button"
                [nbTooltip]="'Reset ' + row.name"
                [attr.aria-label]="'Reset ' + row.name"
                [disabled]="args()[row.name] === undefined"
                (click)="set(row, undefined)">
                <nb-icon icon="refresh-outline" />
              </button>
            </div>
          </div>
        }
      }
    }
  `,
    styleUrls: ['./playground-controls.component.scss'],
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbInputDirective,
        NbOptionComponent,
        NbSelectComponent,
        NbToggleComponent,
        NbTooltipDirective
    ]
})
export class NgdPlaygroundControlsComponent {
    readonly groups = input.required<Array<{ title: string, rows: NgdControlRow[] }>>()
    readonly args = input.required<NgdArgs>()
    readonly changed = output<NgdArgChange>()

    protected readonly unset = UNSET
    /** The JSON fields whose text doesn't parse. */
    protected readonly invalid: Record<string, boolean> = {}

    /** A description's text and code, alternately, from its backticks. */
    protected parts(description: string) {
        return description.replace(/\s*\n\s*/g, ' ').split('`')
    }

    /** The values to pick, but the default: that's the first option's, so it isn't listed twice, e.g. as `(empty)`. */
    protected options(row: NgdControlRow) {
        return row.control.kind === 'select' ? row.control.options.filter((option) => option !== row.default) : []
    }

    /** The option shown: the arg's, or the default's while it's unset or set to the default. */
    protected selected(row: NgdControlRow) {
        const value = this.args()[row.name]
        return value === undefined || value === row.default ? UNSET : value
    }

    protected defaultLabel(row: NgdControlRow) {
        return row.default === undefined || row.default === '' ? 'Default' : `Default (${String(row.default)})`
    }

    protected placeholder(row: NgdControlRow) {
        return row.default === undefined || row.default === null || row.default === '' ? 'Default' : String(row.default)
    }

    /** The value as indented JSON, with a list of plain values, e.g. `[10, 25, 50]`, on one line. */
    protected json(value: unknown) {
        return value === undefined
            ? ''
            : JSON.stringify(value, null, 2).replace(/\[\n\s*([^[\]{}]*?)\n\s*\]/g, (_, items: string) => `[${items.replace(/,\n\s*/g, ', ')}]`)
    }

    /** As many rows as the text has lines, from 2 to 12, so a short value isn't lost in a tall box nor a long one cramped. */
    protected lines(text: string) {
        return Math.min(12, Math.max(2, text.split('\n').length))
    }

    protected set(row: NgdControlRow, value: unknown) {
        this.changed.emit({ name: row.name, value })
    }

    protected setText(row: NgdControlRow, event: Event) {
        const { value } = event.target as HTMLInputElement
        this.set(row, value === '' ? undefined : value)
    }

    protected setNumber(row: NgdControlRow, event: Event) {
        const { value } = event.target as HTMLInputElement
        const number = Number(value)
        this.set(row, value === '' || Number.isNaN(number) ? undefined : number)
    }

    protected setJson(row: NgdControlRow, event: Event) {
        const { value } = event.target as HTMLTextAreaElement
        if (value.trim() === '') {
            this.invalid[row.name] = false
            this.set(row, undefined)
            return
        }
        try {
            const parsed = JSON.parse(value) as unknown
            this.invalid[row.name] = false
            this.set(row, parsed)
        } catch {
            this.invalid[row.name] = true
        }
    }
}
