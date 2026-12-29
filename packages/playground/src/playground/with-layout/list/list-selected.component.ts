import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router'
import { map } from 'rxjs'
import {
    NbCardComponent,
    NbIconComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemDescriptionComponent,
    NbListItemLinkDirective,
    NbListItemTitleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-list-selected',
    templateUrl: './list-selected.component.html',
    styleUrls: ['./list-selected.component.scss'],
    imports: [
        RouterLink,
        RouterLinkActive,
        NbCardComponent,
        NbIconComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbListItemDescriptionComponent,
        NbListItemLinkDirective
    ]
})
export class ListSelectedComponent {
    // Inbox is the folder shown without one in the address, so its link has no query parameter.
    readonly folders = [
        { id: null, title: 'Inbox', description: '12 unread', icon: 'inbox-outline' },
        { id: 'drafts', title: 'Drafts', description: '2 drafts', icon: 'edit-outline' },
        { id: 'sent', title: 'Sent', description: 'Yesterday', icon: 'paper-plane-outline' },
        { id: 'archive', title: 'Archive', description: '1,204 messages', icon: 'archive-outline' }
    ]

    readonly shown = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('folder') ?? 'inbox')))
}
