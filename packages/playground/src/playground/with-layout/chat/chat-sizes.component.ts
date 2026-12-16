import { Component } from '@angular/core'
import {
    NbChatComponent,
    NbChatFormComponent,
    NbChatMessageComponent,
    NbChatMessageFile,
    NbComponentSize
} from '@liquid-js/lyr-core'

interface ChatMessage {
    text: string
    date: Date
    reply: boolean
    type?: string
    files?: NbChatMessageFile[]
    user: { name: string, avatar: string }
}

interface Chat {
    title: string
    size: NbComponentSize
    messages: ChatMessage[]
}

@Component({
    selector: 'nb-chat-sizes',
    styles: [
        `
      :host {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2rem;
      }
      nb-chat {
        flex: 1 1 18rem;
        max-width: 500px;
      }
    `
    ],
    templateUrl: './chat-size.component.html',
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent]
})
export class ChatSizesComponent {
    readonly chats: Chat[] = [
        {
            title: 'Lyra Conversational UI Small',
            messages: [
                {
                    text: 'Small!',
                    date: new Date(),
                    reply: true,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ],
            size: 'small'
        },
        {
            title: 'Lyra Conversational UI Medium',
            messages: [
                {
                    text: 'Medium!',
                    date: new Date(),
                    reply: true,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ],
            size: 'large'
        }
    ]

    sendMessage(messages: ChatMessage[], event: { message: string }) {
        messages.push({
            text: event.message,
            date: new Date(),
            reply: true,
            user: {
                name: 'John Doe',
                avatar: 'assets/showcase/people/noah-davis.webp'
            }
        })
    }
}
