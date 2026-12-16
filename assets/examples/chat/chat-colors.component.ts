import { Component } from '@angular/core'
import {
    NbChatComponent,
    NbChatFormComponent,
    NbChatMessageComponent,
    NbChatMessageFile,
    NbComponentStatus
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
    status: NbComponentStatus
    messages: ChatMessage[]
}

@Component({
    selector: 'nb-chat-colors',
    templateUrl: './chat-colors.component.html',
    styles: [
        `
      /* As many chats in a row as fit at a readable width, the rest below. */
      :host {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
        gap: 1.5rem;
      }
    `
    ],
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent]
})
export class ChatColorsComponent {
    readonly chats: Chat[] = [
        {
            status: 'success',
            title: 'Lyra Conversational UI Success',
            messages: [
                {
                    text: 'Success!',
                    date: new Date(),
                    reply: false,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ]
        },
        {
            status: 'danger',
            title: 'Lyra Conversational UI Danger',
            messages: [
                {
                    text: 'Danger!',
                    date: new Date(),
                    reply: false,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ]
        },
        {
            status: 'primary',
            title: 'Lyra Conversational UI Primary',
            messages: [
                {
                    text: 'Primary!',
                    date: new Date(),
                    reply: false,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ]
        },
        {
            status: 'info',
            title: 'Lyra Conversational UI Info',
            messages: [
                {
                    text: 'Info!',
                    date: new Date(),
                    reply: false,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ]
        },
        {
            status: 'warning',
            title: 'Lyra Conversational UI Warning',
            messages: [
                {
                    text: 'Warning!',
                    date: new Date(),
                    reply: false,
                    user: {
                        name: 'Bot',
                        avatar: 'assets/showcase/chat/bot.svg'
                    }
                }
            ]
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
