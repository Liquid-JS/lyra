import { Component, signal } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent, NbSpinnerDirective, NbTabComponent, NbTabsetComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-app-spinner-tabs',
    templateUrl: './spinner-tabs.component.html',
    styles: `
    :host nb-tab {
      min-height: 6rem;
      padding: 1.25rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbTabsetComponent, NbTabComponent, NbSpinnerDirective]
})
export class SpinnerTabsComponent {
    readonly loading = signal(false)

    // Each tab's content loads when it's opened.
    load() {
        this.loading.set(true)
        setTimeout(() => this.loading.set(false), 1500)
    }
}
