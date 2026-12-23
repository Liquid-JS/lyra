import { Component, computed, signal } from '@angular/core'
import {
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbCheckboxComponent,
    NbListComponent,
    NbListItemComponent,
    NbTabComponent,
    NbTabsetComponent,
    NbUserComponent
} from '@liquid-js/lyr-core'

import { LAB_TASKS } from './looks-lab'

/** The tasks, open or done by a segmented control, everyone's or the user's own in tabs. */
@Component({
    selector: 'npg-looks-tasks',
    templateUrl: './looks-tasks.component.html',
    styleUrls: ['./looks-screen.scss', './looks-tasks.component.scss'],
    imports: [
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbCheckboxComponent,
        NbListComponent,
        NbListItemComponent,
        NbTabComponent,
        NbTabsetComponent,
        NbUserComponent
    ]
})
export class LooksTasksComponent {
    readonly filters = ['Open', 'Done'] as const
    readonly filter = signal<'Open' | 'Done'>('Open')
    readonly done = signal(new Set(LAB_TASKS.filter((task) => task.done).map((task) => task.id)))
    readonly tasks = computed(() => LAB_TASKS.filter((task) => this.done().has(task.id) === (this.filter() === 'Done')))
    /** Everyone's tasks, or the user's own, Emma Wilson's. */
    readonly who = signal<'everyone' | 'mine'>('everyone')
    readonly shown = computed(() => this.tasks().filter((task) => this.who() === 'everyone' || task.assignee === 'Emma Wilson'))

    pick(value: unknown) {
        if (value === 'Open' || value === 'Done') {
            this.filter.set(value)
        }
    }

    toggle(id: string, checked: boolean) {
        this.done.update((done) => {
            const next = new Set(done)
            if (checked) {
                next.add(id)
            } else {
                next.delete(id)
            }
            return next
        })
    }
}
