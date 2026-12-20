import { Component, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbMenuBag, NbMenuItem, NbMenuComponent, NbMenuService, provideNbTheme, provideNbMenu } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem">
      <nb-menu tag="kinds" [items]="items" />
      <span class="danger-probe" style="color: var(--menu-item-danger-text-color)"></span>
      <span class="divider-probe" style="color: var(--menu-divider-color)"></span>
    </div>
  `,
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class MenuHostComponent {
    readonly items: NbMenuItem[] = [
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Date modified', ariaRole: 'radio', checked: false },
        { title: 'Show archived', checked: false },
        { title: '', divider: true },
        { title: 'Newest first', ariaRole: 'radio', checked: true },
        { title: 'Oldest first', ariaRole: 'radio', checked: false },
        { title: '', divider: true },
        { title: 'Rename', badge: { text: '3' } },
        { title: 'Delete', icon: { icon: 'close-outline', pack: 'essentials' }, status: 'danger', badge: { text: '!', status: 'danger' } }
    ]
}

describe('NbMenuItem kinds', () => {
    let fixture: ComponentFixture<MenuHostComponent>
    let host: MenuHostComponent

    const link = (title: string) => fixture.nativeElement.querySelector(`a[title="${title}"]`) as HTMLElement
    const item = (title: string) => host.items.find((candidate) => candidate.title === title)
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([])]
        })
        fixture = TestBed.createComponent(MenuHostComponent)
        host = fixture.componentInstance
        await render()
    })

    it('should draw a divider item as a separator line between the groups, not as an item', () => {
        const dividers = fixture.nativeElement.querySelectorAll('nb-menu .menu-items > li.menu-divider')
        expect(dividers.length).toBe(2)
        const line = dividers[0].querySelector('hr') as HTMLElement
        expect(line).toBeTruthy()
        expect(dividers[0].classList).not.toContain('menu-item')
        expect(getComputedStyle(line).borderTopWidth).toBe('1px')
        const probe = fixture.nativeElement.querySelector('.divider-probe')
        expect(getComputedStyle(line).borderTopColor).toBe(getComputedStyle(probe).color)
        // The item before it leaves the line to the divider.
        expect(getComputedStyle(link('Show archived').parentElement as HTMLElement).borderBottomWidth).toBe('0px')
        expect(getComputedStyle(dividers[0]).marginTop).toBe('4px')
    })

    it('should draw a badge without a status in the basic one, as a badge alone is', () => {
        const badge = (title: string) => link(title).querySelector('nb-badge') as HTMLElement
        expect(badge('Rename').classList).toContain('status-basic')
        expect(badge('Delete').classList).toContain('status-danger')
        expect(badge('Delete').classList).not.toContain('status-basic')
    })

    it('should colour an item in a status, its title and its icon', () => {
        const probe = fixture.nativeElement.querySelector('.danger-probe')
        const delete_ = link('Delete')
        expect(delete_.parentElement?.classList).toContain('status-danger')
        expect(getComputedStyle(delete_).color).toBe(getComputedStyle(probe).color)
        expect(getComputedStyle(delete_.querySelector('.menu-icon') as HTMLElement).color).toBe(getComputedStyle(probe).color)
        expect(getComputedStyle(link('Rename')).color).not.toBe(getComputedStyle(probe).color)
    })

    it('should make a checked item a checkbox or a radio with aria-checked and a check mark while checked', () => {
        expect(link('Show archived').getAttribute('role')).toBe('checkbox')
        expect(link('Name').getAttribute('role')).toBe('radio')
        expect(link('Name').getAttribute('aria-checked')).toBe('true')
        expect(link('Date modified').getAttribute('aria-checked')).toBe('false')
        expect(link('Rename').getAttribute('role')).toBe('button')
        expect(link('Rename').hasAttribute('aria-checked')).toBe(false)
        expect(link('Rename').querySelector('.menu-checkmark')).toBeNull()

        const mark = (title: string) => link(title).querySelector('.menu-checkmark') as HTMLElement
        expect(getComputedStyle(mark('Name')).visibility).toBe('visible')
        expect(getComputedStyle(mark('Date modified')).visibility).toBe('hidden')
        // The unchecked item keeps the space, so the titles line up.
        expect(mark('Date modified').getBoundingClientRect().width).toBeGreaterThan(0)
    })

    it('should turn a checkbox on and off, and check a radio and uncheck the others of its set, as it is clicked', async () => {
        const clicks = new Array<{ title: string, checked?: boolean }>()
        TestBed.inject(NbMenuService).onItemClick().subscribe((bag: NbMenuBag) => clicks.push({ title: bag.item.title, checked: bag.item.checked }))

        link('Show archived').click()
        await render()
        expect(item('Show archived')?.checked).toBe(true)
        expect(link('Show archived').getAttribute('aria-checked')).toBe('true')
        link('Show archived').click()
        await render()
        expect(item('Show archived')?.checked).toBe(false)

        link('Date modified').click()
        await render()
        expect(item('Date modified')?.checked).toBe(true)
        expect(item('Name')?.checked).toBe(false)
        expect(link('Name').getAttribute('aria-checked')).toBe('false')
        // The checkbox beside them and the radios past the divider are left alone.
        expect(item('Show archived')?.checked).toBe(false)
        expect(item('Newest first')?.checked).toBe(true)

        // The click event comes with the item checked.
        expect(clicks.at(-1)).toEqual({ title: 'Date modified', checked: true })
    })

    it('should check a choice with Enter and Space, as it would with a click', async () => {
        link('Oldest first').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
        await render()
        expect(item('Oldest first')?.checked).toBe(true)
        expect(item('Newest first')?.checked).toBe(false)
        link('Show archived').dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
        await render()
        expect(item('Show archived')?.checked).toBe(true)
    })
})
