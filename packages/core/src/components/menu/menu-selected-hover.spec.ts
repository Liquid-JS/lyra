import { userEvent } from 'vitest/browser'
import { Component, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter, Router } from '@angular/router'
import { NbIconLibraries, NbMenuComponent, NbMenuItem, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

@Component({ template: '' })
class PageComponent {}

@Component({
    // The theme applies in an element with its class.
    template: '<div class="nb-theme-default selected-hover"><nb-menu [items]="items" /></div>',
    styleUrl: './menu-selected-hover.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class SelectedHoverComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Home', link: '/home', icon: 'home' },
        { title: 'Inbox', link: '/inbox', icon: 'inbox' },
        {
            title: 'Folders',
            expanded: true,
            children: [
                { title: 'Archive', link: '/archive', icon: 'home' },
                { title: 'Drafts', link: '/drafts', icon: 'inbox' }
            ]
        }
    ]
}

describe('A selected menu item under the pointer', () => {
    let fixture: ComponentFixture<SelectedHoverComponent>

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([{ path: '**', component: PageComponent }])]
        })
        TestBed.inject(NbIconLibraries).registerSvgPack('test', {
            home: '<svg><path d="home"/></svg>',
            inbox: '<svg><path d="inbox"/></svg>'
        })
        TestBed.inject(NbIconLibraries).setDefaultPack('test')
        fixture = TestBed.createComponent(SelectedHoverComponent)
        fixture.detectChanges()
        await TestBed.inject(Router).navigateByUrl('/inbox')
        fixture.detectChanges()
        await fixture.whenStable()
    })

    afterEach(() => fixture.destroy())

    const link = (title: string) => {
        const element = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(`nb-menu a[title="${title}"]`)
        if (!element) {
            throw new Error(`no ${title}`)
        }
        return element
    }
    const colours = (title: string) => {
        const element = link(title)
        const icon = element.querySelector('nb-icon')
        return {
            background: getComputedStyle(element).backgroundColor,
            text: getComputedStyle(element).color,
            icon: icon ? getComputedStyle(icon).color : undefined
        }
    }

    const selected = { background: 'rgb(0, 0, 255)', text: 'rgb(255, 255, 255)', icon: 'rgb(255, 255, 0)' }
    const hovered = { background: 'rgb(255, 0, 0)', text: 'rgb(0, 128, 0)', icon: 'rgb(0, 128, 0)' }

    it('should keep the selection\'s colours, where another item takes the hover\'s', async () => {
        expect(link('Inbox').classList).toContain('selected')
        expect(colours('Inbox')).toEqual(selected)

        await userEvent.hover(link('Inbox'))
        expect(colours('Inbox')).toEqual(selected)

        await userEvent.hover(link('Home'))
        expect(colours('Home')).toEqual(hovered)
        await userEvent.unhover(link('Home'))
    })

    it('should keep a submenu item\'s selection under the pointer too, by its selected hover colours', async () => {
        await TestBed.inject(Router).navigateByUrl('/drafts')
        fixture.detectChanges()
        await fixture.whenStable()
        expect(link('Drafts').classList).toContain('selected')
        expect(colours('Drafts')).toEqual(selected)

        await userEvent.hover(link('Drafts'))
        expect(colours('Drafts')).toEqual(selected)

        await userEvent.hover(link('Archive'))
        expect(colours('Archive')).toEqual(hovered)
        await userEvent.unhover(link('Archive'))
    })
})
