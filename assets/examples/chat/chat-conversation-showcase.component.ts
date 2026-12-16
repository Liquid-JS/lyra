import { Component } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent, NbChatFormComponent, NbChatFormFile } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-chat-conversation-showcase',
    styles: [
        `
      :host {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2rem;
      }
      nb-chat {
        flex: 0 1 300px;
        min-width: 0;
      }
    `
    ],
    templateUrl: './chat-conversation-showcase.component.html',
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent]
})
export class ChatConversationShowcaseComponent {
    messages = new Array<any>()

    sendMessage(event: { message: string, files: NbChatFormFile[] }, userName: string, avatar: string, reply: boolean) {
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
            reply,
            type: files.length ? 'file' : 'text',
            files,
            user: {
                name: userName,
                avatar
            }
        })
    }
}
