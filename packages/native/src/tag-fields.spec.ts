import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent,
    NbTagComponent,
    NbTagInputDirective,
    NbTagListComponent,
    provideNbTheme
} from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const THEMES = LOOKS.flatMap((look) => [look, look === 'default' ? 'dark' : `${look}-dark`])
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each theme's multiple select with its tags, a tag input with the same tags, an empty one, a field and a single
// select, in every size, on the theme's cards.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme">
        <div class="surface">
          @for (size of sizes; track size) {
            <div [attr.data-size]="size">
              <nb-select multiple chips [size]="size" [selected]="picked" class="chips" aria-label="Topics">
                <nb-option value="design">Design</nb-option>
                <nb-option value="review">Review</nb-option>
              </nb-select>
              <nb-tag-list class="tags">
                <nb-tag text="Design" />
                <nb-tag text="Review" />
                <input nbTagInput [fieldSize]="size" aria-label="Topics" />
              </nb-tag-list>
              <nb-tag-list class="empty">
                <input nbTagInput [fieldSize]="size" placeholder="Add" aria-label="Topics" />
              </nb-tag-list>
              <input nbInput [fieldSize]="size" value="Text" class="field" aria-label="Text" />
              <nb-select [size]="size" placeholder="Pick" class="single" aria-label="Topic">
                <nb-option value="design">Design</nb-option>
              </nb-select>
            </div>
          }
        </div>
      </div>
    }
  `,
    styleUrl: './tag-fields.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbInputDirective, NbOptionComponent, NbSelectComponent, NbTagComponent, NbTagInputDirective, NbTagListComponent]
})
class TagFieldsComponent {
    readonly themes = THEMES
    readonly sizes = SIZES
    readonly picked = ['design', 'review']
}

interface Rgba { r: number, g: number, b: number, a: number }

// A computed colour's channels, 0 to 255, and its alpha.
function parse(color: string): Rgba {
    const values = (color.match(/[\d.]+/g) ?? []).map(Number)
    const scale = color.startsWith('color(') ? 255 : 1
    const [r = 0, g = 0, b = 0, a = 1] = values
    return { r: r * scale, g: g * scale, b: b * scale, a }
}

function over(top: Rgba, base: Rgba): Rgba {
    const mix = (key: 'r' | 'g' | 'b') => top[key] * top.a + base[key] * (1 - top.a)
    return { r: mix('r'), g: mix('g'), b: mix('b'), a: 1 }
}

// What shows behind an element: its own background and its ancestors', down to the first opaque one.
function backdrop(target: Element): Rgba {
    const layers = new Array<Rgba>()
    for (let at: Element | null = target; at; at = at.parentElement) {
        const color = parse(getComputedStyle(at).backgroundColor)
        if (color.a > 0) {
            layers.push(color)
        }
        if (color.a === 1) {
            break
        }
    }
    return layers.reduceRight<Rgba>((base, layer) => over(layer, base), { r: 255, g: 255, b: 255, a: 1 })
}

function luminance({ r, g, b }: Rgba) {
    const channel = (value: number) => {
        const v = value / 255
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

// The contrast of an element's text on what shows behind it.
function contrast(target: Element) {
    const base = backdrop(target)
    const text = over(parse(getComputedStyle(target).color), base)
    const [light, dark] = [luminance(text), luminance(base)].sort((a, b) => b - a)
    return (light + 0.05) / (dark + 0.05)
}

describe('Tags in a select and in a tag input in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TagFieldsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const row = (theme: string, size: string) => element.querySelector(`[data-theme="${theme}"] [data-size="${size}"]`) as HTMLElement
    const box = (target: Element | null) => (target as Element).getBoundingClientRect()
    // Where a field's text starts, from its start.
    const textStart = (field: Element | null) => {
        const style = getComputedStyle(field as Element)
        return parseFloat(style.borderInlineStartWidth) + parseFloat(style.paddingInlineStart)
    }
    // A field's two tags and where they sit in it.
    const tagsIn = (field: Element) => {
        const [first, second] = [...field.querySelectorAll('nb-tag')]
        const outer = box(field)
        return {
            height: box(first).height,
            text: getComputedStyle(first).fontSize,
            top: box(first).top - outer.top,
            start: box(first).left - outer.left,
            between: box(second).left - box(first).right
        }
    }

    // Equal to the half pixel a row centred in an odd height may move.
    const near = (actual: number, expected: number, label: string) =>
        expect(Math.abs(actual - expected), `${label}: ${actual} against ${expected}`).toBeLessThanOrEqual(0.5)

    it('should draw a select\'s tags as a tag input\'s: as large, as far from its top and from each other', () => {
        for (const theme of THEMES) {
            for (const size of SIZES) {
                const at = row(theme, size)
                const select = tagsIn(at.querySelector('nb-select.chips .select-button') as Element)
                const input = tagsIn(at.querySelector('nb-tag-list.tags') as Element)
                const label = `${theme} ${size}`
                expect(select.text, label).toBe(input.text)
                near(select.height, input.height, `${label} height`)
                near(select.top, input.top, `${label} top`)
                near(select.between, input.between, `${label} between`)
            }
        }
    })

    it('should keep a select with a row of tags and a tag input as tall as a select with a value and a field', () => {
        for (const theme of THEMES) {
            for (const size of SIZES) {
                const at = row(theme, size)
                const label = `${theme} ${size}`
                near(box(at.querySelector('nb-select.chips .select-button')).height,
                    box(at.querySelector('nb-select.single .select-button')).height, `${label} select`)
                const field = box(at.querySelector('input.field')).height
                near(box(at.querySelector('nb-tag-list.tags')).height, field, `${label} tags`)
                near(box(at.querySelector('nb-tag-list.empty')).height, field, `${label} empty`)
            }
        }
    })

    it('should start a select\'s tags where its text starts, and a tag input\'s tags and text where a field\'s does', () => {
        for (const theme of THEMES) {
            for (const size of SIZES) {
                const at = row(theme, size)
                const label = `${theme} ${size}`
                near(tagsIn(at.querySelector('nb-select.chips .select-button') as Element).start,
                    textStart(at.querySelector('nb-select.single .select-button')), `${label} select`)
                const start = textStart(at.querySelector('input.field'))
                near(tagsIn(at.querySelector('nb-tag-list.tags') as Element).start, start, `${label} tags`)
                const empty = at.querySelector('nb-tag-list.empty') as Element
                const input = empty.querySelector('input') as Element
                near(box(input).left + textStart(input) - box(empty).left, start, `${label} empty`)
            }
        }
    })

    it('should give grey tags text that reads on their fill, on the cards and in a select', () => {
        for (const theme of THEMES) {
            const at = row(theme, 'medium')
            for (const tag of [at.querySelector('nb-tag-list.tags nb-tag'), at.querySelector('nb-select.chips nb-tag')]) {
                expect(contrast(tag as Element), theme).toBeGreaterThanOrEqual(4.5)
            }
        }
    })
})
