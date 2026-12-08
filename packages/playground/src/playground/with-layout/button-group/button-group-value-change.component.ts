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
