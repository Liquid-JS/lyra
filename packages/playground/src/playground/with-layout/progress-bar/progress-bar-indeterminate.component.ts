import { Component, signal } from '@angular/core'
import { NbButtonComponent, NbCardBodyComponent, NbCardComponent, NbProgressBarComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-indeterminate',
    templateUrl: './progress-bar-indeterminate.component.html',
    styles: `
    .indicators {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .actions {
      margin-top: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbProgressBarComponent]
})
export class ProgressBarIndeterminateComponent {
    readonly indeterminate = signal(true)
}
