import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

import {
    NbBreadcrumbsComponent,
    NbBreadcrumbComponent,
    NbBreadcrumbSeparatorDirective,
    NbIconLibraries,
    provideNbComponentDefaults,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" dir="ltr" [style.width]="width()">
      <nb-breadcrumbs [aria-label]="label()">
        @if (customSeparator()) {
          <ng-template nbBreadcrumbSeparator><i class="arrow">›</i></ng-template>
        }
        @for (name of trail(); track name; let last = $last) {
          <nb-breadcrumb>
            @if (last) {
              {{ name }}
            } @else {
              <a href="#">{{ name }}</a>
            }
          </nb-breadcrumb>
        }
      </nb-breadcrumbs>
    </div>
  `,
    styleUrl: './breadcrumbs.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbBreadcrumbsComponent, NbBreadcrumbComponent, NbBreadcrumbSeparatorDirective]
})
class BreadcrumbsHostComponent {
    readonly trail = signal(['Home', 'Orders', 'Order #1042'])
    readonly label = signal('Breadcrumb')
    readonly customSeparator = signal(false)
    readonly width = signal('40rem')
}

@Component({
    template: `
    <div class="nb-theme-default">
      @for (dir of ['ltr', 'rtl']; track dir) {
        <nb-breadcrumbs [attr.dir]="dir" [class]="dir">
          <nb-breadcrumb><a href="#">Home</a></nb-breadcrumb>
          <nb-breadcrumb>Orders</nb-breadcrumb>
        </nb-breadcrumbs>
      }
      <nb-breadcrumbs class="small" style="--breadcrumbs-separator-icon-size: 12px">
        <nb-breadcrumb><a href="#">Home</a></nb-breadcrumb>
        <nb-breadcrumb>Orders</nb-breadcrumb>
      </nb-breadcrumbs>
      <nb-breadcrumbs class="custom">
        <ng-template nbBreadcrumbSeparator><i class="arrow">›</i></ng-template>
        <nb-breadcrumb><a href="#">Home</a></nb-breadcrumb>
        <nb-breadcrumb>Orders</nb-breadcrumb>
      </nb-breadcrumbs>
    </div>
  `,
    styleUrl: './breadcrumbs.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbBreadcrumbsComponent, NbBreadcrumbComponent, NbBreadcrumbSeparatorDirective]
})
class SeparatorIconHostComponent {}

describe('NbBreadcrumbsComponent with a separatorIcon default', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbComponentDefaults({ breadcrumbs: { separatorIcon: { icon: 'chevron', pack: 'test' } } })
            ]
        })
        TestBed.inject(NbIconLibraries).registerSvgPack('test', { chevron: '<svg viewBox="0 0 10 10"><path d="chevron"/></svg>' })
        const fixture = TestBed.createComponent(SeparatorIconHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    const separators = (selector: string) => [...element.querySelectorAll<HTMLElement>(`${selector} .separator`)]

    it('should separate the breadcrumbs with the icon, as big as the text, hidden from screen readers', () => {
        const [separator] = separators('.ltr')
        expect(separators('.ltr').length).toBe(1)
        expect(separator?.getAttribute('aria-hidden')).toBe('true')
        expect(separator?.textContent?.trim()).toBe('')
        const icon = separator?.querySelector('nb-icon.separator-icon')
        expect(icon?.querySelector('path')?.getAttribute('d')).toBe('chevron')
        const fontSize = parseFloat(getComputedStyle(element.querySelector('nb-breadcrumbs.ltr') as HTMLElement).fontSize)
        expect(icon?.getBoundingClientRect().width).toBeCloseTo(fontSize, 0)
        // In the separator's colour.
        expect(getComputedStyle(icon as Element).color).toBe(getComputedStyle(separator as Element).color)
    })

    it('should size the icon by breadcrumbs-separator-icon-size', () => {
        const icon = separators('.small')[0]?.querySelector('nb-icon')
        expect(icon?.getBoundingClientRect().width).toBeCloseTo(12, 0)
    })

    it('should mirror the icon in right-to-left text, and only there', () => {
        const transform = (selector: string) => getComputedStyle(separators(selector)[0]?.querySelector('nb-icon') as Element).transform
        expect(transform('.ltr')).toBe('none')
        expect(transform('.rtl')).toBe('matrix(-1, 0, 0, 1, 0, 0)')
    })

    it('should take an nbBreadcrumbSeparator template over the icon', () => {
        const [separator] = separators('.custom')
        expect(separator?.textContent?.trim()).toBe('›')
        expect(separator?.querySelector('nb-icon')).toBeNull()
    })
})

describe('NbBreadcrumbsComponent', () => {
    let fixture: ComponentFixture<BreadcrumbsHostComponent>
    let host: BreadcrumbsHostComponent

    const all = (selector: string) => [...fixture.nativeElement.querySelectorAll(selector)] as HTMLElement[]
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(BreadcrumbsHostComponent)
        host = fixture.componentInstance
        await render()
    })

    it('should be a navigation landmark with a list of the breadcrumbs', async () => {
        const nav = fixture.nativeElement.querySelector('nb-breadcrumbs') as HTMLElement
        expect(nav.getAttribute('role')).toBe('navigation')
        expect(nav.getAttribute('aria-label')).toBe('Breadcrumb')
        expect(nav.querySelector('ol')).toBeTruthy()
        expect(all('ol > nb-breadcrumb').map((crumb) => crumb.getAttribute('role'))).toEqual([
            'listitem',
            'listitem',
            'listitem'
        ])

        host.label.set('Path')
        await render()
        expect(nav.getAttribute('aria-label')).toBe('Path')
    })

    it('should mark the last breadcrumb as the current page, as the trail changes', async () => {
        expect(all('nb-breadcrumb').map((crumb) => crumb.getAttribute('aria-current'))).toEqual([null, null, 'page'])

        host.trail.set(['Home', 'Orders'])
        await render()
        expect(all('nb-breadcrumb').map((crumb) => crumb.getAttribute('aria-current'))).toEqual([null, 'page'])
    })

    it('should separate the breadcrumbs, hidden from screen readers', async () => {
        expect(all('nb-breadcrumb').map((crumb) => crumb.textContent?.trim().replace(/\s+/g, ' '))).toEqual([
            'Home',
            '/ Orders',
            '/ Order #1042'
        ])
        expect(all('.separator').every((separator) => separator.getAttribute('aria-hidden') === 'true')).toBe(true)

        host.customSeparator.set(true)
        await render()
        expect(all('.separator').map((separator) => separator.textContent?.trim())).toEqual(['›', '›'])
        expect(all('.separator .arrow').length).toBe(2)
    })

    it('should set its breadcrumbs in its own font, not a list\'s of the page\'s typography', () => {
        const nav = fixture.nativeElement.querySelector('nb-breadcrumbs') as HTMLElement
        const [link] = all('nb-breadcrumb a')
        // Paragraph 2's 13 px, where a list's items are paragraph 1's 15 px.
        expect(getComputedStyle(nav).fontSize).toBe('13px')
        expect(getComputedStyle(link).fontSize).toBe('13px')
        expect(getComputedStyle(link).lineHeight).toBe(getComputedStyle(nav).lineHeight)
    })

    it('should show the current page in the basic text colour and the links in the hint colour', () => {
        const [link] = all('nb-breadcrumb a')
        const current = all('nb-breadcrumb').at(-1) as HTMLElement
        expect(getComputedStyle(link).color).not.toBe(getComputedStyle(current).color)
        expect(getComputedStyle(link).textDecorationLine).toBe('none')
        expect(getComputedStyle(all('.separator')[0]).color).toBe(getComputedStyle(link).color)
    })

    it('should make the links reachable with Tab in Safari, also ones added later', async () => {
        expect(all('nb-breadcrumb a').map((link) => link.getAttribute('tabindex'))).toEqual(['0', '0'])

        host.trail.set(['Home', 'Orders', 'Order #1042', 'Items'])
        await render()
        expect(all('nb-breadcrumb a').map((link) => link.getAttribute('tabindex'))).toEqual(['0', '0', '0'])
    })

    it('should wrap a long trail onto more lines, keeping each breadcrumb whole', async () => {
        host.width.set('8rem')
        await render()

        const crumbs = all('nb-breadcrumb').map((crumb) => crumb.getBoundingClientRect())
        const nav = (fixture.nativeElement.querySelector('nb-breadcrumbs') as HTMLElement).getBoundingClientRect()
        expect(new Set(crumbs.map((crumb) => Math.round(crumb.top))).size).toBeGreaterThan(1)
        expect(crumbs.every((crumb) => crumb.right <= nav.right + 0.5)).toBe(true)
    })
})
