import { Component } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent, NbChatFormComponent, NbChatFormFile } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-chat-drop',
    styles: [
        `
      :host {
        display: flex;
        justify-content: center;
      }
      nb-chat {
        width: 500px;
        height: clamp(24rem, 80cqw, 40rem);
      }
    `
    ],
    templateUrl: './chat-drop.component.html',
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent]
})
export class ChatDropComponent {
    messages: any[] = [
        {
            text: 'Drag & drop a file or a group of files.',
            date: new Date(),
            reply: true,
            user: {
                name: 'Bot',
                avatar: 'assets/showcase/chat/bot.svg'
            }
        }
    ]

    sendMessage(event: { message: string, files: NbChatFormFile[] }) {
        const files = !event.files
            ? []
            : event.files.map((file) => ({
                url: file.src,
                type: file.type,
                icon: 'file-text-outline'
            }))

        this.messages.push({
            text: event.message,
            date: new Date(),
            files,
            type: files.length ? 'file' : 'text',
            reply: true,
            user: {
                name: 'John Doe',
                avatar: 'assets/showcase/people/noah-davis.webp'
            }
        })
    }
}
