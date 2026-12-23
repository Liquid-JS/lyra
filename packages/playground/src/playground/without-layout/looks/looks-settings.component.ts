import { Component, inject, signal } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'
import {
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbOptionComponent,
    NbSelectComponent,
    NbToggleComponent
} from '@liquid-js/lyr-core'

import { isLabLook, LAB_LOOKS, LabLook, LabScheme, LooksLabState } from './looks-lab'

/**
 * The app's settings, grouped: the lab's look and colour scheme, which the URL keeps, and a few of the app's own.
 */
@Component({
    selector: 'npg-looks-settings',
    templateUrl: './looks-settings.component.html',
    styleUrls: ['./looks-screen.scss', './looks-settings.component.scss'],
    imports: [
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbOptionComponent,
        NbSelectComponent,
        NbToggleComponent
    ]
})
export class LooksSettingsComponent {
    protected readonly state = inject(LooksLabState)
    protected readonly router = inject(Router)
    protected readonly route = inject(ActivatedRoute)

    readonly looks = LAB_LOOKS
    readonly schemes: LabScheme[] = ['light', 'dark']
    readonly notifications = signal(true)
    readonly digest = signal(false)
    readonly startPage = signal('projects')

    setLook(look: unknown) {
        if (isLabLook(look)) {
            this.keep(look, this.state.scheme())
        }
    }

    setScheme(scheme: unknown) {
        if (scheme === 'light' || scheme === 'dark') {
            this.keep(this.state.look(), scheme)
        }
    }

    /** Shows the look and scheme, and keeps them in the URL. */
    protected keep(look: LabLook, scheme: LabScheme) {
        this.state.look.set(look)
        this.state.scheme.set(scheme)
        void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { look, scheme },
            queryParamsHandling: 'merge',
            replaceUrl: true
        })
    }
}
