import { Component, signal } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { NbListComponent, NbListItemComponent, NbListItemLinkDirective, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-list [arrowKeys]="arrowKeys()">
      <nb-list-item><button nbListItemLink type="button" class="inbox">Inbox</button></nb-list-item>
      <nb-list-item><button nbListItemLink type="button" class="drafts">Drafts</button></nb-list-item>
      <nb-list-item><button nbListItemLink type="button" class="hidden" tabindex="-1">Hidden</button></nb-list-item>
      <nb-list-item><a nbListItemLink href="#" class="link">Sent</a></nb-list-item>
    </nb-list>
  `,
    imports: [NbListComponent, NbListItemComponent, NbListItemLinkDirective]
})
class ButtonLinksComponent {
    readonly arrowKeys = signal(false)
}

describe('NbListItemLinkDirective on a button', () => {
    let fixture: ComponentFixture<ButtonLinksComponent>

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
        await new Promise((done) => setTimeout(done))
    }
    const tabindex = (selector: string) => (fixture.nativeElement as HTMLElement).querySelector(selector)?.getAttribute('tabindex')

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(ButtonLinksComponent)
        await render()
    })

    afterEach(() => fixture.destroy())

    it('should give a button a tabindex, so WebKit focuses it on a click, and leave the app\'s and a link\'s alone', () => {
        expect(tabindex('.inbox')).toBe('0')
        expect(tabindex('.drafts')).toBe('0')
        expect(tabindex('.hidden')).toBe('-1')
        expect(tabindex('.link')).toBeNull()
    })

    it('should leave arrowKeys one Tab stop, and its tabindex back when the keys go', async () => {
        fixture.componentInstance.arrowKeys.set(true)
        await render()
        expect(['.inbox', '.drafts', '.hidden', '.link'].map(tabindex)).toEqual(['0', '-1', '-1', '-1'])

        fixture.componentInstance.arrowKeys.set(false)
        await render()
        expect(['.inbox', '.drafts', '.hidden', '.link'].map(tabindex)).toEqual(['0', '0', '-1', null])
    })
})
