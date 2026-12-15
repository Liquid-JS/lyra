import { Component, OnInit, computed, effect, inject, input } from '@angular/core'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import {
    NB_WINDOW,
    NbButtonComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbCardBodyComponent,
    NbIconComponent,
    NbTocComponent
} from '@liquid-js/lyr-core'
import { NgdSeoService } from '../../@theme/services/seo.service'
import { NgdPageTabsComponent } from '../../@theme/components/page-tabs/page-tabs.component'
import { NgdPagerBlockComponent } from '../../blocks/components/pager-block/pager-block.component'
import { NGD_AREA } from '../../app.options'
import { NgdPageFrame } from '../page-data'

/** The tab a component page's route names, e.g. `api`. */
export function routeTab(): string | undefined {
    const tab: unknown = inject(ActivatedRoute).snapshot.data['tab']
    return typeof tab === 'string' ? tab : undefined
}

/**
 * A docs page's frame: a component page's heading and tabs, the page's blocks, which each page's generated component
 * (see scripts/docs/pages.ts) puts in it, the pager, and the table of contents beside them. Without a page, it says
 * there's none.
 */
@Component({
    selector: 'ngd-page',
    templateUrl: './page.component.html',
    styleUrls: ['./page.component.scss'],
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NgdPageTabsComponent,
        NgdPagerBlockComponent,
        NbTocComponent,
        NbButtonComponent,
        NbIconComponent,
        RouterLink
    ]
})
export class NgdPageComponent implements OnInit {
    private readonly window = inject(NB_WINDOW)
    private readonly router = inject(Router)
    private readonly seo = inject(NgdSeoService)
    private readonly area = inject(NGD_AREA)

    readonly frame = input<NgdPageFrame>()

    /** A component page's tab. */
    readonly tab = input<string>()

    /** A component page's tabs, each shown or not. */
    protected readonly tabs = computed(() => this.frame()?.tabs)

    /** The tab's name, which the heading reads out after the page's. */
    protected readonly tabName = computed(() => {
        const tab = this.tab()
        return tab && this.tabs()?.[tab] ? tab : ''
    })

    /** A component's page's stories and examples in the playground, which opens on the first. */
    protected readonly playgroundLink = computed(() => {
        const frame = this.frame()
        return frame?.type === 'tabs' && (this.area === 'components' || this.area === 'extras')
            ? ['/playground', this.area, ...frame.slag.split('_')]
            : undefined
    })

    constructor() {
        // The page's title, description and URL, for search engines and link previews.
        effect(() => {
            const frame = this.frame()
            if (!frame) {
                return
            }
            let title = `Lyra - ${frame.name}`
            if (frame.type === 'tabs') {
                title += ' Angular UI Component'
                const tab = this.tab()
                if (tab) {
                    title += ` - component ${tab}`
                }
            }
            this.seo.setPage({ title, description: frame.description, path: this.router.url.split(/[?#]/)[0] })
        })
    }

    ngOnInit() {
        if (this.window) {
            this.window.history.scrollRestoration = 'manual'
        }
    }
}
