import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbTagComponent, NbTagListComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 24rem">
      <nb-tag-list columns="4" aria-label="Times">
        @for (time of times; track time) {
        <nb-tag [text]="time" />
        }
      </nb-tag-list>
    </div>
  `,
    styleUrl: './tag-list-size.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTagComponent, NbTagListComponent]
})
class TagColumnsHostComponent {
    readonly times = ['10:00', '10:30', '11:00', '11:30', '12:00 · 4 left', '13:00']
}

describe('nb-tag-list columns', () => {
    it('should lay its tags out in columns of one width, each tag filling its column', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TagColumnsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const boxes = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nb-tag'), (tag) => tag.getBoundingClientRect())

        const widths = new Set(boxes.map((box) => Math.round(box.width)))
        expect(widths.size).toBe(1)
        // Four to a row: the fifth starts the next one, under the first.
        expect(new Set(boxes.slice(0, 4).map((box) => Math.round(box.top))).size).toBe(1)
        expect(boxes[4].top).toBeGreaterThan(boxes[0].top)
        expect(Math.round(boxes[4].left)).toBe(Math.round(boxes[0].left))
        fixture.destroy()
    })
})
