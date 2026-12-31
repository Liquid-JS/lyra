import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbTagComponent, NbTagListComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's tags in every size: one that can't be removed, one that can, on its own and in a tag list, and an outlined
// one, left to right and right to left.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div [attr.dir]="dir" [attr.data-dir]="dir">
        @for (look of looks; track look) {
          <div [class]="'nb-theme-' + look" [attr.data-look]="look">
            @for (size of sizes; track size) {
              <div [attr.data-size]="size">
                <nb-tag [size]="size" text="Design" class="plain" />
                <nb-tag [size]="size" text="Design" removable removeIconPack="essentials" class="removable" />
                <nb-tag [size]="size" text="Design" appearance="outline" removable removeIconPack="essentials" class="outline" />
                <nb-tag-list [size]="size">
                  <nb-tag text="Design" removable removeIconPack="essentials" class="listed" />
                </nb-tag-list>
              </div>
            }
          </div>
        }
      </div>
    }
  `,
    styleUrl: './tag-remove.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTagComponent, NbTagListComponent]
})
class TagRemoveComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('A tag\'s remove button in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TagRemoveComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const tag = (dir: string, look: string, size: string, kind: string) =>
        element.querySelector(`[data-dir="${dir}"] [data-look="${look}"] [data-size="${size}"] nb-tag.${kind}`) as HTMLElement

    it('should leave a tag as tall as one without it, and draw the × as large as in a tag list', () => {
        for (const look of LOOKS) {
            for (const size of SIZES) {
                const plain = tag('ltr', look, size, 'plain').getBoundingClientRect().height
                expect(tag('ltr', look, size, 'removable').getBoundingClientRect().height, `${look} ${size}`).toBeCloseTo(plain, 0)
                const icon = (kind: string) => (tag('ltr', look, size, kind).querySelector('.nb-tag-remove nb-icon, nb-icon.nb-tag-remove') as Element)
                    .getBoundingClientRect().height
                expect(icon('removable'), `${look} ${size}`).toBeCloseTo(icon('listed'), 0)
            }
        }
    })

    it('should keep the button inside the tag\'s end, as far in as Lyra\'s own', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const size of SIZES) {
                    for (const kind of ['removable', 'outline']) {
                        const box = tag(dir, look, size, kind).getBoundingClientRect()
                        const button = (tag(dir, look, size, kind).querySelector('.nb-tag-remove') as Element).getBoundingClientRect()
                        const end = dir === 'ltr' ? box.right - button.right : button.left - box.left
                        expect(end, `${dir} ${look} ${size} ${kind}`).toBeGreaterThanOrEqual(4)
                    }
                }
            }
        }
    })
})
