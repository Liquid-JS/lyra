import { ComponentFixture, TestBed } from '@angular/core/testing'
import { Component, signal } from '@angular/core'
import { provideRouter, Router, RouterLink, RouterLinkActive } from '@angular/router'

import { NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

@Component({ template: '' })
class NbEmptyPageComponent {}

// Links as a segmented control of pages: one pressed by an input, the other by the route.
@Component({
    selector: 'nb-button-group-links-test',
    template: `
    <nb-button-group class="by-input" [disabled]="disabled()">
      <a nbButtonToggle [pressed]="current() === 'url'">URL</a>
      <a nbButtonToggle [pressed]="current() === 'wifi'">WiFi</a>
    </nb-button-group>
    <nb-button-group class="by-route">
      @for (page of pages; track page) {
        <a nbButtonToggle [routerLink]="'/' + page" routerLinkActive #active="routerLinkActive" ariaCurrentWhenActive="page"
          [pressed]="active.isActive">{{ page }}</a>
      }
    </nb-button-group>
  `,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective, RouterLink, RouterLinkActive]
})
class NbButtonGroupLinksTestComponent {
    readonly current = signal('url')
    readonly disabled = signal(false)
    readonly pages = ['url', 'wifi', 'email']
}

describe('Component: NbButtonGroup with links', () => {
    let fixture: ComponentFixture<NbButtonGroupLinksTestComponent>

    const links = (group: string) =>
        Array.from(fixture.nativeElement.querySelectorAll(`.${group} a`)) as HTMLAnchorElement[]
    const current = (group: string) =>
        links(group)
            .filter((link) => link.getAttribute('aria-current') === 'page')
            .map((link) => link.textContent?.trim())
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [NbButtonGroupLinksTestComponent],
            providers: [provideNbTheme(), provideRouter([{ path: '**', component: NbEmptyPageComponent }])]
        })
        fixture = TestBed.createComponent(NbButtonGroupLinksTestComponent)
        await render()
    })

    it('should mark the current page with aria-current, not aria-pressed, and look pressed', async () => {
        expect(current('by-input')).toEqual(['URL'])
        expect(links('by-input').some((link) => link.hasAttribute('aria-pressed'))).toBe(false)
        expect(links('by-input')[0].classList).toContain('status-primary')
        expect(links('by-input')[1].classList).toContain('status-basic')

        fixture.componentInstance.current.set('wifi')
        await render()
        expect(current('by-input')).toEqual(['WiFi'])
        expect(links('by-input')[1].classList).toContain('status-primary')
    })

    it('should leave the pressed state to the page on a click', async () => {
        links('by-input')[1].click()
        await render()
        expect(current('by-input')).toEqual(['URL'])
    })

    it('should be tabbable as a button, and not followed when disabled', async () => {
        expect(links('by-input').map((item) => item.getAttribute('tabindex'))).toEqual(['0', '0'])

        fixture.componentInstance.disabled.set(true)
        await render()
        const link = links('by-input')[1]
        expect(link.getAttribute('aria-disabled')).toBe('true')
        expect(link.getAttribute('tabindex')).toBe('-1')

        const listener = vi.fn()
        link.addEventListener('click', listener)
        const click = new MouseEvent('click', { bubbles: true, cancelable: true })
        link.dispatchEvent(click)
        expect(click.defaultPrevented).toBe(true)
        expect(listener).not.toHaveBeenCalled()
    })

    it('should follow the route with routerLinkActive', async () => {
        const router = TestBed.inject(Router)
        await router.navigateByUrl('/wifi')
        await render()
        expect(current('by-route')).toEqual(['wifi'])

        links('by-route')[2].click()
        await render()
        expect(router.url).toBe('/email')
        expect(current('by-route')).toEqual(['email'])

        // Another visit to the page keeps it current, which routerLinkActive's ariaCurrentWhenActive keeps.
        await router.navigateByUrl('/email?ref=1')
        await render()
        expect(current('by-route')).toEqual(['email'])
    })
})
