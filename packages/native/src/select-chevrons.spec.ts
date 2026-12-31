import { Component, ViewEncapsulation, viewChildren } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbOptionComponent, NbSelectComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// A select in each look.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        <nb-select aria-label="Court" style="width: 12rem"><nb-option value="1">Court 1</nb-option></nb-select>
      </div>
    }
  `,
    styleUrl: './select-chevrons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSelectComponent, NbOptionComponent]
})
class SelectsComponent {
    readonly looks = LOOKS
    readonly selects = viewChildren(NbSelectComponent)
}

describe('A select\'s chevron', () => {
    it('should be iOS\'s and macOS\'s up-and-down pair under their looks, still while open, and Lyra\'s turning chevron elsewhere', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(SelectsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const icon = (look: string) => {
            const found = element.querySelector(`[data-look="${look}"] .select-button > nb-icon`)
            expect(found, look).toBeTruthy()
            return found as HTMLElement
        }
        // Turned over: the matrix's first value, the cosine of its rotation, is -1.
        const turned = (look: string) => Number(/matrix\(([^,]+)/.exec(getComputedStyle(icon(look)).transform)?.[1] ?? 1) < 0

        for (const look of LOOKS) {
            const style = getComputedStyle(icon(look))
            const svg = icon(look).querySelector('svg')
            const upDown = look === 'ios' || look === 'macos'
            expect(style.maskImage.includes('data:image/svg+xml'), look).toBe(upDown)
            expect(svg && getComputedStyle(svg).visibility, look).toBe(upDown ? 'hidden' : 'visible')
            expect(turned(look), look).toBe(false)
        }

        for (const select of fixture.componentInstance.selects()) {
            select.show()
        }
        fixture.detectChanges()
        await fixture.whenStable()
        for (const look of LOOKS) {
            expect(turned(look), look).toBe(look !== 'ios' && look !== 'macos')
        }
        fixture.destroy()
    })
})
