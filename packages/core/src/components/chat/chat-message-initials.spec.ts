import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbChatComponent, NbChatMessageComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-chat title="Keep Hill Ward">
      <nb-chat-message class="named" message="Doors open at 18:45" sender="Cllr Owen Pryce" />
      <nb-chat-message class="given" message="Doors open at 18:45" sender="Cllr Owen Pryce" initials="OP" />
    </nb-chat>
  `,
    imports: [NbChatComponent, NbChatMessageComponent]
})
class MessagesComponent {}

describe('A chat message without an avatar', () => {
    it('should show its sender\'s initials, or those it\'s given', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(MessagesComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const initials = (selector: string) => (fixture.nativeElement.querySelector(`${selector} nb-chat-avatar`) as HTMLElement).textContent?.trim()
        expect(initials('.named')).toBe('CO')
        expect(initials('.given')).toBe('OP')
    })
})
