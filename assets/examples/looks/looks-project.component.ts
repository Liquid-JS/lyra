import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbContextMenuDirective,
    NbIconComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbProgressBarComponent,
    NbUserComponent
} from '@liquid-js/lyr-core'
import { NbLookIconDirective } from '@liquid-js/lyr-native/looks'

import { LAB_PROJECTS, LAB_TASKS } from './looks-lab'
import { injectProjectActions, projectMenu } from './parts/looks-actions'

/** A project: a header card with its progress, its details as labelled rows, its tasks and what can be done to it. */
@Component({
    selector: 'npg-looks-project',
    templateUrl: './looks-project.component.html',
    styleUrls: ['./looks-screen.scss', './looks-project.component.scss'],
    imports: [
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbContextMenuDirective,
        NbIconComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbLookIconDirective,
        NbProgressBarComponent,
        NbUserComponent
    ]
})
export class LooksProjectComponent {
    protected readonly params = toSignal(inject(ActivatedRoute).paramMap)

    readonly project = computed(() => LAB_PROJECTS.find((project) => project.id === this.params()?.get('id')) ?? LAB_PROJECTS[0])
    readonly tasks = computed(() => LAB_TASKS.filter((task) => task.project === this.project().name))
    readonly actions = injectProjectActions()
    readonly menu = projectMenu('looks-project-page', () => this.project(), '/looks/projects')
}
