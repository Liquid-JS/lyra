import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/**
 * A message, a reply and a message with a picture in a chat, tagged once they're shown, for a design to compose a
 * conversation of its own.
 */
@Component({
    template: `
        <div class="specimens">
            <nb-chat title="Support"
                [scrollBottom]="false"
                style="width: 28rem; height: 24rem">
                <nb-chat-message message="Sorry about that. Which address should it show?"
                    sender="Alex Taylor"
                    [date]="sent" />
                <nb-chat-message message="My invoice shows the wrong address."
                    sender="Jane Doe"
                    [date]="sent"
                    [reply]="true" />
                <nb-chat-message message="Thanks, I'll fix both of them now."
                    sender="Alex Taylor"
                    [date]="sent"
                    [avatar]="picture" />
            </nb-chat>
        </div>
    `,
    imports: [NbChatComponent, NbChatMessageComponent]
})
export class ChatMessageSpecimenComponent {
    readonly sent = new Date(2026, 2, 18, 9, 30)
    readonly picture = '/assets/design-kit/avatar.png'

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => {
            const messages = Array.from(host.querySelectorAll('nb-chat-message'))
            messages.forEach((message, index) => message.setAttribute('data-kit', kit('chat-message', { reply: index === 1, avatar: index === 2 ? 'image' : 'initials' })))
        })
    }
}
