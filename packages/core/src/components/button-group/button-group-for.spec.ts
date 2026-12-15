import { Component, signal } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    @if (shown()) {
      <nb-button-group size="small" shape="round" appearance="filled" status="primary" [value]="view()" (valueChange)="view.set($event ?? 'upcoming')">
        @for (option of options(); track option.value) {
          <button nbButtonToggle [value]="option.value">{{ option.title }}</button>
        }
      </nb-button-group>
    }
  `,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
class ForHostComponent {
    readonly shown = signal(true)
    readonly view = signal('calendar')
    readonly options = signal([
        { value: 'upcoming', title: 'Upcoming' },
        { value: 'calendar', title: 'Calendar' },
        { value: 'joined', title: 'Joined' }
    ])
}

describe('nb-button-group with toggles from @for', () => {
    it('should press the value\'s toggle and follow clicks', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(ForHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
        const buttons = [...(fixture.nativeElement as HTMLElement).querySelectorAll('button')]
        // The value's toggle is pressed, in the group's status; the others are basic, as written out one by one.
        expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false'])
        expect(buttons.map((b) => b.classList.contains('status-primary'))).toEqual([false, true, false])
        expect(fixture.componentInstance.view()).toBe('calendar')

        buttons[2].click()
        fixture.detectChanges()
        await fixture.whenStable()
        expect(fixture.componentInstance.view()).toBe('joined')
        expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'true'])
    })
})
