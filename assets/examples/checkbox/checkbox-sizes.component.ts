import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbCheckboxComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-checkbox-sizes',
    templateUrl: './checkbox-sizes.component.html',
    // The sizes side by side, centred on one line.
    styles: `
    nb-card-body {
      align-items: center;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCheckboxComponent]
})
export class CheckboxSizesComponent {}
