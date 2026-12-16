import { Component, computed, OnDestroy, signal, TemplateRef, viewChild } from '@angular/core'
import {
    NbButtonComponent,
    NbButtonGroupComponent,
    NbButtonToggleDirective,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbOverlayContent,
    NbPopoverDirective,
    NbPosition,
    NbTabComponent,
    NbTabsetComponent,
    NbToggleComponent,
    NbTrigger
} from '@liquid-js/lyr-core'

import { PopoverListComponent, PopoverTabsComponent } from './components/dynamic.components'

type ContentKind = 'list-component' | 'tabs-component' | 'list-template' | 'tabs-template' | 'string'

const CONTENT_KINDS: ContentKind[] = ['list-component', 'tabs-component', 'list-template', 'tabs-template', 'string']

/** A popover's content, trigger and placement, each changed while it's on the page: its button shows the latest. */
@Component({
    selector: 'nb-popover-dynamic',
    templateUrl: './popover-dynamic.component.html',
    styleUrls: ['./popover-dynamic.scss'],
    imports: [
        NbButtonComponent,
        NbButtonGroupComponent,
        NbButtonToggleDirective,
        NbPopoverDirective,
        NbToggleComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbTabsetComponent,
        NbTabComponent,
        NbListComponent,
        NbListItemComponent
    ]
})
export class PopoverDynamicComponent implements OnDestroy {
    private readonly templateTabs = viewChild.required<TemplateRef<unknown>>('tabs')
    private readonly templateList = viewChild.required<TemplateRef<unknown>>('list')

    readonly contentKind = signal<ContentKind>('list-component')
    readonly trigger = signal<NbTrigger | `${NbTrigger}`>(NbTrigger.CLICK)
    readonly placement = signal<NbPosition | `${NbPosition}`>(NbPosition.BOTTOM)
    readonly interval = signal<ReturnType<typeof setInterval> | undefined>(undefined)

    readonly content = computed((): NbOverlayContent => {
        switch (this.contentKind()) {
            case 'list-component':
                return PopoverListComponent
            case 'tabs-component':
                return PopoverTabsComponent
            case 'list-template':
                return this.templateList()
            case 'tabs-template':
                return this.templateTabs()
            case 'string':
                return 'From a string'
        }
    })

    startRuntimeChange() {
        if (!this.interval()) {
            this.interval.set(setInterval(() => {
                const others = CONTENT_KINDS.filter((kind) => kind !== this.contentKind())
                this.contentKind.set(others[Math.floor(Math.random() * others.length)])
            }, 2000))
        }
    }

    stopRuntimeChange() {
        clearInterval(this.interval())
        this.interval.set(undefined)
    }

    ngOnDestroy() {
        this.stopRuntimeChange()
    }
}
