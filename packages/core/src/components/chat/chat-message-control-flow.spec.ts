import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbChatComponent, NbChatMessageComponent, NbChatFormComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-chat title="Support" [scrollBottom]="false">
      @for (message of messages; track $index) {
        @if (message.reply) {
          <nb-chat-message [message]="message.text" sender="Jane Doe" reply />
        } @else {
          <nb-chat-message [message]="message.text" sender="Alex Taylor" />
        }
      }
      <nb-chat-form />
    </nb-chat>
  `,
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent]
})
class ChatControlFlowHostComponent {
    readonly messages = [{ text: 'Is the order on its way?', reply: false }, { text: 'It left this morning.', reply: true }]
}

describe('A chat\'s messages', () => {
    it('should show when control flow chooses each one, e.g. an @if in an @for', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(ChatControlFlowHostComponent)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        expect(element.querySelectorAll('nb-chat .messages nb-chat-message').length).toBe(2)
        expect(element.querySelector('nb-chat .form nb-chat-form')).not.toBeNull()
    })
})
