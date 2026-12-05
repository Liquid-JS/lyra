import { Component } from '@angular/core'
import {
    NbChatComponent,
    NbChatTitleDirective,
    NbChatMessageComponent,
    NbChatFormComponent
} from '@liquid-js/lyr-core'
import { ChatShowcaseService } from './chat-showcase.service'

@Component({
    templateUrl: './chat-template-title.component.html',
    providers: [ChatShowcaseService],
    styles: [
        `
      ::ng-deep nb-layout-column {
        justify-content: center;
        display: flex;
      }
      nb-chat {
        width: 500px;
      }
    `
    ],
    imports: [NbChatComponent, NbChatTitleDirective, NbChatMessageComponent, NbChatFormComponent]
})
export class ChatTemplateTitleComponent {
    messages: any[] = [
        {
            text: 'Custom template was provided as a title!',
            date: new Date(),
            reply: false,
            user: {
                name: 'Bot',
                avatar: 'assets/showcase/chat/bot.svg'
            }
        }
    ]

    sendMessage(event: { message: string }) {
        this.messages.push({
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
