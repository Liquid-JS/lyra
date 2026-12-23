import { Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbButtonComponent,
    NbContextMenuDirective,
    NbIconComponent,
    NbListComponent,
    NbListItemActionsComponent,
    NbListItemComponent,
    NbListItemLinkDirective,
    NbListItemTitleComponent,
    NbTagComponent,
    NbUserComponent
} from '@liquid-js/lyr-core'
import { NbLookIconDirective } from '@liquid-js/lyr-native/looks'

import { LAB_PROJECTS, LabProject } from './looks-lab'
import { projectMenu } from './parts/looks-actions'

/** The projects, pinned ones first, each row with its owner, a menu and a way into the project. */
@Component({
    selector: 'npg-looks-projects',
    templateUrl: './looks-projects.component.html',
    styleUrls: ['./looks-screen.scss', './looks-projects.component.scss'],
    imports: [
        NbButtonComponent,
        NbContextMenuDirective,
        NbIconComponent,
        NbListComponent,
        NbListItemActionsComponent,
        NbListItemComponent,
        NbListItemLinkDirective,
        NbListItemTitleComponent,
        NbLookIconDirective,
        NbTagComponent,
        NbUserComponent,
        RouterLink
    ]
})
export class LooksProjectsComponent {
    readonly sections = [
        { title: 'Pinned', projects: LAB_PROJECTS.filter((project) => project.pinned) },
        { title: 'All projects', projects: LAB_PROJECTS.filter((project) => !project.pinned) }
    ]

    readonly statuses: Record<LabProject['status'], string> = { 'On track': 'success', 'At risk': 'warning', 'Done': 'basic' }

    /** The project whose menu is open. */
    readonly menuProject = signal<LabProject | undefined>(undefined)
    readonly menu = projectMenu('looks-project-row', () => this.menuProject())
}
