import { Component, computed, inject, input } from '@angular/core'
import { NgdTabbedService } from '../../../@theme/services/tabbed.service'
import { NgdPreparedComponent, NgdTabs } from '../../../docs.model'
import { NgdOverviewBlockComponent } from '../overview-block/overview-block.component'
import { NgdStylesBlockComponent } from '../styles-block/styles-block.component'
import { NgdApiBlockComponent } from '../api-block/api-block.component'
import { NgdExamplesBlockComponent } from '../examples-block/examples-block.component'

/** A component page's tab: what each of its classes has for it. */
@Component({
    selector: 'ngd-tabbed-block',
    templateUrl: './tabbed-block.component.html',
    imports: [NgdOverviewBlockComponent, NgdStylesBlockComponent, NgdApiBlockComponent, NgdExamplesBlockComponent]
})
export class NgdTabbedBlockComponent {
    private readonly tabbedService = inject(NgdTabbedService)

    readonly source = input.required<NgdPreparedComponent[]>()

    readonly tabs = input<NgdTabs>()

    /** The tab the page's route names, e.g. `api`. */
    readonly tab = input<string>()

    /** The tab, if the page has it. */
    protected readonly currentTab = computed(() => {
        const tab = this.tab()
        return tab && this.tabs()?.[tab] ? tab : undefined
    })

    hasOverview(component: NgdPreparedComponent) {
        return this.tabbedService.componentHasOverview(component)
    }

    hasExamples(component: NgdPreparedComponent) {
        return this.tabbedService.componentHasExamples(component)
    }

    hasTheme(component: NgdPreparedComponent) {
        return this.tabbedService.componentHasTheme(component)
    }

    hasAPI(component: NgdPreparedComponent) {
        return this.tabbedService.componentHasApi(component)
    }
}
