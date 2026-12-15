import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbTagComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-default">
    <div class="themed" style="--tag-filled-basic-text-color: rgb(4, 5, 6); --tag-filled-basic-selected-text-color: rgb(1, 2, 3)">
      <nb-tag class="plain" appearance="filled" status="basic" text="Greek" />
      <nb-tag class="chosen" appearance="filled" status="basic" text="Cyrillic" selected />
    </div>
    <!-- As a custom status without a selected text colour of its own. -->
    <div class="unset" style="--tag-filled-basic-text-color: rgb(4, 5, 6); --tag-filled-basic-selected-text-color: initial">
      <nb-tag class="chosen" appearance="filled" status="basic" text="Latin" selected />
    </div>
    </div>
  `,
    styleUrl: './tag-list-size.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTagComponent]
})
class TagsComponent {}

describe('A filled tag that is selected', () => {
    it('should take its own text colour, else the tag\'s', async () => {
        TestBed.configureTestingModule({ imports: [TagsComponent],
            providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(TagsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element: HTMLElement = fixture.nativeElement
        // After the colour's transition.
        await new Promise((resolve) => setTimeout(resolve, 300))
        const color = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).color

        expect(color('.themed .chosen')).toBe('rgb(1, 2, 3)')
        expect(color('.themed .plain')).toBe('rgb(4, 5, 6)')
        expect(color('.unset .chosen')).toBe('rgb(4, 5, 6)')
        fixture.destroy()
    })
})
