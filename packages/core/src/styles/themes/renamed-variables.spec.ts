import { Component, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

@Component({
    template: `
    <div class="nb-theme-default default">
      <span class="css-reads-old-menu"></span>
    </div>
    <div class="nb-theme-renamed-old renamed">
      <span class="sass-reads-old"></span>
      <span class="css-reads-old"></span>
      <span class="css-reads-old-menu"></span>
    </div>
    <div class="warnings"></div>
  `,
    styleUrl: './renamed-variables.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class RenamedVariablesHostComponent {}

// Variables that said `active` for the current item are `selected`; their old names work until the next major.
describe('renamed theme variables', () => {
    let fixture: ComponentFixture<RenamedVariablesHostComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const variable = (selector: string, name: string) =>
        getComputedStyle(element(selector)).getPropertyValue(`--${name}`).trim()
    /** A variable's colour where the element is, as the browser shows it. */
    const color = (selector: string, name: string) => {
        const probe = document.createElement('span')
        probe.style.color = `var(--${name})`
        element(selector).appendChild(probe)
        const value = getComputedStyle(probe).color
        probe.remove()
        return value
    }

    beforeEach(() => {
        fixture = TestBed.createComponent(RenamedVariablesHostComponent)
        fixture.detectChanges()
    })

    it('should move a value a theme gives under an old name to the new name', () => {
        expect(color('.renamed', 'tabset-tab-selected-text-color')).toBe('rgb(1, 2, 3)')
    })

    it('should keep the new name\'s value where a theme gives both', () => {
        expect(color('.renamed', 'menu-item-selected-text-color')).toBe('rgb(7, 8, 9)')
    })

    it('should resolve a value that names an old variable', () => {
        expect(color('.renamed', 'card-text-color')).toBe('rgb(10, 11, 12)')
    })

    it('should read an old name with nb-theme() as its new one', () => {
        expect(variable('.sass-reads-old', 'reads')).toBe('"var(--tabset-tab-selected-text-color)"')
        expect(getComputedStyle(element('.sass-reads-old')).color).toBe('rgb(1, 2, 3)')
    })

    it('should give CSS that reads an old name the new one\'s value, in each theme', () => {
        expect(getComputedStyle(element('.css-reads-old')).color).toBe('rgb(1, 2, 3)')
        expect(getComputedStyle(element('.renamed .css-reads-old-menu')).color).toBe('rgb(7, 8, 9)')
        expect(getComputedStyle(element('.default .css-reads-old-menu')).color)
            .toBe(color('.default', 'menu-item-selected-text-color'))
    })

    it('should warn once of each old name used, naming the new one', () => {
        const warned = variable('.warnings', 'warned').replace(/"/g, '').split(', ')
        expect(warned.filter((name) => name === 'tabset-tab-active-text-color').length).toBe(1)
        expect(warned).toContain('menu-item-active-text-color')
        expect(warned).toContain('toc-active-text-color')
        expect(variable('.warnings', 'message')).toContain('`tabset-tab-active-text-color` is renamed `tabset-tab-selected-text-color`')
    })
})
