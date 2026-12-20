import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbIconComponent, NbOptionComponent, NbSelectComponent, NbSelectLabelComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-red-chevrons">
      @for (appearance of appearances; track appearance) {
        <nb-select [appearance]="appearance" [selected]="'folder'" [class]="appearance">
          <nb-select-label><span style="color: rgb(0, 0, 255)"><nb-icon icon="close-outline" pack="essentials" class="own" /></span> Folder</nb-select-label>
          <nb-option value="folder">Folder</nb-option>
        </nb-select>
      }
    </div>
  `,
    styleUrl: './select-label-icons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbSelectComponent, NbSelectLabelComponent, NbOptionComponent, NbIconComponent]
})
class LabelIconsHostComponent {
    protected readonly appearances = ['outline', 'filled', 'hero'] as const
}

describe('An icon in a select\'s label', () => {
    it('should keep its own colour, and the chevron the select\'s', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(LabelIconsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const appearance of ['outline', 'filled', 'hero']) {
            const color = (selector: string) => getComputedStyle(element.querySelector(`nb-select.${appearance} ${selector}`) as HTMLElement).color
            expect(color('.own')).toBe('rgb(0, 0, 255)')
            expect(color('.select-button > nb-icon')).toBe('rgb(255, 0, 0)')
        }
        fixture.destroy()
    })
})
