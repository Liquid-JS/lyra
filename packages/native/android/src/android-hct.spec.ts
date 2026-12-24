import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

// Material's tonal palettes for four seeds, from material-color-utilities (TonalPalette at chroma 36, 16, 6 and 8, as
// the tonal-spot scheme's primary, secondary, neutral and neutral-variant palettes), at the tones of `TONES`.
const TONES = [0, 10, 20, 30, 40, 50, 60, 80, 90, 95, 98, 100]
const CHROMAS = [36, 16, 6, 8]
const MATERIAL: Record<string, string[][]> = {
    '#0e7c6b': [
        ['#000000', '#00201a', '#00382f', '#005145', '#056b5c', '#2f8474', '#4d9f8d', '#84d6c3', '#a0f2df', '#b6ffed', '#e5fff7', '#ffffff'],
        ['#000000', '#06201b', '#1d352f', '#334b45', '#4a635d', '#637c75', '#7c968f', '#b1ccc4', '#cde8e0', '#dbf7ee', '#e5fff7', '#ffffff'],
        ['#000000', '#171d1b', '#2b3230', '#424846', '#59605d', '#727876', '#8c928f', '#c1c8c5', '#dee4e1', '#ecf2ef', '#f5fbf7', '#ffffff'],
        ['#000000', '#141d1b', '#293230', '#3f4946', '#57605d', '#6f7976', '#89938f', '#bec9c5', '#dbe5e0', '#e9f3ef', '#f1fcf7', '#ffffff']
    ],
    '#3469d1': [
        ['#000000', '#001945', '#152e60', '#2f4578', '#475d92', '#6076ac', '#7a90c8', '#b0c6ff', '#d9e2ff', '#eef0ff', '#faf8ff', '#ffffff'],
        ['#000000', '#151b2c', '#2a3042', '#404659', '#575e71', '#70778b', '#8a90a5', '#c0c6dc', '#dce2f9', '#eef0ff', '#faf8ff', '#ffffff'],
        ['#000000', '#1a1b20', '#2f3036', '#45464c', '#5d5e64', '#76777d', '#909097', '#c6c6cd', '#e2e2e9', '#f1f0f7', '#faf8ff', '#ffffff'],
        ['#000000', '#191b23', '#2e3038', '#44464f', '#5c5e67', '#757780', '#8f9099', '#c5c6d0', '#e1e2ec', '#f0f0fa', '#faf8ff', '#ffffff']
    ],
    '#b3261e': [
        ['#000000', '#3b0906', '#561e18', '#73342c', '#904a42', '#ad6258', '#cc7b70', '#ffb4aa', '#ffdad5', '#ffedea', '#fff8f7', '#ffffff'],
        ['#000000', '#2c1512', '#442926', '#5d3f3b', '#775652', '#926f6a', '#ae8883', '#e7bdb7', '#ffdad5', '#ffedea', '#fff8f7', '#ffffff'],
        ['#000000', '#231918', '#392e2c', '#504442', '#685b5a', '#827472', '#9c8d8b', '#d4c3c0', '#f1dedc', '#ffedea', '#fff8f7', '#ffffff'],
        ['#000000', '#251917', '#3b2d2b', '#534341', '#6b5a58', '#857370', '#a08c89', '#d8c2be', '#f5ddda', '#ffedea', '#fff8f7', '#ffffff']
    ],
    '#ffcc00': [
        ['#000000', '#241a00', '#3d2f00', '#584400', '#735c0c', '#8e7426', '#a98e3d', '#e3c46d', '#ffe08b', '#ffefcd', '#fff8f1', '#ffffff'],
        ['#000000', '#231b04', '#392f15', '#50462a', '#695d3f', '#837656', '#9d906e', '#d5c5a1', '#f2e1bb', '#ffefcd', '#fff8f1', '#ffffff'],
        ['#000000', '#1f1b13', '#343027', '#4b463c', '#635e53', '#7c766b', '#969084', '#cdc6b9', '#eae1d4', '#f8f0e2', '#fff8f1', '#ffffff'],
        ['#000000', '#1f1b10', '#353024', '#4c4639', '#645e4f', '#7e7667', '#989080', '#cfc6b4', '#ebe1cf', '#faf0dd', '#fff8f1', '#ffffff']
    ]
}

@Component({
    template: '<div class="hct-tones"></div><span class="probe"></span>',
    styleUrl: './android-hct.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class HctHostComponent {}

// A colour's red, green and blue, as the browser resolves it.
function channels(probe: HTMLElement, color: string): number[] {
    probe.style.color = color
    return (getComputedStyle(probe).color.match(/\d+/g) ?? []).slice(0, 3).map(Number)
}

describe('the Android look\'s HCT', () => {
    it('should give Material\'s tones for each palette, to within one step of each channel', () => {
        const fixture = TestBed.createComponent(HctHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const tones = getComputedStyle(host.querySelector('.hct-tones') as HTMLElement)
        const probe = host.querySelector('.probe') as HTMLElement
        let exact = 0
        let all = 0
        Object.entries(MATERIAL).forEach(([seed, palettes], index) => {
            palettes.forEach((palette, p) => {
                palette.forEach((expected, t) => {
                    const value = tones.getPropertyValue(`--seed-${index + 1}-${CHROMAS[p]}-${TONES[t]}`).trim()
                    const got = channels(probe, value)
                    const want = channels(probe, expected)
                    const difference = Math.max(...got.map((channel, c) => Math.abs(channel - want[c])))
                    expect(difference, `${seed} chroma ${CHROMAS[p]} tone ${TONES[t]}: ${value} for ${expected}`).toBeLessThanOrEqual(1)
                    exact += difference === 0 ? 1 : 0
                    all++
                })
            })
        })
        // Nearly all are exact; the rest differ where Material's solver stops short of the exact lightness.
        expect(exact / all).toBeGreaterThan(0.95)
    })

    it('should find a colour\'s hue and tone as Material does', () => {
        const fixture = TestBed.createComponent(HctHostComponent)
        fixture.detectChanges()
        const tones = getComputedStyle((fixture.nativeElement as HTMLElement).querySelector('.hct-tones') as HTMLElement)
        // #0e7c6b: hue 180.577, tone 46.405 in material-color-utilities.
        expect(Number(tones.getPropertyValue('--seed-1-hue'))).toBeCloseTo(180.577, 2)
        expect(Number(tones.getPropertyValue('--seed-1-tone'))).toBeCloseTo(46.405, 2)
    })
})
