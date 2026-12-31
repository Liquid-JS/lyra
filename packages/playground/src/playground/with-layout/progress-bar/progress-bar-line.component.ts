import { Component, signal } from '@angular/core'
import {
    NbComponentSize,
    NbProgressBarComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-progress-bar-line',
    templateUrl: './progress-bar-line.component.html',
    styles: `
    .lines {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbProgressBarComponent]
})
export class ProgressBarLineComponent {
    readonly value = signal(40)
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']

    change(by: number) {
        this.value.update((value) => Math.min(100, Math.max(0, value + by)))
    }
}
