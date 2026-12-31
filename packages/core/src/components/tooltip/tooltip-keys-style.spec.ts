import { Component, signal, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import {
    NbComponentOrCustomStatus,
    NbKeysDirective,
    NbTooltipDirective,
    provideNbComponentDefaults,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: '<button type="button" aria-label="Bold" nbTooltip="Bold" nbKeys="Mod+B" [nbTooltipStatus]="status()">B</button>',
    styleUrl: './tooltip-keys-style.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTooltipDirective, NbKeysDirective]
})
class TooltipKeysStyleComponent {
    readonly tooltip = viewChild.required(NbTooltipDirective)
    readonly status = signal<NbComponentOrCustomStatus | undefined>(undefined)
}

const STYLES = ['color', 'font-family', 'font-size', 'font-style', 'font-weight'] as const

async function open(status: NbComponentOrCustomStatus | undefined) {
    TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbComponentDefaults({ keys: { platform: 'windows', show: true } })] })
    const fixture = TestBed.createComponent(TooltipKeysStyleComponent)
    document.body.appendChild(fixture.nativeElement)
    fixture.componentInstance.status.set(status)
    fixture.detectChanges()
    fixture.componentInstance.tooltip().show()
    await fixture.whenStable()
    const tooltip = document.querySelector('nb-tooltip')
    const keys = tooltip?.querySelector<HTMLElement>('.keys')
    const text = keys?.parentElement
    if (!keys || !text) {
        throw new Error('No tooltip with keys')
    }
    const style = (element: HTMLElement) => {
        const computed = getComputedStyle(element)
        return Object.fromEntries(STYLES.map((name) => [name, computed.getPropertyValue(name)]))
    }
    return { keys: style(keys), text: style(text) }
}

// A colour's red, green and blue (0 to 255) and its alpha, from `rgb()` or a mix's `color(srgb …)`.
function channels(color = '') {
    const [red = 0, green = 0, blue = 0, alpha = 1] = color.match(/[\d.]+/g)?.map(Number) ?? []
    const scale = color.startsWith('color(') ? 255 : 1
    return [Math.round(red * scale), Math.round(green * scale), Math.round(blue * scale), alpha]
}

describe('A tooltip\'s keyboard shortcut', () => {
    afterEach(() => {
        document.body.classList.remove('nb-theme-default', 'styled-keys')
        document.querySelectorAll('nb-tooltip').forEach((tooltip) => tooltip.remove())
    })

    for (const status of [undefined, 'basic', 'danger'] as const) {
        it(`should have the text's colour and type by default, ${status ?? 'without a'} status`, async () => {
            document.body.classList.add('nb-theme-default')
            const { keys, text } = await open(status)

            expect(keys).toEqual(text)
        })

        it(`should take the theme's colour mixed from the text's, and its type, ${status ?? 'without a'} status`, async () => {
            document.body.classList.add('nb-theme-default', 'styled-keys')
            const { keys, text } = await open(status)

            const textColor = channels(text['color'])
            const keysColor = channels(keys['color'])
            expect(keysColor.slice(0, 3)).toEqual(textColor.slice(0, 3))
            expect(keysColor[3]).toBeCloseTo(0.5, 2)
            expect(keys['font-size']).toBe('10px')
            expect(keys['font-weight']).toBe('700')
            expect(keys['font-style']).toBe('italic')
            expect(keys['font-family']).toBe(text['font-family'])
        })
    }
})
