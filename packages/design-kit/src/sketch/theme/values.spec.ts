import { describe, expect, it } from 'vitest'
import { parseHex } from '../../../../docs/src/app/blocks/components/theme-editor-block/palette.ts'

import { colourCaption, colourIn, cssOf, cssValue, derive, display, firstFamily, following, isUnnamedFont, namedFamilies, numberOf, over, partsOf, pixels, shadowsOf, sketchColour, typographyVariables, unknownVariables, valuesOf, weightOf, weightOfFace } from './values.ts'

describe('the theme values', () => {
    it('works out variables as the browser does, with fallbacks', () => {
        const value = valuesOf({ 'border-radius': '0.25rem', 'button-radius': 'calc(var(--border-radius) * 3)', 'a': 'var(--missing, var(--border-radius))', 'loop': 'var(--loop)' })
        expect(value('button-radius')).toBe('calc(0.25rem * 3)')
        expect(value('a')).toBe('0.25rem')
        expect(value('loop')).toBe('')
        expect(value('none')).toBeUndefined()
    })

    it('measures lengths in pixels, but not em or percentages', () => {
        expect(numberOf('calc(0.25rem * 3)')).toBe(12)
        expect(numberOf('calc(1rem - 2px)')).toBe(14)
        expect(numberOf('-4px')).toBe(-4)
        expect(numberOf('1.5em')).toBeUndefined()
        expect(numberOf('50%')).toBeUndefined()
        expect(numberOf('auto')).toBeUndefined()
        expect(partsOf('calc(1rem + 2px) 0.5rem')).toEqual(['calc(1rem + 2px)', '0.5rem'])
        expect(pixels('calc(1rem + 2px) 0.5rem')).toBe('18px 8px')
        expect(pixels('bold')).toBe('')
    })

    it('shows formulas by name on the Theme board and reads them back as CSS', () => {
        const formulas = { 'border-radius': '0.25rem', 'control-inset': '0.5rem', 'border-width': '1px' }
        expect(display('calc(var(--border-radius) * 3)')).toBe('border-radius * 3')
        expect(display('calc(var(--control-inset) + (var(--border-width) * -1))')).toBe('control-inset - border-width')
        expect(cssOf('border-radius * 3', formulas)).toBe('calc(var(--border-radius) * 3)')
        expect(cssOf('12px', formulas)).toBe('12px')
    })

    it('gives colours as Sketch takes them', () => {
        expect(sketchColour('#abc')).toBe('#aabbccff')
        expect(sketchColour('#3469D1')).toBe('#3469d1ff')
        expect(sketchColour('rgba(14, 12, 11, 0.72)')).toBe('#0e0c0bb8')
        expect(sketchColour('transparent')).toBe('#00000000')
        expect(colourIn('0 0.5rem 1rem 0 rgba(44, 51, 73, 0.1)')).toBe('#2c33491a')
    })

    it('reads Sass\'s percentage channels and works out a look\'s colours mixed from the brand\'s', () => {
        expect(sketchColour('rgb(100%, 50%, 0%)')).toBe('#ff8000ff')
        const value = valuesOf({ 'color-primary-500': '#1e3a8a', 'hover': 'color-mix(in srgb, var(--color-primary-500) 30%, #ffffff)' })
        expect(value('hover')).toBe('#bcc4dcff')
        expect(colourIn('0 1px 0 color-mix(in srgb, #000000 50%, rgb(100%, 100%, 100%))')).toBe('#808080ff')
    })

    it('mixes see-through colours as the browser does, a mix with transparent being the colour at that alpha', () => {
        const value = valuesOf({ 'color-primary-500': '#c0392b', 'hover': 'color-mix(in srgb, var(--color-primary-500) 30%, transparent)' })
        expect(value('hover')).toBe('#c0392b4d')
        expect(colourIn('color-mix(in srgb, color-mix(in srgb, #000000 50%, #ffffff) 50%, transparent)')).toBe('#80808080')
    })

    it('makes a colour at an OKLCH lightness of another, as Sass does, e.g. the Windows look\'s accent text', () => {
        // Sass's -at-lightness of Lyra's primary and a green, no lighter than 50%, and no darker than 76%.
        expect(colourIn('oklch(from #3469d1 min(l, 0.5) c h)')).toBe('#285cc3ff')
        expect(colourIn('oklch(from rgb(32, 192, 64) min(l, 0.5) c h)')).toBe('#007c00ff')
        expect(colourIn('oklch(from #3469d1 max(l, 0.76) c h)')).toBe('#7eb0ffff')
        const value = valuesOf({ 'color-primary-500': '#20c040', 'color-primary-default': 'oklch(from var(--color-primary-500) max(l, 0.76) c h)' })
        expect(value('color-primary-default')).toBe('#3dd253ff')
    })

    it('splits shadows into outer and inner ones', () => {
        const { outer, inner } = shadowsOf('0 0.5rem 1rem 0 rgba(0, 0, 0, 0.5), inset 0 0 0 1px #fff')
        expect(outer).toEqual([{ color: '#00000080', x: 0, y: 8, blur: 16, spread: 0, enabled: true }])
        expect(inner).toEqual([{ color: '#ffffffff', x: 0, y: 0, blur: 0, spread: 1, enabled: true }])
        expect(shadowsOf('none')).toEqual({ outer: [], inner: [] })
    })

    it('derives the shades a theme leaves out, keeping those it sets', () => {
        const base = Object.fromEntries([100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100].map((shade, index) => [`color-basic-${shade}`, `#${(255 - index * 20).toString(16).repeat(3)}`]))
        const values = derive({ 'color-primary-500': '#ff7a1a', 'color-primary-100': '#ffffff', 'color-basic-600': '#968b7e' }, base)
        expect(values['color-primary-100']).toBe('#ffffff')
        expect(values['color-primary-900']).toMatch(/^#[0-9a-f]{6}$/)
        expect(values['color-primary-transparent-100']).toBeDefined()
        expect(values['color-basic-1100']).toMatch(/^#[0-9a-f]{6}$/)
        expect(values['color-success-500']).toBeUndefined()
    })

    it('derives a status\'s shades where the base makes its 500 from a variable the theme sets, e.g. Windows\'s info', () => {
        const base = { 'color-primary-500': '#3469d1', 'color-info-500': 'var(--color-primary-500)', 'color-success-500': '#00d68f' }
        const values = derive({ 'color-primary-500': '#c0392b' }, base)
        expect(values['color-info-100']).toBe(values['color-primary-100'])
        expect(values['color-info-transparent-300']).toBe(values['color-primary-transparent-300'])
        expect(values['color-info-500']).toBeUndefined()
        expect(values['color-success-100']).toBeUndefined()
        // Not where the theme leaves what it follows as it was.
        expect(derive({}, base)['color-info-100']).toBeUndefined()
    })

    it('keeps a ramp in order around the shades a theme sets', () => {
        // The default theme's greys, a warm grey 600 and a tarmac 800, as a theme set them.
        const greys = ['#ffffff', '#f7f9fc', '#edf1f7', '#e4e9f2', '#c5cee0', '#8f9bb3', '#2e3a59', '#222b45', '#1a2138', '#151a30', '#101426']
        const base = Object.fromEntries(greys.map((grey, index) => [`color-basic-${(index + 1) * 100}`, grey]))
        const values = derive({ 'color-basic-600': '#7d8a8c', 'color-basic-800': '#16262b' }, base)
        const light = (hex: string | undefined) => (parseHex(hex ?? '') ?? [0, 0, 0]).reduce((sum, channel) => sum + channel, 0)
        const ramp = [500, 600, 700, 800, 900, 1000, 1100].map((shade) => light(values[`color-basic-${shade}`]))
        expect(ramp).toEqual([...ramp].sort((a, b) => b - a))
        expect(values['color-basic-800']).toBe('#16262b')
        // A set shade that isn't a colour leaves the ramp as made.
        expect(following(['#111111', '#222222'], [undefined, 'var(--x)'])).toEqual(['#111111', '#222222'])
    })

    it('makes a dark colour\'s light shades step as far as they look, not leap', () => {
        const values = derive({ 'color-primary-500': '#0e8189' }, {})
        // The 400 of a dark teal is a teal a little lighter, not a bright cyan (#19d2d7).
        expect(values['color-primary-400']).toBe('#14a5a9')
        // The design system's own colours still give back their ramps.
        expect(derive({ 'color-primary-500': '#3469d1' }, {})['color-primary-400']).toBe('#5c89e4')
    })

    it('takes a button size\'s weight and font from the buttons\' own, as its size and line height from its own', () => {
        expect(typographyVariables('button-tiny', 'font-weight')).toEqual(['text-button-tiny-font-weight', 'text-button-font-weight'])
        expect(typographyVariables('button-giant', 'font-family')).toEqual(['text-button-giant-font-family', 'text-button-font-family'])
        expect(typographyVariables('subtitle-2', 'font-family')).toEqual(['text-subtitle-2-font-family', 'text-subtitle-font-family'])
        expect(typographyVariables('button-tiny', 'font-size')).toEqual(['text-button-tiny-font-size'])
    })

    it('maps CSS weights to Sketch\'s index', () => {
        expect(weightOf(400)).toBe(5)
        expect(weightOf(650)).toBe(9)
        expect(weightOf(1000)).toBe(12)
    })

    it('takes a font stack\'s first font a design tool can use', () => {
        expect(firstFamily('Inter, sans-serif')).toBe('Inter')
        expect(firstFamily('ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace')).toBe('Menlo')
        expect(firstFamily('"Big Shoulders Display", system-ui')).toBe('Big Shoulders Display')
        expect(firstFamily('monospace')).toBe('monospace')
        expect(namedFamilies('"Segoe UI Variable", Selawik, system-ui, sans-serif')).toEqual(['Segoe UI Variable', 'Selawik'])
        expect(namedFamilies('system-ui, sans-serif')).toEqual(['system-ui'])
        expect(isUnnamedFont('Serif')).toBe(true)
        expect(isUnnamedFont('Menlo')).toBe(false)
    })

    it('reads a font\'s weight from its face\'s name', () => {
        expect(weightOfFace('BigShouldersDisplay-ExtraBold')).toBe(800)
        expect(weightOfFace('BigShouldersDisplay-Black')).toBe(900)
        expect(weightOfFace('Inter-SemiBoldItalic')).toBe(600)
        expect(weightOfFace('Inter-Bold')).toBe(700)
        expect(weightOfFace('DMMono-Medium')).toBe(500)
        expect(weightOfFace('InstrumentSans-Regular')).toBe(400)
        expect(weightOfFace('Inter-ExtraLight')).toBe(200)
        expect(weightOfFace('Helvetica')).toBe(400)
    })

    it('writes a length given as a bare 0 as 0px, which calc() takes, and leaves other zeros', () => {
        expect(cssValue('card-border-width', '0')).toBe('0px')
        expect(cssValue('chat-padding', '0')).toBe('0px')
        expect(cssValue('card-border-width', '0.0625rem')).toBe('0.0625rem')
        expect(cssValue('backdrop-opacity', '0')).toBe('0')
        expect(cssValue('button-hero-shadow', '0')).toBe('0')
    })

    it('names the variables a theme gives that there aren\'t, with the one it likely meant', () => {
        const known = { 'text-heading-1-font-size': '2.25rem', 'border-radius': '0.25rem', 'color-primary-500': '#3469d1' }
        expect(unknownVariables({ 'heading-1-font-size': '3rem', 'border-raduis': '1px', 'color-primary-500': '#000', 'shape': 'x' }, known)).toEqual([
            { name: 'heading-1-font-size', suggestion: 'text-heading-1-font-size' },
            { name: 'border-raduis', suggestion: 'border-radius' },
            { name: 'shape', suggestion: undefined }
        ])
    })
})

describe('a colour over another', () => {
    it('shows a see-through colour mixed with what\'s under it, a transparent one as what\'s under it', () => {
        expect(over('#00000000', '#f6f6f8')).toBe('#f6f6f8')
        expect(over('#ffffff80', '#000000')).toBe('#808080')
        expect(over('#1f2a26ff', '#ffffff')).toBe('#1f2a26')
        expect(over('#1f2a26', '#ffffff')).toBe('#1f2a26')
    })
})

describe('colourCaption', () => {
    it('captions an opaque colour without its alpha, and a translucent one with it', () => {
        expect(colourCaption('#3469d1ff')).toBe('#3469D1')
        expect(colourCaption('#3469d114')).toBe('#3469D114')
        expect(colourCaption('#3469d1')).toBe('#3469D1')
    })
})
