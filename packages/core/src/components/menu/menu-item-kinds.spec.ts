import { Component, signal, ViewEncapsulation } from '@angular/core'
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
        NbMenuItem.divider(),
        { title: 'Newest first', ariaRole: 'radio', checked: true },
        { title: 'Oldest first', ariaRole: 'radio', checked: false },
        { title: '', divider: true },
        { title: 'Rename', badge: { text: '3' } },
        { title: 'Delete', icon: { icon: 'close-outline', pack: 'essentials' }, status: 'danger', badge: { text: '!', status: 'danger' } }
    ]
}

@Component({
    template: '<div class="nb-theme-default" style="width: 20rem"><nb-menu [items]="items" /></div>',
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class PlainMenuHostComponent {
    readonly items: NbMenuItem[] = [{ title: 'Rename' }, { title: 'Delete' }]
}

@Component({
    template: '<div class="nb-theme-default" style="width: 20rem"><nb-menu [items]="items" [submenus]="submenus()" /></div>',
    styleUrl: './menu-horizontal.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent]
})
class NestedMenuHostComponent {
    readonly submenus = signal<'inline' | 'drill'>('inline')
    readonly items: NbMenuItem[] = [
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Move to', expanded: true, children: [{ title: 'Documents' }, { title: 'Archive' }] }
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

    it('should make a new divider item each time, without a title', () => {
        const [first, second] = [NbMenuItem.divider(), NbMenuItem.divider()]
        expect(first).toEqual({ title: '', divider: true })
        expect(first).not.toBe(second)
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

    for (const dir of ['ltr', 'rtl']) {
        it(`should put the check mark at the start, and keep its column in the level so the titles line up (${dir})`, async () => {
            (fixture.nativeElement.querySelector('.nb-theme-default') as HTMLElement).setAttribute('dir', dir)
            await render()
            const start = (element: Element) => {
                const box = element.getBoundingClientRect()
                return dir === 'ltr' ? box.left : box.right
            }
            const title = (name: string) => link(name).querySelector('.menu-title > span') as HTMLElement
            const mark = link('Name').querySelector('.menu-checkmark') as HTMLElement
            const padding = parseFloat(getComputedStyle(link('Name')).paddingInlineStart)
            expect(start(mark)).toBeCloseTo(start(link('Name')) + (dir === 'ltr' ? padding : -padding), 0)
            // The mark comes before the title.
            expect(dir === 'ltr' ? mark.getBoundingClientRect().right <= start(title('Name')) : mark.getBoundingClientRect().left >= start(title('Name'))).toBe(true)
            for (const name of ['Date modified', 'Show archived', 'Rename']) {
                expect(start(title(name)), name).toBeCloseTo(start(title('Name')), 0)
            }
            // An item's icon takes the title's place after the column.
            expect(start(link('Delete').querySelector('.menu-icon') as HTMLElement)).toBeCloseTo(start(title('Name')), 0)
        })
    }

    it('should mark a radio\'s check mark, for looks that draw radios with a dot', () => {
        expect(link('Name').querySelector('.menu-checkmark')?.classList).toContain('radio')
        expect(link('Show archived').querySelector('.menu-checkmark')?.classList).not.toContain('radio')
    })

    it('should line up the titles only in a level with a choice', async () => {
        const plain = TestBed.createComponent(PlainMenuHostComponent)
        plain.detectChanges()
        await plain.whenStable()
        const rename = plain.nativeElement.querySelector('a[title="Rename"]') as HTMLElement
        const title = rename.querySelector('.menu-title') as HTMLElement
        const padding = parseFloat(getComputedStyle(rename).paddingInlineStart)
        expect(title.getBoundingClientRect().left).toBeCloseTo(rename.getBoundingClientRect().left + padding, 0)
        expect(plain.nativeElement.querySelector('.has-choices')).toBeNull()
    })

    it('should keep the check column in a submenu open under a level with a choice, so its titles stay indented', async () => {
        const nested = TestBed.createComponent(NestedMenuHostComponent)
        nested.detectChanges()
        await nested.whenStable()
        const start = (title: string) =>
            (nested.nativeElement.querySelector(`a[title="${title}"] .menu-title`) as HTMLElement).getBoundingClientRect().left
        expect(start('Documents')).toBeGreaterThan(start('Move to'))
        expect(nested.nativeElement.querySelector('a[title="Documents"] .menu-check-space')).toBeTruthy()

        // A submenu that drills in shows alone: its level has no choice, so no column.
        nested.componentInstance.submenus.set('drill')
        nested.detectChanges()
        ;(nested.nativeElement.querySelector('a[title="Move to"]') as HTMLElement).click()
        nested.detectChanges()
        await nested.whenStable()
        expect(nested.nativeElement.querySelector('a[title="Documents"] .menu-check-space')).toBeNull()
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
