import { Component, input, output } from '@angular/core'
import { NbIconComponent, NbTooltipDirective } from '@liquid-js/lyr-core'

import { NgdThemeSwatches } from './theme-export'

/**
 * A theme as a button drawn in its own colours: its backgrounds, text and status colours. A saved theme's card has a
 * button of its own in the corner, named with the theme, that asks to delete it: light until pointed at, then filled
 * in the theme's danger colour.
 */
@Component({
    selector: 'ngd-theme-card',
    template: `
    <button
      type="button"
      tabindex="0"
      [attr.aria-pressed]="pressed()"
      [style.--card-background]="swatches().background"
      [style.--card-border]="swatches().border"
      [style.--card-text]="swatches().text"
      [style.--card-hint]="swatches().hint"
      [style.--card-radius]="swatches().radius"
      [style.--card-accent]="swatches().colors[3]"
      (click)="pick.emit()">
      <span class="title">
        <span class="name">{{ name() }}</span>
        <span class="hint">{{ hint() }}</span>
      </span>
      <span class="swatches" aria-hidden="true">
        @for (color of swatches().colors; track $index) {
          <span [style.background-color]="color"></span>
        }
      </span>
    </button>
    @if (removable()) {
      <button
        type="button"
        class="remove"
        [style.--card-hint]="swatches().hint"
        [style.--card-text]="swatches().text"
        [style.--card-accent]="swatches().colors[3]"
        [style.--card-danger]="swatches().colors[7]"
        [attr.aria-label]="'Delete ' + name()"
        [nbTooltip]="'Delete ' + name()"
        (click)="remove.emit()">
        <nb-icon class="rest" icon="trash-2-outline" />
        <nb-icon class="active" icon="trash-2" />
      </button>
    }
  `,
    styleUrls: ['./theme-card.component.scss'],
    host: { '[class.removable]': 'removable()' },
    imports: [NbIconComponent, NbTooltipDirective]
})
export class NgdThemeCardComponent {
    readonly name = input.required<string>()
    readonly hint = input.required<string>()
    readonly swatches = input.required<NgdThemeSwatches>()
    /** Whether it's the theme being edited; unset for a card that starts a theme. */
    readonly pressed = input<boolean>()
    /** Whether it can be deleted: a saved theme's. */
    readonly removable = input(false)
    readonly pick = output()
    readonly remove = output()
}
