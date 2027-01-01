import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'

import { NbActionComponent, NbActionsComponent, NbIconLibraries, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <nb-actions size="medium">
        <nb-action class="sync" icon="refresh-outline" title="Sync" [loading]="loading()" (click)="clicks.set(clicks() + 1)" />
        <nb-action class="open" icon="settings-2-outline" title="Settings" link="/settings" [loading]="loading()" />
        <nb-action class="plain" title="Plain" [loading]="loading()">Text</nb-action>
      </nb-actions>
    </div>
  `,
    styleUrl: './actions-loading.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbActionsComponent, NbActionComponent]
})
class LoadingActionsComponent {
    readonly loading = signal(true)
    readonly clicks = signal(0)
}

describe('NbActionComponent loading', () => {
    let fixture: ComponentFixture<LoadingActionsComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideRouter([{ path: '**', children: [] }])] })
        TestBed.inject(NbIconLibraries).setDefaultPack('essentials')
        fixture = TestBed.createComponent(LoadingActionsComponent)
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => fixture.nativeElement.remove())

    it('should show a spinner in the icon\'s place, in its colour, and say it\'s busy', () => {
        const link = element('.sync a.icon-container')
        const icon = element('.sync nb-icon')
        const spinner = getComputedStyle(link, ':before')
        expect(element('.sync').classList).toContain('loading')
        expect(link.getAttribute('aria-busy')).toBe('true')
        expect(link.getAttribute('tabindex')).toBe('0')
        expect(getComputedStyle(icon).visibility).toBe('hidden')
        expect(spinner.content).toBe('""')
        // As big as an icon's glyph, three quarters of its box.
        expect(parseFloat(spinner.width)).toBeCloseTo(icon.getBoundingClientRect().width * 0.75, 0)
        expect(parseFloat(spinner.height)).toBeCloseTo(icon.getBoundingClientRect().height * 0.75, 0)
        expect(spinner.borderTopColor).toBe(getComputedStyle(icon).color)
        expect(spinner.animationName).toContain('nb-action-spin')
    })

    it('should ignore clicks while loading, and take them again after', async () => {
        const router = TestBed.inject(Router)
        element('.sync a').click()
        element('.open a').click()
        await render()
        expect(fixture.componentInstance.clicks()).toBe(0)
        expect(router.url).toBe('/')

        fixture.componentInstance.loading.set(false)
        await render()
        expect(element('.sync a').hasAttribute('aria-busy')).toBe(false)
        expect(getComputedStyle(element('.sync a.icon-container'), ':before').content).toBe('none')
        element('.sync a').click()
        element('.open a').click()
        await render()
        expect(fixture.componentInstance.clicks()).toBe(1)
        expect(router.url).toBe('/settings')
    })

    it('should leave an action without an icon as it is', () => {
        expect(element('.plain').classList).not.toContain('loading')
        expect(element('.plain').textContent?.trim()).toBe('Text')
    })

    it('should fold a loading action into the menu as a disabled item', async () => {
        const actions = fixture.debugElement.query((node) => node.name === 'nb-actions').componentInstance as NbActionsComponent
        expect(actions['menuItems']().map((item) => [item.title, !!item.disabled])).toEqual([['Sync', true], ['Settings', true]])
        fixture.componentInstance.loading.set(false)
        await render()
        expect(actions['menuItems']().map((item) => !!item.disabled)).toEqual([false, false])
    })
})
