import { Component, signal } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import {
    NbLayoutColumnComponent,
    NbLayoutComponent,
    NbLayoutHeaderComponent,
    NbSearchComponent,
    NbSearchService,
    NbSearchType,
    provideNbComponentDefaults,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
        <nb-layout>
            <nb-layout-header fixed><nb-search [type]="type()" placeholder="Search places" /></nb-layout-header>
            <nb-layout-column><p tabindex="-1">Page</p></nb-layout-column>
        </nb-layout>`,
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbSearchComponent]
})
class PageComponent {
    readonly type = signal<NbSearchType | undefined>(undefined)
}

const wait = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms))

describe('nb-search types', () => {
    const create = (defaults = {}) => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideRouter([]), provideNbComponentDefaults({ search: defaults })]
        })
        const fixture = TestBed.createComponent(PageComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        return fixture
    }

    afterEach(() => document.querySelectorAll('nb-layout').forEach((layout) => layout.parentElement?.remove()))

    it('should open a bar under the header with its toggle, focus its field, and close with Escape', async () => {
        const fixture = create({ type: 'bar' })
        const root = fixture.nativeElement as HTMLElement
        const toggle = root.querySelector<HTMLButtonElement>('nb-search .start-search')
        expect(toggle?.getAttribute('aria-expanded')).toBe('false')
        toggle?.click()
        fixture.detectChanges()
        await wait()
        const strip = root.querySelector<HTMLElement>('nb-layout-header > .nb-search-bar')
        const input = strip?.querySelector('input')
        expect(strip?.classList).toContain('show')
        expect(toggle?.getAttribute('aria-expanded')).toBe('true')
        expect(document.activeElement).toBe(input)
        input?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
        fixture.detectChanges()
        await wait()
        expect(strip?.classList).not.toContain('show')
        expect(strip?.inert).toBe(true)
        expect(document.activeElement).toBe(toggle)
    })

    it('should open a bar with Ctrl+F (⌘F on Apple\'s platforms) where findShortcut says, and with typing where typeToSearch says', async () => {
        const fixture = create({ type: 'bar', findShortcut: true, typeToSearch: true })
        const root = fixture.nativeElement as HTMLElement
        const apple = /Mac|iPhone|iPad|iPod/.test(navigator.platform)
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', ctrlKey: !apple, metaKey: apple, bubbles: true, cancelable: true }))
        fixture.detectChanges()
        await wait()
        expect(root.querySelector('.nb-search-bar')?.classList).toContain('show')
        TestBed.inject(NbSearchService).deactivateSearch()
        fixture.detectChanges()
        root.querySelector<HTMLElement>('p')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'p', bubbles: true }))
        fixture.detectChanges()
        await wait()
        expect(root.querySelector('.nb-search-bar')?.classList).toContain('show')
    })

    it('should be a field in place, from the defaults, its own type winning', () => {
        const fixture = create({ type: 'field' })
        const root = fixture.nativeElement as HTMLElement
        expect(root.querySelector('nb-search input[type=search]')).toBeTruthy()
        expect(root.querySelector('nb-search')?.classList).toContain('type-field')
        fixture.componentInstance.type.set('bar')
        fixture.detectChanges()
        expect(root.querySelector('nb-search input')).toBeNull()
        expect(root.querySelector('nb-search .start-search')).toBeTruthy()
    })
})
