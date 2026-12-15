import {
    Directive,
    EnvironmentInjector,
    OnDestroy,
    OnInit,
    Provider,
    TemplateRef,
    Type,
    ViewContainerRef,
    createEnvironmentInjector,
    inject,
    input
} from '@angular/core'
import { LocationChangeListener, LocationStrategy } from '@angular/common'
import { ROUTES, Router, Routes, ɵROUTER_PROVIDERS } from '@angular/router'

/**
 * A router that doesn't navigate: everything else, e.g. a link's address and whether it's active, is the app's. The
 * docs' examples are given it, as none has a page to show where its links lead.
 */
const withoutNavigation = (router: Router): Router =>
    new Proxy(router, {
        get: (target, key) => {
            if (key === 'navigate' || key === 'navigateByUrl') {
                return () => Promise.resolve(false)
            }
            const value: unknown = Reflect.get(target, key, target)
            return typeof value === 'function' ? (value as (...args: unknown[]) => unknown).bind(target) : value
        }
    })

/** The app's router, for an example: its links keep their addresses and states, but don't navigate. */
export function provideBlockedNavigation(): Provider {
    return { provide: Router, useFactory: () => withoutNavigation(inject(Router, { skipSelf: true })) }
}

/**
 * The routes with the components given, by the paths from the routes to theirs, e.g. `tabs.component/tab1`, in place
 * of those they load: a docs page bundles its examples' components, so its examples show as it hydrates.
 *
 * ```ts
 * withComponents(TABSET_ROUTES, { 'tabs.component': TabsComponent, 'tabs.component/tab1': TabOneComponent })
 * ```
 */
export function withComponents(routes: Routes, components: Readonly<Record<string, Type<unknown>>>, parent?: string): Routes {
    return routes.map((route) => {
        const path = parent === undefined ? (route.path ?? '') : `${parent}/${route.path ?? ''}`
        const component = components[path]
        const children = route.children && withComponents(route.children, components, path)
        const { loadComponent: _loadComponent, ...eager } = route
        return { ...(component ? { ...eager, component } : route), ...(children ? { children } : {}) }
    })
}

/** An address that only an example's router knows: it starts where the example does, and keeps its history. */
class NgdMemoryLocationStrategy extends LocationStrategy {
    private readonly entries: Array<{ url: string, state: unknown }>
    private index = 0
    private readonly listeners = new Array<LocationChangeListener>()

    constructor(url: string) {
        super()
        this.entries = [{ url, state: null }]
    }

    path() {
        return this.entries[this.index].url
    }

    prepareExternalUrl(internal: string) {
        return internal
    }

    getState() {
        return this.entries[this.index].state
    }

    pushState(state: unknown, _title: string, url: string, queryParams: string) {
        this.entries.splice(this.index + 1, Infinity, { url: queryParams ? `${url}?${queryParams}` : url, state })
        this.index++
    }

    replaceState(state: unknown, _title: string, url: string, queryParams: string) {
        this.entries[this.index] = { url: queryParams ? `${url}?${queryParams}` : url, state }
    }

    forward() {
        this.historyGo(1)
    }

    back() {
        this.historyGo(-1)
    }

    override historyGo(relativePosition = 0) {
        const index = this.index + relativePosition
        if (relativePosition && index >= 0 && index < this.entries.length) {
            this.index = index
            for (const listener of this.listeners) {
                listener({ type: 'popstate', state: this.getState() })
            }
        }
    }

    onPopState(fn: LocationChangeListener) {
        this.listeners.push(fn)
    }

    getBaseHref() {
        return ''
    }
}

/**
 * The classes of the router's own services, which aren't exported: an example's router needs its own, as each is the
 * router's state rather than the app's.
 */
function routerServices(router: Router): Provider[] {
    const own = router as unknown as Partial<Record<'navigationTransitions' | 'stateManager', object>>
    const transitions = own.navigationTransitions?.constructor as Type<unknown> | undefined
    const stateManager = own.stateManager?.constructor as Type<unknown> | undefined
    const stateManagerToken: unknown = stateManager && Object.getPrototypeOf(stateManager)
    if (!transitions || !stateManager || typeof stateManagerToken !== 'function') {
        throw new Error('Angular\'s router has changed: an example\'s router can\'t find the services it needs of its own')
    }
    return [transitions, { provide: stateManagerToken, useClass: stateManager }]
}

/**
 * Shows an example with routes of its own, e.g. a tabset of router links, with a router of its own, at an address only
 * it knows, which starts at the example's: its links lead to its routes, not the page's.
 *
 * ```html
 * <ng-container *ngdExampleRouter="routes; url: '/tabset/route-tabset-showcase.component'"><router-outlet /></ng-container>
 * ```
 */
@Directive({ selector: '[ngdExampleRouter]' })
export class NgdExampleRouterDirective implements OnInit, OnDestroy {
    /** The routes, e.g. the example's folder's under its path. */
    readonly ngdExampleRouter = input.required<Routes>()
    /** Where the example is, as the routes have it. */
    readonly ngdExampleRouterUrl = input.required<string>()

    private readonly template = inject(TemplateRef)
    private readonly container = inject(ViewContainerRef)
    private readonly environment = inject(EnvironmentInjector)
    private injector?: EnvironmentInjector

    ngOnInit() {
        const url = this.ngdExampleRouterUrl()
        const injector = createEnvironmentInjector(
            [
                ɵROUTER_PROVIDERS,
                routerServices(this.environment.get(Router)),
                { provide: LocationStrategy, useFactory: () => new NgdMemoryLocationStrategy(url) },
                { provide: ROUTES, multi: true, useValue: this.ngdExampleRouter() }
            ],
            this.environment,
            'docs example router'
        )
        this.injector = injector
        this.container.createEmbeddedView(this.template, {}, { injector })
        void injector.get(Router).navigateByUrl(url)
    }

    ngOnDestroy() {
        this.injector?.destroy()
    }
}
