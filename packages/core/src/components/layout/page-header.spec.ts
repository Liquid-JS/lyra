import { Component, signal, Type, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter, Router, RouterOutlet } from '@angular/router'

import {
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbPageHeaderCenterDirective,
    NbPageHeaderComponent,
    NbPageHeaderEndDirective,
    NbPageHeaderOutletComponent,
    NbPageHeaderStartDirective,
    NbPageHeaderSubtitleDirective,
    NbPageHeaderTitleDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
        <nb-page-header>
            <button type="button" class="back" *nbPageHeaderStart>Back</button>
            <h1 *nbPageHeaderTitle>Projects</h1>
            <p *nbPageHeaderSubtitle>{{ count() }} projects</p>
            <button type="button" class="add" *nbPageHeaderEnd (click)="added.set(true)">Add</button>
        </nb-page-header>
        <p class="projects">The projects.</p>
        <router-outlet />
    `,
    imports: [NbPageHeaderComponent, NbPageHeaderStartDirective, NbPageHeaderTitleDirective, NbPageHeaderSubtitleDirective, NbPageHeaderEndDirective, RouterOutlet]
})
class ProjectsPageComponent {
    readonly added = signal(false)
    readonly count = signal(3)
}

@Component({
    template: `
        <nb-page-header>
            <h1 *nbPageHeaderTitle>Edit project</h1>
        </nb-page-header>
    `,
    imports: [NbPageHeaderComponent, NbPageHeaderTitleDirective]
})
class EditPageComponent {}

@Component({
    template: `
        <nb-layout>
            @if (withOutlet()) {
                <nb-layout-header>
                    <span class="brand">Acme</span>
                    <nb-page-header-outlet />
                </nb-layout-header>
            }
            <nb-layout-column>
                <router-outlet />
            </nb-layout-column>
        </nb-layout>
    `,
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbPageHeaderOutletComponent, RouterOutlet]
})
class ShellComponent {
    readonly withOutlet = signal(true)
}

@Component({
    template: `
        <div class="nb-theme-default">
            <nb-page-header class="title-only">
                <h1 *nbPageHeaderTitle>Edit project</h1>
            </nb-page-header>
            <nb-page-header class="all-parts">
                <button type="button" *nbPageHeaderStart>Back</button>
                <h1 *nbPageHeaderTitle>Projects</h1>
                <button type="button" *nbPageHeaderEnd>Add</button>
            </nb-page-header>
        </div>
    `,
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbPageHeaderComponent, NbPageHeaderStartDirective, NbPageHeaderTitleDirective, NbPageHeaderEndDirective]
})
class GapsHostComponent {}

@Component({
    template: `
        <div class="nb-theme-default" style="--page-header-title-text-align: center; width: 40rem">
            <nb-page-header class="in-page">
                <button type="button" style="width: 8rem" *nbPageHeaderStart>Back to projects</button>
                <h1 *nbPageHeaderTitle>Edit</h1>
            </nb-page-header>
            <nb-page-header class="end-only">
                <h1 *nbPageHeaderTitle>Edit</h1>
                <button type="button" style="width: 5rem" *nbPageHeaderEnd>Save</button>
            </nb-page-header>
            <nb-page-header class="long">
                <button type="button" style="width: 8rem" *nbPageHeaderStart>Back to projects</button>
                <h1 *nbPageHeaderTitle>A title much too long to fit in the bar beside the button at its start, cut short</h1>
                <button type="button" style="width: 5rem" *nbPageHeaderEnd>Save</button>
            </nb-page-header>
        </div>
    `,
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbPageHeaderComponent, NbPageHeaderStartDirective, NbPageHeaderTitleDirective, NbPageHeaderEndDirective]
})
class CentredHostComponent {}

@Component({
    template: `
        <div class="nb-theme-default" style="--page-header-title-text-align: center">
            <nb-layout>
                <nb-layout-header>
                    <nb-page-header-outlet />
                </nb-layout-header>
                <nb-layout-column>
                    <nb-page-header>
                        <button type="button" style="width: 8rem" *nbPageHeaderStart>Back to projects</button>
                        <h1 *nbPageHeaderTitle>Edit</h1>
                    </nb-page-header>
                </nb-layout-column>
            </nb-layout>
        </div>
    `,
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbLayoutColumnComponent,
        NbPageHeaderOutletComponent,
        NbPageHeaderComponent,
        NbPageHeaderStartDirective,
        NbPageHeaderTitleDirective
    ]
})
class CentredOutletHostComponent {}

@Component({
    template: `
        <div class="nb-theme-default" style="width: 30rem" [style]="variables">
            <nb-page-header class="start">
                <button type="button" *nbPageHeaderStart>Back</button>
                <h1 *nbPageHeaderTitle>Inbox</h1>
                <p *nbPageHeaderSubtitle>12 unread</p>
            </nb-page-header>
            <nb-page-header class="long">
                <h1 *nbPageHeaderTitle>A title much too long to fit in the bar on its one line, which is cut short</h1>
                <span *nbPageHeaderSubtitle>A subtitle much too long to fit in the bar on its one line, cut short too</span>
            </nb-page-header>
            <div style="--page-header-title-text-align: center">
                <nb-page-header class="centred">
                    <button type="button" style="width: 8rem" *nbPageHeaderStart>Back to projects</button>
                    <h1 *nbPageHeaderTitle>Edit</h1>
                    <p *nbPageHeaderSubtitle>Saved just now</p>
                </nb-page-header>
            </div>
        </div>
    `,
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbPageHeaderComponent, NbPageHeaderStartDirective, NbPageHeaderTitleDirective, NbPageHeaderSubtitleDirective]
})
class SubtitleHostComponent {
    // Values of their own, so the spec tells them from the theme's.
    readonly variables = [
        '--page-header-subtitle-text-color: rgb(1, 2, 3)',
        '--page-header-subtitle-text-font-family: monospace',
        '--page-header-subtitle-text-font-size: 11px',
        '--page-header-subtitle-text-font-weight: 500',
        '--page-header-subtitle-text-line-height: 15px'
    ].join('; ')
}

@Component({
    template: `
        <div class="nb-theme-default" style="width: 30rem; --page-header-title-text-font-size: 17px; --page-header-title-text-line-height: 22px">
            <nb-page-header class="plain"><h1 *nbPageHeaderTitle>Inbox</h1></nb-page-header>
            <nb-page-header class="own">
                <h1 class="large" *nbPageHeaderTitle>Inbox</h1>
            </nb-page-header>
        </div>
    `,
    styles: '.large { --page-header-title-text-font-size: 30px; --page-header-title-text-font-weight: 300; --page-header-title-text-line-height: 36px; }',
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbPageHeaderComponent, NbPageHeaderTitleDirective]
})
class HeadingHostComponent {}

@Component({
    template: `
        <div class="nb-theme-default" style="width: 40rem">
            <nb-page-header class="at-start">
                <h1 *nbPageHeaderTitle>Album</h1>
                <p *nbPageHeaderSubtitle>48 photos</p>
                <div style="width: 10rem; height: 2rem" *nbPageHeaderCenter>Photos | Albums</div>
                <button type="button" style="width: 3rem" *nbPageHeaderEnd>Search</button>
            </nb-page-header>
            <nb-page-header class="long">
                <h1 *nbPageHeaderTitle>A title much too long to fit beside the switcher in the middle, which is cut short</h1>
                <div style="width: 10rem; height: 2rem" *nbPageHeaderCenter>Photos | Albums</div>
                <button type="button" style="width: 3rem" *nbPageHeaderEnd>Search</button>
            </nb-page-header>
            <nb-page-header class="wide-end">
                <h1 *nbPageHeaderTitle>Album</h1>
                <div style="width: 10rem; height: 2rem" *nbPageHeaderCenter>Photos | Albums</div>
                <div style="width: 16rem" *nbPageHeaderEnd>Search, share and more</div>
            </nb-page-header>
            <div style="--page-header-title-text-align: center">
                <nb-page-header class="centred">
                    <button type="button" style="width: 8rem" *nbPageHeaderStart>Back to projects</button>
                    <h1 *nbPageHeaderTitle>Album</h1>
                    <p *nbPageHeaderSubtitle>48 photos</p>
                    <div style="width: 10rem; height: 2rem" *nbPageHeaderCenter>Photos | Albums</div>
                </nb-page-header>
            </div>
        </div>
    `,
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbPageHeaderComponent,
        NbPageHeaderStartDirective,
        NbPageHeaderTitleDirective,
        NbPageHeaderSubtitleDirective,
        NbPageHeaderCenterDirective,
        NbPageHeaderEndDirective
    ]
})
class CenterHostComponent {}

@Component({
    template: `
        <div class="nb-theme-default" style="width: 40rem">
            <nb-layout>
                <nb-layout-header>
                    <nb-page-header-outlet />
                </nb-layout-header>
                <nb-layout-column>
                    <nb-page-header>
                        <h1 *nbPageHeaderTitle>Album</h1>
                        @if (center()) {
                            <div class="switcher" style="width: 10rem; height: 2rem" *nbPageHeaderCenter>Photos | Albums</div>
                        }
                    </nb-page-header>
                </nb-layout-column>
            </nb-layout>
        </div>
    `,
    styleUrl: './page-header.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbLayoutComponent,
        NbLayoutHeaderComponent,
        NbLayoutColumnComponent,
        NbPageHeaderOutletComponent,
        NbPageHeaderComponent,
        NbPageHeaderTitleDirective,
        NbPageHeaderCenterDirective
    ]
})
class CenterOutletHostComponent {
    readonly center = signal(true)
}

describe('NbPageHeaderComponent', () => {
    const text = (element: Element | null | undefined) => element?.textContent?.replace(/\s+/g, ' ').trim()

    async function setup(withOutlet: boolean) {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideRouter([{ path: 'projects', component: ProjectsPageComponent, children: [{ path: 'edit', component: EditPageComponent }] }])
            ]
        })
        const fixture = TestBed.createComponent(ShellComponent)
        fixture.componentInstance.withOutlet.set(withOutlet)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl('/projects')
        await fixture.whenStable()
        fixture.detectChanges()
        return { fixture, element: fixture.nativeElement as HTMLElement }
    }

    it('should show the page\'s start, title and end in the layout header\'s outlet, with the page\'s bindings', async () => {
        const { fixture, element } = await setup(true)
        const outlet = element.querySelector('nb-layout-header nb-page-header-outlet')

        expect(text(outlet?.querySelector('.page-header-start'))).toBe('Back')
        expect(text(outlet?.querySelector('.page-header-title h1'))).toBe('Projects')
        expect(text(outlet?.querySelector('.page-header-title > .page-header-subtitle'))).toBe('3 projects')
        expect(text(outlet?.querySelector('.page-header-end'))).toBe('Add')
        // Nothing of it in the page.
        expect(element.querySelector('nb-layout-column nb-page-header')?.children.length).toBe(0)

        // The subtitle keeps the page's bindings too.
        const page = fixture.debugElement.query((debug) => debug.componentInstance instanceof ProjectsPageComponent)
        ;(page.componentInstance as ProjectsPageComponent).count.set(4)
        fixture.detectChanges()
        expect(text(outlet?.querySelector('.page-header-subtitle'))).toBe('4 projects')

        outlet?.querySelector<HTMLButtonElement>('.add')?.click()
        expect((page.componentInstance as ProjectsPageComponent).added()).toBe(true)
    })

    it('should let a child route\'s header take the outlet over, and give it back as the child goes', async () => {
        const { fixture, element } = await setup(true)
        const title = () => text(element.querySelector('nb-page-header-outlet .page-header-title'))
        const router = TestBed.inject(Router)

        await router.navigateByUrl('/projects/edit')
        await fixture.whenStable()
        fixture.detectChanges()
        // Its title alone, without the parent's subtitle.
        expect(title()).toBe('Edit project')
        expect(element.querySelector('nb-page-header-outlet .page-header-subtitle')).toBeNull()
        expect(text(element.querySelector('nb-page-header-outlet .page-header-start'))).toBe('')

        await router.navigateByUrl('/projects')
        await fixture.whenStable()
        fixture.detectChanges()
        expect(text(element.querySelector('nb-page-header-outlet .page-header-title h1'))).toBe('Projects')
        expect(text(element.querySelector('nb-page-header-outlet .page-header-subtitle'))).toBe('3 projects')
    })

    it('should be a bar at the top of the page where the layout has no outlet', async () => {
        const { element } = await setup(false)
        const header = element.querySelector('nb-layout-column nb-page-header')

        expect(text(header?.querySelector('.page-header-title h1'))).toBe('Projects')
        expect(text(header?.querySelector('.page-header-title > .page-header-subtitle'))).toBe('3 projects')
        expect(text(header?.querySelector('.page-header-end'))).toBe('Add')
        expect(header?.compareDocumentPosition(element.querySelector('.projects') as Node)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    })

    it('should leave out the gap beside a part with nothing in it', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(GapsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const box = (selector: string) => (fixture.nativeElement.querySelector(selector) as HTMLElement).getBoundingClientRect()
        // page-header-gap, 0.5rem.
        const gap = 8

        expect(box('.title-only .page-header-title').left).toBe(box('.title-only').left)
        expect(box('.title-only .page-header-title').right).toBe(box('.title-only').right)
        expect(box('.all-parts .page-header-title').left - box('.all-parts .page-header-start').right).toBe(gap)
        expect(box('.all-parts .page-header-end').left - box('.all-parts .page-header-title').right).toBe(gap)
        fixture.destroy()
    })
    // The middle of the title's text, as the bar shows it.
    function textCentre(title: Element) {
        const range = document.createRange()
        range.selectNodeContents(title)
        const box = range.getBoundingClientRect()
        return box.left + box.width / 2
    }

    function barCentre(bar: Element) {
        const box = bar.getBoundingClientRect()
        return box.left + box.width / 2
    }

    it('should centre a centred title on the bar with something at only one of its ends', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(CentredHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const bar = (name: string) => fixture.nativeElement.querySelector(`nb-page-header.${name}`) as HTMLElement

        for (const name of ['in-page', 'end-only']) {
            expect(textCentre(bar(name).querySelector('h1') as Element), name).toBeCloseTo(barCentre(bar(name)), 0)
        }
        expect((bar('end-only').querySelector('.page-header-end button') as HTMLElement).getBoundingClientRect().right)
            .toBeCloseTo(bar('end-only').getBoundingClientRect().right, 0)

        // A title too long for the room between the ends takes what's left, cut short.
        const long = bar('long').querySelector('h1') as HTMLElement
        expect(long.scrollWidth).toBeGreaterThan(long.clientWidth)
        expect(long.getBoundingClientRect().left).toBeGreaterThanOrEqual((bar('long').querySelector('.page-header-start') as HTMLElement).getBoundingClientRect().right)
        expect(long.getBoundingClientRect().right).toBeLessThanOrEqual((bar('long').querySelector('.page-header-end') as HTMLElement).getBoundingClientRect().left)
        fixture.destroy()
    })

    it('should centre a centred title on the bar in the layout header\'s outlet', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
        const fixture = TestBed.createComponent(CentredOutletHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()

        const outlet = fixture.nativeElement.querySelector('nb-page-header-outlet') as HTMLElement
        const title = outlet.querySelector('.page-header-title h1') as Element
        expect(title.textContent).toBe('Edit')
        expect(textCentre(title)).toBeCloseTo(barCentre(outlet), 0)
        fixture.destroy()
    })

    it('should keep a start-aligned title beside the start by default', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(GapsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()

        const header = fixture.nativeElement.querySelector('.all-parts') as HTMLElement
        expect(getComputedStyle(header).gridTemplateColumns.split(' ').length).toBe(3)
        expect(textCentre(header.querySelector('h1') as Element)).toBeLessThan(barCentre(header) - 50)
        fixture.destroy()
    })

    it('should show the subtitle under the title, aligned as it is, in its own type, cut short on one line', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(SubtitleHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const bar = (name: string) => fixture.nativeElement.querySelector(`nb-page-header.${name}`) as HTMLElement
        const subtitle = (name: string) => bar(name).querySelector('.page-header-subtitle') as HTMLElement

        const title = bar('start').querySelector('h1') as HTMLElement
        expect(subtitle('start').getBoundingClientRect().top).toBeGreaterThanOrEqual(title.getBoundingClientRect().bottom - 0.5)
        expect(subtitle('start').getBoundingClientRect().left).toBe(title.getBoundingClientRect().left)
        const style = getComputedStyle(subtitle('start'))
        expect(style.color).toBe('rgb(1, 2, 3)')
        expect(style.fontFamily).toBe('monospace')
        expect(style.fontSize).toBe('11px')
        expect(style.fontWeight).toBe('500')
        expect(style.lineHeight).toBe('15px')
        // A paragraph in it takes its type, without its margins.
        const paragraph = getComputedStyle(subtitle('start').querySelector('p') as Element)
        expect(paragraph.fontSize).toBe('11px')
        expect(paragraph.marginTop).toBe('0px')
        // The title keeps its own.
        expect(getComputedStyle(title).fontSize).not.toBe('11px')

        // Both cut short, each on one line.
        const long = bar('long').querySelector('h1') as HTMLElement
        expect(long.scrollWidth).toBeGreaterThan(long.clientWidth)
        expect(subtitle('long').scrollWidth).toBeGreaterThan(subtitle('long').clientWidth)
        expect(subtitle('long').getBoundingClientRect().height).toBe(15)

        // Centred as the title is.
        const centred = bar('centred')
        expect(textCentre(subtitle('centred'))).toBeCloseTo(barCentre(centred), 0)
        expect(textCentre(centred.querySelector('h1') as Element)).toBeCloseTo(barCentre(centred), 0)
        fixture.destroy()
    })

    it('should give a heading in the title the title\'s type, and take the title\'s variables set on the heading', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(HeadingHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const heading = (name: string) => getComputedStyle(fixture.nativeElement.querySelector(`nb-page-header.${name} h1`) as Element)

        expect(heading('plain').fontSize).toBe('17px')
        expect(heading('plain').lineHeight).toBe('22px')
        expect(heading('plain').marginTop).toBe('0px')
        expect(heading('own').fontSize).toBe('30px')
        expect(heading('own').fontWeight).toBe('300')
        expect(heading('own').lineHeight).toBe('36px')
        fixture.destroy()
    })

    it('should leave the subtitle out of a page header without one', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(GapsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        expect(fixture.nativeElement.querySelector('.page-header-subtitle')).toBeNull()
        fixture.destroy()
    })

    describe('centre', () => {
        async function create<T>(type: Type<T>) {
            TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([])] })
            const fixture = TestBed.createComponent(type)
            document.body.appendChild(fixture.nativeElement)
            fixture.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            return fixture
        }

        const middle = (element: Element) => barCentre(element)

        it('should centre the centre part on the bar, the title at the start and the end at the end', async () => {
            const fixture = await create(CenterHostComponent)
            const bar = fixture.nativeElement.querySelector('nb-page-header.at-start') as HTMLElement
            const center = bar.querySelector('.page-header-center') as HTMLElement
            const title = bar.querySelector('.page-header-title') as HTMLElement
            const end = bar.querySelector('.page-header-end button') as HTMLElement

            expect(Math.abs(middle(center) - middle(bar))).toBeLessThanOrEqual(1)
            expect(title.getBoundingClientRect().left).toBeCloseTo(bar.getBoundingClientRect().left, 0)
            expect(textCentre(title.querySelector('h1') as Element)).toBeLessThan(middle(center))
            expect(end.getBoundingClientRect().right).toBeCloseTo(bar.getBoundingClientRect().right, 0)
            // The gap either side of it.
            expect(center.getBoundingClientRect().left - title.getBoundingClientRect().right).toBeGreaterThanOrEqual(8)
            fixture.destroy()
        })

        it('should cut a long title short and keep the centre part in the middle', async () => {
            const fixture = await create(CenterHostComponent)
            const bar = fixture.nativeElement.querySelector('nb-page-header.long') as HTMLElement
            const center = bar.querySelector('.page-header-center') as HTMLElement
            const heading = bar.querySelector('h1') as HTMLElement

            expect(heading.scrollWidth).toBeGreaterThan(heading.clientWidth)
            expect(heading.getBoundingClientRect().right).toBeLessThanOrEqual(center.getBoundingClientRect().left)
            expect(Math.abs(middle(center) - middle(bar))).toBeLessThanOrEqual(1)
            fixture.destroy()
        })

        it('should give way to an end that needs more room than its half', async () => {
            const fixture = await create(CenterHostComponent)
            const bar = fixture.nativeElement.querySelector('nb-page-header.wide-end') as HTMLElement
            const center = bar.querySelector('.page-header-center') as HTMLElement
            const end = bar.querySelector('.page-header-end') as HTMLElement

            expect(middle(center)).toBeLessThan(middle(bar))
            expect(center.getBoundingClientRect().right).toBeLessThanOrEqual(end.getBoundingClientRect().left)
            expect((end.firstElementChild as HTMLElement).getBoundingClientRect().right).toBeCloseTo(bar.getBoundingClientRect().right, 0)
            fixture.destroy()
        })

        it('should take a centred title\'s place, the title hidden from sight but still the heading', async () => {
            const fixture = await create(CenterHostComponent)
            const bar = fixture.nativeElement.querySelector('nb-page-header.centred') as HTMLElement
            const center = bar.querySelector('.page-header-center') as HTMLElement
            const title = bar.querySelector('.page-header-title') as HTMLElement
            const heading = title.querySelector('h1') as HTMLElement

            // In the middle, a start at only one end as it is.
            expect(Math.abs(middle(center) - middle(bar))).toBeLessThanOrEqual(1)
            // The title, with its subtitle, takes no room and shows nothing, but stays in the page's outline.
            expect(title.getBoundingClientRect().width).toBeLessThanOrEqual(1)
            expect(getComputedStyle(title).clipPath).toBe('inset(50%)')
            expect(getComputedStyle(title).position).toBe('absolute')
            expect(getComputedStyle(heading).display).not.toBe('none')
            expect(getComputedStyle(heading).visibility).toBe('visible')
            expect(heading.textContent).toBe('Album')
            expect(bar.querySelector('.page-header-subtitle')?.textContent).toBe('48 photos')
            fixture.destroy()
        })

        it('should show in the layout header\'s outlet, centred, and go with the page\'s part', async () => {
            const fixture = await create(CenterOutletHostComponent)
            const outlet = fixture.nativeElement.querySelector('nb-page-header-outlet') as HTMLElement
            const center = () => outlet.querySelector('.page-header-center')

            expect(center()?.querySelector('.switcher')).not.toBeNull()
            expect(Math.abs(middle(center() as Element) - middle(outlet))).toBeLessThanOrEqual(1)
            expect(fixture.nativeElement.querySelector('nb-layout-column .page-header-center')).toBeNull()

            fixture.componentInstance.center.set(false)
            fixture.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            expect(center()).toBeNull()
            // The plain bar again: the title, then the end.
            expect(getComputedStyle(outlet).gridTemplateColumns.split(' ').length).toBe(3)
            fixture.destroy()
        })
    })
})
