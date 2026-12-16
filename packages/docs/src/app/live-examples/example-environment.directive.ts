import {
    DestroyRef,
    Directive,
    EnvironmentInjector,
    EnvironmentProviders,
    OnInit,
    Provider,
    TemplateRef,
    ViewContainerRef,
    createEnvironmentInjector,
    inject,
    input
} from '@angular/core'
import {
    nbAdaptedOverlayProviders,
    NbOverlayContainerAdapter,
    NbOverlayHosts,
    NbOverlayService,
    NbPositionBuilderService,
    provideNbDialog,
    provideNbToastr,
    provideNbWindow
} from '@liquid-js/lyr-core'
import { provideBlockedNavigation } from './example-router'
import { NgdExampleOverlayService } from './example-overlays'
import { NGD_EXAMPLE_HOST } from './example-theme'

/**
 * Shows examples in a docs page as an app of their own would: with the providers their routes give them, and their
 * overlays in the element around them, so they take its theme rather than the page's; dialogs, windows and toasts in
 * the example itself (see `NgdExampleOverlayService`). Their links don't navigate, as none has a page to show where
 * they lead; an example with routes of its own has a router of its own (see `NgdExampleRouterDirective`).
 *
 * ```html
 * <ng-container *ngdExampleEnvironment="providers; host: element"><nb-select-showcase /></ng-container>
 * ```
 */
@Directive({ selector: '[ngdExampleEnvironment]' })
export class NgdExampleEnvironmentDirective implements OnInit {
    readonly ngdExampleEnvironment = input.required<Array<Provider | EnvironmentProviders>>()
    readonly ngdExampleEnvironmentHost = input.required<HTMLElement>()
    private readonly template = inject(TemplateRef)
    private readonly container = inject(ViewContainerRef)
    private readonly environment = inject(EnvironmentInjector)
    private readonly destroyRef = inject(DestroyRef)

    ngOnInit() {
        const host = this.ngdExampleEnvironmentHost()
        const injector = createEnvironmentInjector(
            [
                { provide: NGD_EXAMPLE_HOST, useValue: host },
                NbOverlayHosts,
                NbOverlayContainerAdapter,
                nbAdaptedOverlayProviders(),
                NbPositionBuilderService,
                { provide: NbOverlayService, useClass: NgdExampleOverlayService },
                provideNbDialog(),
                provideNbWindow(),
                provideNbToastr(),
                provideBlockedNavigation(),
                ...this.ngdExampleEnvironment()
            ],
            this.environment,
            'docs example'
        )
        injector.get(NbOverlayHosts).add(host)
        this.container.createEmbeddedView(this.template, {}, { injector })
        // A plain link, which no router handles, doesn't leave the page either; one opening a tab of its own does.
        const blockLinks = (event: MouseEvent) => {
            const link = event.target instanceof Element ? event.target.closest('a[href]') : null
            if (link && !event.defaultPrevented && link.getAttribute('target') !== '_blank') {
                event.preventDefault()
            }
        }
        host.addEventListener('click', blockLinks)
        this.destroyRef.onDestroy(() => host.removeEventListener('click', blockLinks))
    }
}
