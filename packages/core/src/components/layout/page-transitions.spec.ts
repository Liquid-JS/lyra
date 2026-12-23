import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { ActivatedRouteSnapshot, provideRouter, Router, RouterOutlet, Routes } from '@angular/router'

import {
    nbPageNavigation,
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutDirection,
    NbLayoutDirectionService,
    NbLayoutFooterComponent,
    NbLayoutHeaderComponent,
    NbPageTransitionsConfig,
    provideNbTheme,
    withNbPageTransitions
} from '@liquid-js/lyr-core'

@Component({ template: '<p class="page">Page</p>' })
class PageComponent {}

@Component({
    template: `
        <div class="nb-theme-default">
            <nb-layout>
                <nb-layout-header fixed>Acme</nb-layout-header>
                <nb-layout-column><router-outlet /></nb-layout-column>
                <nb-layout-footer fixed>Tabs</nb-layout-footer>
            </nb-layout>
        </div>
    `,
    styleUrl: './page-transitions.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbLayoutFooterComponent, RouterOutlet]
})
class ShellComponent {}

const routes: Routes = [
    { path: 'projects', component: PageComponent },
    { path: 'projects/:id', component: PageComponent },
    { path: 'calendar', component: PageComponent }
]

/** The router's state for a URL, as its view transitions get it. */
async function snapshot(url: string): Promise<ActivatedRouteSnapshot> {
    const router = TestBed.inject(Router)
    await router.navigateByUrl(url)
    return router.routerState.snapshot.root
}

describe('nbPageNavigation', () => {
    it('should go forward under the path, back above it, and switch between sections', async () => {
        TestBed.configureTestingModule({ providers: [provideRouter([{ path: '', component: PageComponent }, ...routes])] })
        const projects = await snapshot('/projects')
        const project = await snapshot('/projects/12')
        const other = await snapshot('/projects/14')
        const calendar = await snapshot('/calendar')
        const home = await snapshot('/')
        const query = await snapshot('/projects?sort=name')

        expect(nbPageNavigation(projects, project)).toBe('forward')
        expect(nbPageNavigation(project, projects)).toBe('back')
        expect(nbPageNavigation(project, other)).toBe('switch')
        expect(nbPageNavigation(projects, calendar)).toBe('switch')
        expect(nbPageNavigation(project, calendar)).toBe('switch')
        // The home page is a section of its own, though every path is under it.
        expect(nbPageNavigation(home, projects)).toBe('switch')
        expect(nbPageNavigation(projects, query)).toBe('none')
    })
})

describe('withNbPageTransitions', () => {
    const root = document.documentElement

    afterEach(() => {
        vi.restoreAllMocks()
    })

    async function setup(config: NbPageTransitionsConfig = {}) {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter(routes, withNbPageTransitions(config))] })
        const fixture = TestBed.createComponent(ShellComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.autoDetectChanges()
        await TestBed.inject(Router).navigateByUrl('/projects')
        await fixture.whenStable()
        return fixture
    }

    /** Navigates, and gives the page's animations once the transition plays, with the root's classes then. */
    async function navigate(url: string) {
        const earlier = new Set(document.getAnimations())
        // The root's classes while the navigation goes on, which an instant transition takes off before a frame passes.
        const seen = new Set<string>()
        const observer = new MutationObserver(() => root.classList.forEach((name) => seen.add(name)))
        observer.observe(root, { attributeFilter: ['class'] })
        const animations = new Promise<{ classes: string, frames: Record<string, Keyframe[]>, pageOverflow: string }>((resolve) => {
            const watch = () => {
                const frames: Record<string, Keyframe[]> = {}
                for (const animation of document.getAnimations().filter((one) => !earlier.has(one))) {
                    const effect = animation.effect as KeyframeEffect | null
                    if (effect?.pseudoElement?.endsWith('(nb-page)')) {
                        frames[effect.pseudoElement] = effect.getKeyframes()
                    }
                }
                if (Object.keys(frames).length || !root.className.includes('nb-page-transition')) {
                    root.classList.forEach((name) => seen.add(name))
                    // Whether the moving page stays in its columns' box, rather than drawing over a sidebar.
                    const pageOverflow = getComputedStyle(root, '::view-transition-group(nb-page)').overflow
                    resolve({ classes: [...seen].join(' '), frames, pageOverflow })
                } else {
                    requestAnimationFrame(watch)
                }
            }
            requestAnimationFrame(watch)
        })
        const done = TestBed.inject(Router).navigateByUrl(url)
        const result = await animations
        await done
        observer.disconnect()
        // The transition ends before the next navigation.
        document.getAnimations().forEach((animation) => animation.finish())
        for (let frame = 0; frame < 60 && root.className.includes('nb-page-transition'); frame++) {
            await new Promise((resolve) => requestAnimationFrame(resolve))
        }
        return result
    }

    it('should slide a page under the current one in from the end, and back out as the app goes up', async () => {
        const fixture = await setup()

        const forward = await navigate('/projects/12')
        expect(forward.classes).toContain('nb-page-transition')
        expect(forward.classes).not.toContain('nb-page-transition-back')
        expect(forward.frames['::view-transition-new(nb-page)']?.[0]?.['transform']).toBe('translateX(calc(100%))')
        expect(forward.frames['::view-transition-old(nb-page)']?.[1]?.['transform']).toContain('translateX(calc(-30%))')
        expect(forward.pageOverflow).toBe('clip')

        const back = await navigate('/projects')
        expect(back.classes).toContain('nb-page-transition-back')
        expect(back.frames['::view-transition-old(nb-page)']?.[1]?.['transform']).toContain('translateX(calc(100%))')
        expect(back.frames['::view-transition-new(nb-page)']?.[0]?.['transform']).toBe('translateX(calc(-30%))')
        fixture.nativeElement.remove()
    })

    it('should mirror the slide in a right-to-left page', async () => {
        const fixture = await setup()
        TestBed.inject(NbLayoutDirectionService).setDirection(NbLayoutDirection.RTL)

        const forward = await navigate('/projects/12')
        expect(forward.frames['::view-transition-new(nb-page)']?.[0]?.['transform']).toBe('translateX(calc(-100%))')
        fixture.nativeElement.remove()
    })

    it('should keep the page named for the browser once a transition has played, so Safari paints it after', async () => {
        const fixture = await setup()
        const columns = () => fixture.nativeElement.querySelector('nb-layout .columns') as HTMLElement

        await navigate('/projects/12')
        expect(root.classList.contains('nb-page-transition')).toBe(false)
        expect(getComputedStyle(columns()).viewTransitionName).toBe('nb-page')
        fixture.nativeElement.remove()
    })

    it('should play the transition the config names, over the theme\'s', async () => {
        const fixture = await setup({ transition: 'zoom' })

        const forward = await navigate('/projects/12')
        expect(forward.frames['::view-transition-new(nb-page)']?.[0]).toEqual(expect.objectContaining({ transform: 'scale(0.94)', opacity: '0' }))
        fixture.nativeElement.remove()
    })

    it('should switch sections at once, or cross-fade them, and never slide', async () => {
        const fixture = await setup()
        const instant = await navigate('/calendar')
        expect(instant.frames).toEqual({})
        expect(instant.classes).toContain('nb-page-transition-instant')
        fixture.nativeElement.remove()

        TestBed.resetTestingModule()
        const fading = await setup({ switch: 'fade' })
        const fade = await navigate('/calendar')
        expect(fade.frames['::view-transition-new(nb-page)']?.[0]).toEqual(expect.objectContaining({ opacity: '0' }))
        expect(fade.frames['::view-transition-new(nb-page)']?.[0]?.['transform']).toBeUndefined()
        fading.nativeElement.remove()
    })

    it('should change pages at once with reduced motion', async () => {
        const matchMedia = window.matchMedia.bind(window)
        vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
            query.includes('prefers-reduced-motion') ? ({ matches: true } as MediaQueryList) : matchMedia(query)
        )
        const fixture = await setup()

        const forward = await navigate('/projects/12')
        expect(forward.frames).toEqual({})
        expect(forward.classes).toContain('nb-page-transition-instant')
        fixture.nativeElement.remove()
    })

    /** Collects the promise rejections nothing handles while `run` goes on, and a little after. */
    async function unhandledRejections(run: () => Promise<unknown>): Promise<unknown[]> {
        const reasons = new Array<unknown>()
        const collect = (event: PromiseRejectionEvent) => {
            reasons.push(event.reason)
            event.preventDefault()
        }
        window.addEventListener('unhandledrejection', collect)
        try {
            await run()
            for (let frame = 0; frame < 60 && root.className.includes('nb-page-transition'); frame++) {
                document.getAnimations().forEach((animation) => animation.finish())
                await new Promise((resolve) => requestAnimationFrame(resolve))
            }
            await new Promise((resolve) => setTimeout(resolve, 50))
        } finally {
            window.removeEventListener('unhandledrejection', collect)
        }
        return reasons
    }

    it('should leave no unhandled rejection when a navigation follows before the transition plays', async () => {
        // The router logs the skipped transition itself, in development.
        vi.spyOn(console, 'error').mockImplementation(() => undefined)
        const fixture = await setup()
        const router = TestBed.inject(Router)

        const reasons = await unhandledRejections(async () => {
            const first = router.navigateByUrl('/projects/12')
            await new Promise((resolve) => setTimeout(resolve))
            await Promise.all([first, router.navigateByUrl('/calendar')])
        })
        expect(reasons).toEqual([])
        expect(root.className).not.toContain('nb-page-transition')
        fixture.nativeElement.remove()
    })

    it('should leave no unhandled rejection when the browser gives up on a transition', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined)
        const fixture = await setup()
        const router = TestBed.inject(Router)
        // As where the page's update times out: every promise of the transition rejects.
        vi.spyOn(document, 'startViewTransition').mockImplementation((update) => {
            const reason = new DOMException('Transition was aborted because of timeout in DOM update', 'TimeoutError')
            const updateCallbackDone = Promise.resolve()
                .then(() => (typeof update === 'function' ? update() : update?.update?.()))
                .then(() => Promise.reject(reason))
            return { ready: Promise.reject(reason), finished: updateCallbackDone, updateCallbackDone, skipTransition: () => undefined } as unknown as ViewTransition
        })

        const reasons = await unhandledRejections(async () => {
            await router.navigateByUrl('/projects/12')
            await router.navigateByUrl('/calendar')
        })
        expect(reasons).toEqual([])
        expect(root.className).not.toContain('nb-page-transition')
        fixture.nativeElement.remove()
    })

    it('should give the layout\'s columns its background, so a moving page isn\'t see-through', async () => {
        const fixture = await setup()
        const element: HTMLElement = fixture.nativeElement
        const background = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).backgroundColor

        expect(background('nb-layout-column')).not.toBe('rgba(0, 0, 0, 0)')
        expect(background('nb-layout-column')).toBe(background('nb-layout .layout'))
        fixture.nativeElement.remove()
    })
})
