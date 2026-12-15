import { Component, computed, input } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NbIconComponent } from '@liquid-js/lyr-core'
import { NgdTabs } from '../../../docs.model'

@Component({
    selector: 'ngd-page-tabs',
    styleUrls: ['./page-tabs.component.scss'],
    templateUrl: './page-tabs.component.html',
    host: { '[class.horizontal]': 'horizontal()' },
    imports: [RouterLink, NbIconComponent]
})
export class NgdPageTabsComponent {
    readonly tabs = input<NgdTabs>()

    /** The tab the page is on. */
    readonly tab = input<string>()

    readonly horizontal = input(false, { transform: (value: boolean | string) => value !== 'false' && value !== false })

    private availableTabs: Array<{
        tab: string
        title: string
        icon: string
        selected?: boolean
    }> = [
        {
            tab: 'overview',
            title: 'Overview',
            icon: 'eye-outline',
            selected: true
        },
        {
            tab: 'api',
            title: 'API',
            icon: 'settings-outline'
        },
        {
            tab: 'theme',
            title: 'Theme',
            icon: 'droplet-outline'
        },
        {
            tab: 'examples',
            title: 'Examples',
            icon: 'image-outline'
        }
    ]

    readonly items = computed(() => {
        const tabs = this.tabs() ?? {}
        return this.availableTabs
            .filter((item) => tabs[item.tab])
            .map((item) => ({ ...item, selected: item.tab === this.tab() }))
    })
}
