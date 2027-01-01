import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbInputDirective,
    NbSpinnerDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-card',
    templateUrl: './spinner-card.component.html',
    styles: `
    .search {
      display: flex;
      gap: 0.5rem;
    }

    .results {
      min-height: 6rem;
      margin: 1rem 0 0;
      padding: 0;
      list-style: none;
    }

    .results li + li {
      margin-top: 0.5rem;
    }
  `,
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbSpinnerDirective
    ]
})
export class SpinnerCardComponent {
    readonly searching = signal(false)
    readonly results = signal(this.find(''))

    search(term: string) {
        // The results' number and shape aren't known until they come: a spinner where they'll show.
        this.results.set([])
        this.searching.set(true)
        setTimeout(() => {
            this.results.set(this.find(term))
            this.searching.set(false)
        }, 1500)
    }

    private find(term: string) {
        const name = term || 'Invoice'
        return [`${name} 1042, March`, `${name} 1043, April`, `${name} 1051, June`]
    }
}
