import { Component, computed, effect, inject, untracked } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router'
import {
    NbButtonComponent,
    NbIconComponent,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    NbMenuComponent,
    NbMenuItem,
    NbPageHeaderComponent,
    NbPageHeaderOutletComponent,
    NbPageHeaderStartDirective,
    NbPageHeaderTitleDirective,
    NbRouteTab,
    NbRouteTabsetComponent,
    NbSidebarComponent,
    NbThemeService
} from '@liquid-js/lyr-core'
import { NbLookIconDirective, NbPlatformLookService } from '@liquid-js/lyr-native/looks'
import { filter, map, startWith } from 'rxjs/operators'

import { loadPlaygroundStyles } from '../../playground-theme'
import { isLabLook, LooksLabState } from './looks-lab'

/**
 * The lab app's frame: a header showing the screen's page header, its title and its way back, as an app's would, and
 * the app's sections in a tab bar on a phone or a sidebar on a desktop. It shows the look and scheme the URL's `look`
 * and `scheme` ask for, once the looks' themes have loaded.
 */
@Component({
    selector: 'npg-looks-shell',
    templateUrl: './looks-shell.component.html',
    styleUrls: ['./looks-shell.component.scss'],
    imports: [
        NbButtonComponent,
        NbIconComponent,
        NbLayoutColumnComponent,
        NbLayoutComponent,
        NbLayoutFooterComponent,
        NbLayoutHeaderComponent,
        NbLookIconDirective,
        NbPageHeaderComponent,
        NbPageHeaderOutletComponent,
        NbPageHeaderStartDirective,
        NbPageHeaderTitleDirective,
        NbMenuComponent,
        NbRouteTabsetComponent,
        NbSidebarComponent,
        RouterLink,
        RouterOutlet
    ]
})
export class LooksShellComponent {
    protected readonly router = inject(Router)
    protected readonly route = inject(ActivatedRoute)
    protected readonly state = inject(LooksLabState)
    protected readonly looks = inject(NbPlatformLookService)
    protected readonly themeService = inject(NbThemeService)

    /** The looks' themes, a bundle of their own. */
    readonly looksLoaded = loadPlaygroundStyles('looks-theme')

    /** A phone's window shows the sections in a tab bar, a desktop's in a sidebar. */
    readonly phone = this.looks.phone

    readonly tabs: NbRouteTab[] = [
        { route: 'projects', title: 'Projects', icon: 'folder-outline' },
        { route: 'tasks', title: 'Tasks', icon: 'checkmark-square-2-outline' },
        { route: 'archive', title: 'Archive', icon: 'archive-outline' },
        { route: 'settings', title: 'Settings', icon: 'settings-2-outline' }
    ]

    readonly menu: NbMenuItem[] = this.tabs.map((tab) => ({
        title: tab.title ?? '',
        icon: tab.icon,
        link: this.link(String(tab.route))
    }))

    /** The screen's title and whether it has a way back, from its route's data. */
    readonly screen = toSignal(
        this.router.events.pipe(
            filter((event) => event instanceof NavigationEnd),
            startWith(null),
            map(() => {
                let child = this.route.firstChild
                while (child?.firstChild) {
                    child = child.firstChild
                }
                return { title: (child?.snapshot.data['title'] as string | undefined) ?? '', back: !!child?.snapshot.data['back'] }
            })
        ),
        { requireSync: true }
    )

    protected readonly query = toSignal(this.route.queryParamMap)

    /** The header's title: the screen's, or the app's on a desktop's top level. */
    readonly title = computed(() => this.screen().title)

    constructor() {
        // The URL's look and scheme, whenever it names them.
        effect(() => {
            const query = this.query()
            const look = query?.get('look')
            const scheme = query?.get('scheme')
            untracked(() => {
                if (isLabLook(look)) {
                    this.state.look.set(look)
                }
                if (scheme === 'light' || scheme === 'dark') {
                    this.state.scheme.set(scheme)
                }
            })
        })
        // The theme of the look and scheme, read again once the looks' themes have loaded.
        effect(() => {
            const theme = this.state.theme()
            const loaded = this.looksLoaded()
            untracked(() => {
                this.themeService.changeTheme(theme)
                if (loaded) {
                    this.looks.refresh()
                }
            })
        })
    }

    // A page of the lab, wherever it's mounted.
    protected link(page: string): string {
        return this.router.serializeUrl(this.router.createUrlTree([page], { relativeTo: this.route }))
    }
}
