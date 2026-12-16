import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, IsActiveMatchOptions } from '@angular/router'
import { map } from 'rxjs'
import {
    NbActionComponent,
    NbActionsComponent,
    NbButtonComponent,
    NbIconComponent,
    NbMenuComponent,
    NbRouteTabsetComponent,
    NbSearchComponent,
    NbSearchService,
    NbSidebarService,
    NbUserComponent,
    type NbMenuItem,
    type NbRouteTab,
    NbLayoutComponent,
    NbLayoutColumnComponent,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    NbShownBelowDirective,
    NbShownAboveDirective,
    NbSidebarComponent,
    NbSidebarHeaderComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbCardHeaderComponent
} from '@liquid-js/lyr-core'

/**
 * One layout for every screen: from `md` up, the header holds the brand, the sections as tabs, the actions and the
 * user; below it, a menu button opens a drawer with the account's links, the actions fold into a menu, and the
 * sections are a tab bar along the bottom. Search is an action, so it folds too: it opens a search that draws no button
 * of its own. On a dark header, the menu button is `status="control"`, in the header's light text colour.
 */
@Component({
    selector: 'nb-layout-adaptive',
    template: `
    <nb-layout>
      <nb-layout-header fixed>
        <button *nbShownBelow="'md'" nbButton ghost type="button" aria-label="Open the menu"
          (click)="sidebar.toggle(false, 'drawer')">
          <nb-icon icon="menu-outline" />
        </button>
        <span class="brand">Acme</span>
        <nb-route-tabset *nbShownAbove="'md'" class="sections" [tabs]="headerSections" [activeLinkOptions]="activeLinkOptions" outlet="false" />
        <nb-actions size="small" collapse="menu" below="md" class="actions">
          <nb-action icon="search-outline" title="Search" (click)="search.activateSearch(undefined, 'adaptive')" />
          <nb-action icon="bell-outline" title="Notifications" badgeDot badgeStatus="danger" />
          <nb-action *nbShownAbove="'md'">
            <nb-user name="Jane Doe" title="Designer" size="small" />
          </nb-action>
        </nb-actions>
        <nb-search [button]="false" tag="adaptive" type="rotate-layout" />
      </nb-layout-header>

      <nb-sidebar *nbShownBelow="'md'" fixed drawer tag="drawer" state="collapsed" closeOnNavigation>
        <nb-sidebar-header>
          <nb-user name="Jane Doe" title="Designer" size="large" />
        </nb-sidebar-header>
        <nb-menu [items]="account" />
      </nb-sidebar>

      <nb-layout-column>
        <nb-card>
          <nb-card-header>{{ section() }}</nb-card-header>
          <nb-card-body>The page's content. Make the window narrower than 768 px to see the phone's layout.</nb-card-body>
        </nb-card>
      </nb-layout-column>

      <nb-layout-footer *nbShownBelow="'md'" fixed>
        <nb-route-tabset [tabs]="sections" [activeLinkOptions]="activeLinkOptions" outlet="false" appearance="bar" />
      </nb-layout-footer>
    </nb-layout>
  `,
    styles: `
    .brand {
      font-weight: 700;
      margin-inline-end: 2rem;
    }

    /* In the header, the tabs' line is the header's edge, and they take the room between the brand and the actions. */
    .sections {
      --route-tabset-divider-width: 0;

      flex: 1;
      margin-inline-end: 2rem;
    }

    .actions {
      margin-inline-start: auto;
    }
  `,
    imports: [
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NbLayoutFooterComponent,
        NbLayoutHeaderComponent,
        NbShownBelowDirective,
        NbShownAboveDirective,
        NbSidebarComponent,
        NbSidebarHeaderComponent,
        NbMenuComponent,
        NbActionsComponent,
        NbActionComponent,
        NbButtonComponent,
        NbIconComponent,
        NbUserComponent,
        NbRouteTabsetComponent,
        NbSearchComponent,
        NbCardComponent,
        NbCardBodyComponent,
        NbCardHeaderComponent
    ]
})
export class LayoutAdaptiveComponent {
    readonly sidebar = inject(NbSidebarService)
    readonly search = inject(NbSearchService)

    // The sections are this page with a query parameter here, Today the page without one; an app's are its routes,
    // e.g. `/inbox`.
    readonly sections: NbRouteTab[] = [
        { title: 'Today', icon: 'home-outline', route: [], queryParams: { section: null } },
        { title: 'Inbox', icon: 'email-outline', route: [], queryParams: { section: 'inbox' }, badgeText: '3', badgeStatus: 'danger' },
        { title: 'Projects', icon: 'folder-outline', route: [], queryParams: { section: 'projects' } },
        { title: 'Reports', icon: 'bar-chart-outline', route: [], queryParams: { section: 'reports' } }
    ]

    // A tab is active on its section: the page with its query, which route tabs ignore by default.
    readonly activeLinkOptions: IsActiveMatchOptions = { paths: 'exact', queryParams: 'exact', matrixParams: 'ignored', fragment: 'ignored' }

    // The header's tabs are titles alone; the phone's bar has the icons too.
    readonly headerSections = this.sections.map(({ icon: _icon, ...tab }) => tab)

    readonly account: NbMenuItem[] = [
        { title: 'Profile', icon: 'person-outline' },
        { title: 'Settings', icon: 'settings-2-outline' },
        { title: 'Sign out', icon: 'log-out-outline' }
    ]

    private readonly query = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.get('section') ?? 'today')))
    protected readonly section = computed(() => this.sections.find((tab) => (tab.queryParams?.['section'] ?? 'today') === this.query())?.title ?? 'Today')
}
