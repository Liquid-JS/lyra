import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { assert } from 'vitest'

import {
    NbButtonComponent,
    NbFormFieldComponent,
    NbInputDirective,
    NbNumberInputDirective,
    NbSpinButtonsComponent,
    NbSpinButtonsLayout,
    NbSplitButtonComponent,
    NbSuffixDirective,
    NbThemeService,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'
import { nbAndroidLook } from '@liquid-js/lyr-native/android'
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome'
import { nbIosLook } from '@liquid-js/lyr-native/ios'
import { nbKdeLook } from '@liquid-js/lyr-native/kde'
import { nbMacosLook } from '@liquid-js/lyr-native/macos'
import { nbWindowsLook } from '@liquid-js/lyr-native/windows'
import { NbPlatformLook, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

const LOOKS: Record<string, NbPlatformLook | undefined> = {
    default: undefined,
    android: nbAndroidLook,
    gnome: nbGnomeLook,
    ios: nbIosLook,
    kde: nbKdeLook,
    macos: nbMacosLook,
    windows: nbWindowsLook
}

// A field with spin buttons and a split button in each look, the spin buttons in the look's own layout.
@Component({
    template: `
    @for (look of looks; track look.name) {
      <div [class]="'nb-theme-' + look.name" [attr.data-look]="look.name" style="padding: 1rem">
        <nb-form-field>
          <input nbInput nbNumberInput min="0" max="10" value="5" aria-label="Guests" />
          <nb-spin-buttons nbSuffix [layout]="look.layout" />
        </nb-form-field>
        <nb-split-button [items]="[{ title: 'Save as' }]">
          <button nbButton>Save</button>
        </nb-split-button>
      </div>
    }
  `,
    styleUrl: './spin-split-buttons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbFormFieldComponent,
        NbInputDirective,
        NbNumberInputDirective,
        NbSpinButtonsComponent,
        NbSuffixDirective,
        NbSplitButtonComponent,
        NbButtonComponent
    ]
})
class LooksComponent {
    readonly looks = Object.entries(LOOKS).map(([name, look]) => ({
        name,
        layout: look?.defaults?.spinButtons?.layout ?? ('stacked' as NbSpinButtonsLayout)
    }))
}

// A field with spin buttons whose layout isn't given, under a look's defaults.
@Component({
    template: `
    <nb-form-field>
      <input nbInput nbNumberInput aria-label="Guests" />
      <nb-spin-buttons nbSuffix />
    </nb-form-field>
  `,
    // The themes, whose look the look service reads.
    styleUrl: './spin-split-buttons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbFormFieldComponent, NbInputDirective, NbNumberInputDirective, NbSpinButtonsComponent, NbSuffixDirective]
})
class DefaultLayoutComponent {}

describe('Spin buttons and split buttons in the looks', () => {
    function render() {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        const fixture = TestBed.createComponent(LooksComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        const element = fixture.nativeElement as HTMLElement
        const find = <T extends Element>(look: string, selector: string) => {
            const found = element.querySelector<T>(`[data-look="${look}"] ${selector}`)
            assert(found, `${look}: no ${selector}`)
            return found
        }
        return {
            fixture,
            spin: (look: string) => find<HTMLElement>(look, 'nb-spin-buttons'),
            increase: (look: string) => find<HTMLElement>(look, '.spin-button-increase'),
            decrease: (look: string) => find<HTMLElement>(look, '.spin-button-decrease'),
            main: (look: string) => find<HTMLElement>(look, 'nb-split-button > button:first-child'),
            more: (look: string) => find<HTMLElement>(look, '.split-button-menu')
        }
    }

    it('should lay out spin buttons as each platform does: stacked on macOS and in KDE, inline elsewhere', async () => {
        expect(Object.fromEntries(Object.entries(LOOKS).map(([name, look]) => [name, look?.defaults?.spinButtons?.layout]))).toEqual({
            default: undefined,
            android: 'inline',
            gnome: 'inline',
            ios: 'inline',
            kde: 'stacked',
            macos: 'stacked',
            windows: 'inline'
        })

        TestBed.configureTestingModule({ providers: [provideNbTheme({ name: 'default' }), provideNbPlatformLooks(nbWindowsLook)] })
        const fixture = TestBed.createComponent(DefaultLayoutComponent)
        fixture.detectChanges()
        const spin = (fixture.nativeElement as HTMLElement).querySelector('nb-spin-buttons') as HTMLElement
        expect(spin.classList).toContain('layout-stacked')

        TestBed.inject(NbThemeService).changeTheme('windows')
        fixture.detectChanges()
        await fixture.whenStable()
        expect(spin.classList).toContain('layout-inline')
    })

    it('should draw Windows\' NumberBox: up then down chevrons, 40px wide at medium (32px at small, as WinUI draws it), 4px apart', () => {
        const { fixture, increase, decrease } = render()
        expect(increase('windows').getBoundingClientRect().right).toBeLessThanOrEqual(decrease('windows').getBoundingClientRect().left)
        expect(decrease('windows').getBoundingClientRect().left - increase('windows').getBoundingClientRect().right).toBeCloseTo(4, 0)
        expect(increase('windows').getBoundingClientRect().width).toBeCloseTo(40, 0)
        for (const button of [increase('windows'), decrease('windows')]) {
            expect(getComputedStyle(button.querySelector('nb-icon') as Element).maskImage).toContain('data:image/svg+xml')
        }
        // Lyra's − and + elsewhere.
        expect(decrease('gnome').getBoundingClientRect().right).toBeLessThanOrEqual(increase('gnome').getBoundingClientRect().left)
        expect(getComputedStyle(increase('gnome').querySelector('nb-icon') as Element).maskImage).toBe('none')
        fixture.destroy()
    })

    it('should draw macOS\' stepper and KDE\'s arrows stacked, the stepper narrow and filled, the arrows without a fill', () => {
        const { fixture, spin, increase, decrease } = render()
        expect(increase('macos').getBoundingClientRect().bottom).toBeCloseTo(decrease('macos').getBoundingClientRect().top, 0)
        // 18px at medium; AppKit's 14px at tiny, its regular size.
        expect(increase('macos').getBoundingClientRect().width).toBeCloseTo(18, 0)
        expect(getComputedStyle(increase('macos')).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
        expect(getComputedStyle(increase('macos')).borderTopLeftRadius).toBe('5px')

        expect(getComputedStyle(spin('kde')).getPropertyValue('--spin-buttons-hover-background-color').trim()).toBe('transparent')
        expect(getComputedStyle(increase('kde')).backgroundColor).toBe('rgba(0, 0, 0, 0)')
        fixture.destroy()
    })

    it('should draw GNOME\'s spin button as tall as the entry, each button past a separator', () => {
        const { fixture, spin, increase, decrease } = render()
        const field = spin('gnome').closest('nb-form-field')?.querySelector('input') as HTMLElement
        expect(increase('gnome').getBoundingClientRect().height).toBeCloseTo(field.getBoundingClientRect().height, 0)
        expect(increase('gnome').getBoundingClientRect().width).toBeCloseTo(field.getBoundingClientRect().height, 0)
        for (const button of [increase('gnome'), decrease('gnome')]) {
            expect(getComputedStyle(button).borderInlineStartWidth).toBe('1px')
        }
        fixture.destroy()
    })

    it('should draw iOS\'s stepper as a grey capsule of two halves, 47px each', () => {
        const { fixture, increase, decrease } = render()
        const fill = getComputedStyle(increase('ios')).backgroundColor
        expect(fill).not.toBe('rgba(0, 0, 0, 0)')
        expect(getComputedStyle(decrease('ios')).backgroundColor).toBe(fill)
        expect(increase('ios').getBoundingClientRect().width).toBeCloseTo(47, 0)
        expect(increase('ios').getBoundingClientRect().left).toBeCloseTo(decrease('ios').getBoundingClientRect().right, 0)
        expect(getComputedStyle(increase('ios'), '::before').borderInlineStartWidth).toBe('1px')
        fixture.destroy()
    })

    it('should keep Android\'s split button 2dp apart, with small inner corners, its trailing button round while open', async () => {
        const { fixture, main, more } = render()
        expect(more('android').getBoundingClientRect().left - main('android').getBoundingClientRect().right).toBeCloseTo(2, 0)
        expect(getComputedStyle(main('android')).borderTopRightRadius).toBe('4px')
        expect(getComputedStyle(more('android')).borderTopLeftRadius).toBe('4px')

        // Lyra's own joins them, sharing a border.
        expect(more('default').getBoundingClientRect().left).toBeLessThan(main('default').getBoundingClientRect().right)

        more('android').click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(more('android').classList).toContain('overlay-open')
        expect(parseFloat(getComputedStyle(more('android')).borderTopLeftRadius)).toBeGreaterThan(more('android').getBoundingClientRect().height / 2 - 1)
        fixture.destroy()
    })

    it('should draw a separator before the split button\'s arrow on macOS and in GNOME, whose buttons have no border', () => {
        const { fixture, more } = render()
        for (const look of ['macos', 'gnome']) {
            const separator = getComputedStyle(more(look), '::before')
            expect(separator.borderInlineStartWidth, look).toBe('1px')
            expect(separator.borderInlineStartColor, look).not.toBe(getComputedStyle(more(look)).backgroundColor)
        }
        fixture.destroy()
    })

    it('should keep the split button\'s chevron still while its menu is open on Windows, macOS and in GNOME', async () => {
        const { fixture, more } = render()
        for (const look of Object.keys(LOOKS)) {
            more(look).click()
            fixture.detectChanges()
            await fixture.whenStable()
            const turned = getComputedStyle(more(look).querySelector('nb-icon') as Element).transform !== 'none'
            expect(turned, look).toBe(!['windows', 'macos', 'gnome'].includes(look))
            more(look).click()
            fixture.detectChanges()
            await fixture.whenStable()
        }
        fixture.destroy()
    })
})
