import {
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

/**
 * Shows examples in a docs page as an app of their own would: with the providers their routes give them, and their
 * overlays, dialogs, windows and toasts in the element around them, so they take its theme rather than the page's.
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

    ngOnInit() {
        const injector = createEnvironmentInjector(
            [
                NbOverlayHosts,
                NbOverlayContainerAdapter,
                nbAdaptedOverlayProviders(),
                NbPositionBuilderService,
                NbOverlayService,
                provideNbDialog(),
                provideNbWindow(),
                provideNbToastr(),
                ...this.ngdExampleEnvironment()
            ],
            this.environment,
            'docs example'
        )
        injector.get(NbOverlayHosts).add(this.ngdExampleEnvironmentHost())
        this.container.createEmbeddedView(this.template, {}, { injector })
    }
}
