import { Component } from '@angular/core'
import { NbCardComponent, NbCardHeaderComponent, NbTabsetComponent, NbTabComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-tabset-overflow',
    templateUrl: './tabset-overflow.component.html',
    styles: [`
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1rem;
    }

    nb-card {
      margin: 0;
    }

    nb-tab {
      padding: 1.25rem;
    }

    .phone {
      max-width: 24rem;
    }
  `],
    imports: [NbCardComponent, NbCardHeaderComponent, NbTabsetComponent, NbTabComponent]
})
export class TabsetOverflowComponent {
    readonly sections = ['Overview', 'Activity', 'Files', 'Members', 'Integrations', 'Billing', 'Notifications', 'Security', 'Advanced settings']

    readonly places = [
        { title: 'Inbox', icon: 'email-outline' },
        { title: 'Calendar', icon: 'calendar-outline' },
        { title: 'Saved searches', icon: 'search-outline' },
        { title: 'Profile', icon: 'person-outline' }
    ]
}
