import { assert } from 'vitest'
import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    NbButtonComponent,
    NbComponentSize,
    NbMenuItem,
    NbMenuService,
    NbSplitButtonComponent,
    provideNbComponentDefaults,
    provideNbMenu,
    provideNbTexts,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" [attr.dir]="dir()" style="padding: 2rem 12rem">
      <form (submit)="$event.preventDefault(); submitted.set(submitted() + 1)">
        <nb-split-button [items]="items" tag="save" status="primary" [size]="size()" [hero]="hero()" [disabled]="disabled()" [menuLabel]="menuLabel()">
          <button nbButton type="submit" class="main" [disabled]="mainDisabled()">Save</button>
        </nb-split-button>
      </form>
    </div>
  `,
    styleUrl: './split-button.component.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSplitButtonComponent, NbButtonComponent]
})
class SplitButtonHostComponent {
    readonly dir = signal<'ltr' | 'rtl'>('ltr')
    readonly size = signal<NbComponentSize | undefined>(undefined)
    readonly hero = signal(false)
    readonly disabled = signal(false)
    readonly mainDisabled = signal(false)
    readonly menuLabel = signal<string | undefined>(undefined)
    readonly submitted = signal(0)
    readonly items: NbMenuItem[] = [{ title: 'Save as' }, { title: 'Save a copy' }]
}

describe('NbSplitButtonComponent', () => {
    let fixture: ComponentFixture<SplitButtonHostComponent>
    let host: SplitButtonHostComponent

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const create = async (providers: unknown[] = []) => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([]), ...(providers as [])] })
        fixture = TestBed.createComponent(SplitButtonHostComponent)
        host = fixture.componentInstance
        await render()
    }
    const element = () => fixture.nativeElement as HTMLElement
    const split = () => element().querySelector('nb-split-button') as HTMLElement
    const main = () => element().querySelector('button.main') as HTMLButtonElement
    const more = () => element().querySelector('button.split-button-menu') as HTMLButtonElement
    const menu = () => document.querySelector('nb-context-menu')
    const radii = (button: HTMLElement) => {
        const style = getComputedStyle(button)
        return [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius]
    }

    // nb-layout sets the document's direction, which another spec's layout may have left; the host's own is the only
    // one here, as `[dir=ltr]` on an ancestor would match in its RTL too.
    let documentDir = ''
    beforeEach(() => {
        documentDir = document.documentElement.dir
        document.documentElement.removeAttribute('dir')
    })

    afterEach(() => {
        fixture.destroy()
        document.documentElement.dir = documentDir
    })

    it('should keep the app\'s button as it is, the menu button after it', async () => {
        await create()
        expect([...split().children]).toEqual([main(), more()])
        expect(split().getAttribute('role')).toBe('group')

        main().click()
        await render()
        expect(host.submitted()).toBe(1)
        expect(menu()).toBeNull()
    })

    it('should give both buttons its status, size, shape and appearance, and the app\'s defaults for buttons', async () => {
        await create([provideNbComponentDefaults({ button: { shape: 'round' } })])
        for (const button of [main(), more()]) {
            expect(button.classList).toContain('status-primary')
            expect(button.classList).toContain('size-medium')
            expect(button.classList).toContain('shape-round')
            expect(button.classList).toContain('appearance-filled')
        }

        host.size.set('small')
        await render()
        expect(main().classList).toContain('size-small')
        expect(more().classList).toContain('size-small')
        expect(main().getBoundingClientRect().height).toBe(more().getBoundingClientRect().height)
    })

    it('should draw a hero split button as one button, its two parts on its gradient with a divider', async () => {
        await create()
        host.hero.set(true)
        await render()
        for (const button of [main(), more()]) {
            expect(button.classList).toContain('appearance-hero')
            expect(getComputedStyle(button).backgroundImage).toBe('none')
            expect(getComputedStyle(button).boxShadow).toBe('none')
        }
        expect(getComputedStyle(split()).backgroundImage).toMatch(/^linear-gradient\(/)
        expect(getComputedStyle(more()).borderLeftWidth).toBe('1px')

        // Disabled, as a disabled hero button, with its divider.
        host.disabled.set(true)
        await render()
        expect(getComputedStyle(split()).backgroundImage).toBe('none')
        expect(getComputedStyle(more()).backgroundColor).toBe(getComputedStyle(main()).backgroundColor)
        expect(getComputedStyle(more()).borderLeftWidth).toBe('1px')
    })

    it('should disable both buttons with its disabled, and the app\'s button alone with that button\'s', async () => {
        await create()
        host.mainDisabled.set(true)
        await render()
        expect([main().disabled, more().disabled]).toEqual([true, false])

        host.mainDisabled.set(false)
        host.disabled.set(true)
        await render()
        expect([main().disabled, more().disabled]).toEqual([true, true])
    })

    it('should join the two as a button group does, in either direction', async () => {
        await create()
        const round = (value: string) => value !== '0px'
        expect(radii(main()).map(round)).toEqual([true, false, false, true])
        expect(radii(more()).map(round)).toEqual([false, true, true, false])
        expect(more().getBoundingClientRect().left).toBeCloseTo(main().getBoundingClientRect().right - 1, 0)
        // A divider between them, in the group's colour for filled buttons.
        expect(getComputedStyle(more()).borderLeftColor).not.toBe(getComputedStyle(more()).backgroundColor)

        host.dir.set('rtl')
        await render()
        expect(radii(main()).map(round)).toEqual([false, true, true, false])
        expect(more().getBoundingClientRect().right).toBeCloseTo(main().getBoundingClientRect().left + 1, 0)
    })

    it('should open its items below its end, and close after an item is clicked, which the menu service tells with its tag', async () => {
        await create()
        const clicks = new Array<string | undefined>()
        TestBed.inject(NbMenuService).onItemClick().subscribe((click) => clicks.push(`${click.tag}: ${click.item.title}`))
        expect(more().getAttribute('aria-expanded')).toBe('false')

        more().click()
        await render()
        const opened = menu()
        assert(opened, 'the menu is closed')
        expect(more().getAttribute('aria-expanded')).toBe('true')
        expect(more().classList).toContain('overlay-open')
        expect(opened.textContent).toContain('Save a copy')
        const box = opened.getBoundingClientRect()
        expect(box.top).toBeGreaterThan(split().getBoundingClientRect().bottom)
        expect(box.right).toBeCloseTo(split().getBoundingClientRect().right, 0)

        const item = [...opened.querySelectorAll<HTMLElement>('.menu-item a, .menu-item button, .menu-item [role]')].find((link) => link.textContent?.includes('Save as'))
        assert(item, 'no Save as item')
        item.click()
        await render()
        expect(clicks).toEqual(['save: Save as'])
        expect(menu()).toBeNull()
    })

    it('should turn its chevron over while the menu is open', async () => {
        await create()
        const icon = () => more().querySelector('nb-icon') as HTMLElement
        expect(getComputedStyle(icon()).transform).toBe('none')

        more().click()
        await render()
        await new Promise((resolve) => setTimeout(resolve, 200))
        expect(getComputedStyle(icon()).transform).toBe('matrix(-1, 0, 0, -1, 0, 0)')
    })

    it('should name the menu button with the texts', async () => {
        await create()
        expect(more().getAttribute('aria-label')).toBe('More options')

        fixture.destroy()
        TestBed.resetTestingModule()
        await create([provideNbTexts({ splitButton: { more: 'More ways to save' } })])
        expect(more().getAttribute('aria-label')).toBe('More ways to save')
    })

    it('should name the menu button with its menuLabel, over the texts', async () => {
        await create([provideNbTexts({ splitButton: { more: 'More ways to save' } })])
        host.menuLabel.set('More ways to export')
        await render()
        expect(more().getAttribute('aria-label')).toBe('More ways to export')

        host.menuLabel.set(undefined)
        await render()
        expect(more().getAttribute('aria-label')).toBe('More ways to save')
    })
})
