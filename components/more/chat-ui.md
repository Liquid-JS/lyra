# Chat UI

## NbChatComponent

A chat: a titled list of messages with a form to send one.

Main features:
- message types: text, files and images, quotes, maps, and custom ones with their own templates
- drag & drop and pasting of images and files, with previews
- statuses, sizes and appearances

Here's a complete example built as a bot-like app. Type `help` to receive the different message types.

### Example: Showcase

`chat/chat-showcase.component.ts`:

```ts
import { Component, inject, signal } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent, NbChatFormComponent, NbChatFormFile } from '@liquid-js/lyr-core'
import { ChatShowcaseService } from './chat-showcase.service'

@Component({
    selector: 'nb-chat-showcase',
    templateUrl: './chat-showcase.component.html',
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
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent]
})
export class ChatShowcaseComponent {
    protected readonly chatShowcaseService = inject(ChatShowcaseService)

    readonly messages = signal<any[]>(this.chatShowcaseService.loadMessages())

    sendMessage(event: { message: string, files: NbChatFormFile[] }) {
        const files = !event.files
            ? []
            : event.files.map((file) => ({
                url: file.src,
                type: file.type,
                icon: 'file-text-outline'
            }))

        const message = {
            text: event.message,
            date: new Date(),
            reply: true,
            type: files.length ? 'file' : 'text',
            files,
            user: {
                name: 'John Doe',
                avatar: 'https://i.gifer.com/no.gif'
            }
        }
        this.messages.update((messages) => [...messages, message])
        const botReply = this.chatShowcaseService.reply(event.message)
        if (botReply) {
            setTimeout(() => {
                this.messages.update((messages) => [...messages, botReply])
            }, 500)
        }
    }
}
```

`chat/chat-showcase.component.html`:

```html
<nb-chat title="Lyra Conversational UI"
    size="large">
    @for (msg of messages(); track msg) {
    <nb-chat-message [type]="msg.type"
        [message]="msg.text"
        [reply]="msg.reply"
        [sender]="msg.user.name"
        [date]="msg.date"
        [files]="msg.files"
        [quote]="msg.quote"
        [latitude]="msg.latitude"
        [longitude]="msg.longitude"
        [avatar]="msg.user.avatar" />
    }
    <nb-chat-form (send)="sendMessage($event)"
        dropFiles />
</nb-chat>
```

`chat/chat-showcase.service.ts`:

```ts
import { Service } from '@angular/core'

import { messages } from './messages'
import { botReplies, gifsLinks, imageLinks } from './bot-replies'

@Service({ autoProvided: false })
export class ChatShowcaseService {

    loadMessages() {
        return messages
    }

    loadBotReplies() {
        return botReplies
    }

    reply(message: string) {
        const botReply: any = this.loadBotReplies()
            .find((reply: any) => message.search(reply.regExp) !== -1)

        if (botReply.reply.type === 'quote') {
            botReply.reply.quote = message
        }

        if (botReply.type === 'gif') {
            botReply.reply.files[0].url = gifsLinks[Math.floor(Math.random() * gifsLinks.length)]
        }

        if (botReply.type === 'pic') {
            botReply.reply.files[0].url = imageLinks[Math.floor(Math.random() * imageLinks.length)]
        }

        if (botReply.type === 'group') {
            botReply.reply.files[1].url = gifsLinks[Math.floor(Math.random() * gifsLinks.length)]
            botReply.reply.files[2].url = imageLinks[Math.floor(Math.random() * imageLinks.length)]
        }

        botReply.reply.text = botReply.answerArray[Math.floor(Math.random() * botReply.answerArray.length)]
        return { ...botReply.reply }
    }
}
```

The messages are a `log` region named by the title, which scrolls by keyboard, and new messages animate in and
scroll into view.

Basic chat configuration and usage:
```ts
<nb-chat title="Lyra Conversational UI">
  @for (msg of messages; track msg) {
    <nb-chat-message [type]="msg.type"
                     [message]="msg.text"
                     [reply]="msg.reply"
                     [sender]="msg.user.name"
                     [date]="msg.date"
                     [files]="msg.files"
                     [quote]="msg.quote"
                     [latitude]="msg.latitude"
                     [longitude]="msg.longitude"
                     [avatar]="msg.user.avatar">
    </nb-chat-message>
  }

  <nb-chat-form (send)="sendMessage($event)" dropFiles>
  </nb-chat-form>
</nb-chat>
```
### Installation

Import `NbChatComponent`, `NbChatMessageComponent`, `NbChatFormComponent` into your standalone component:
```ts
@Component({
  imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent],
})
export class PageComponent { }
```

A chat needs no provider. Its options, the Google Maps key that map messages take, come from `provideNbChat()` in
the application providers, where an app has map messages:
```ts
bootstrapApplication(AppComponent, {
  providers: [provideNbChat({ messageGoogleMapKey: 'MAP_KEY' })],
});
```
In a lazy loaded route, add `provideNbChat()` to the route's `providers` instead, so the route gets its own instance.

With NgModules:

Import `NbChatModule` to your feature module.
```ts
@NgModule({
  imports: [
    // ...
    NbChatModule,
  ],
})
export class PageModule { }
```

If you need to provide an API key for a `map` message type (which is required by Google Maps)
you may use `NbChatModule.forRoot({ ... })` call if this is a global app configuration
or `NbChatModule.forChild({ ... })` for a feature module configuration:

```ts
@NgModule({
  imports: [
    // ...
    NbChatModule.forRoot({ messageGoogleMapKey: 'MAP_KEY' }),
  ],
})
export class AppModule { }
```

### Usage

There are three main components:
```ts
<nb-chat>
</nb-chat> // chat container

<nb-chat-form>
</nb-chat-form> // chat form with drag&drop files feature

<nb-chat-message>
</nb-chat-message> // chat message, available multiple types
```

An `nbChatTitle` template replaces the `title` text:

### Example: Custom template as a title

`chat/chat-template-title.component.ts`:

```ts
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
                avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                avatar: 'https://techcrunch.com/wp-content/uploads/2015/08/safe_image.gif'
            }
        })
    }
}
```

`chat/chat-template-title.component.html`:

```html
<nb-chat size="small">
    <ng-template nbChatTitle
        [context]="{ text: 'some text to pass into template' }"
        let-data>
        <div>Chat title content from template. Here is the text provided via context: "{{ data.text }}"</div>
    </ng-template>

    @for (msg of messages; track msg) {
    <nb-chat-message [type]="msg.type"
        [message]="msg.text"
        [reply]="msg.reply"
        [sender]="msg.user.name"
        [date]="msg.date"
        [files]="msg.files"
        [quote]="msg.quote"
        [latitude]="msg.latitude"
        [longitude]="msg.longitude"
        [avatar]="msg.user.avatar" />
    }
    <nb-chat-form (send)="sendMessage($event)"
        dropFiles />
</nb-chat>
```

`chat/chat-showcase.service.ts`, as above.

A conversation between two users, with `reply` marking one side's messages:

### Example: Conversation

`chat/chat-conversation-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent, NbChatFormComponent, NbChatFormFile } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-chat-conversation-showcase',
    styles: [
        `
      ::ng-deep nb-layout-column {
        display: flex;
        justify-content: center;
      }
      :host {
        display: flex;
      }
      nb-chat {
        width: 300px;
        margin: 1rem;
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
```

`chat/chat-conversation-showcase.component.html`:

```html
<nb-chat title="Jake"
    size="medium"
    status="warning">
    @for (message of messages; track message) {
    <nb-chat-message [type]="message.type"
        [message]="message.text"
        [reply]="message.reply"
        [sender]="message.user.name"
        [date]="message.date"
        [files]="message.files"
        [quote]="message.quote"
        [latitude]="message.latitude"
        [longitude]="message.longitude"
        [avatar]="message.user.avatar" />
    }
    <nb-chat-form (send)="sendMessage($event, 'Jake', 'http://www.reactiongifs.com/r/wnd1.gif', true)"
        [showButton]="false"
        dropFiles />
</nb-chat>
<nb-chat title="John"
    size="medium"
    status="success">
    @for (message of messages; track message) {
    <nb-chat-message [type]="message.type"
        [message]="message.text"
        [reply]="!message.reply"
        [sender]="message.user.name"
        [date]="message.date"
        [files]="message.files"
        [quote]="message.quote"
        [latitude]="message.latitude"
        [longitude]="message.longitude"
        [avatar]="message.user.avatar" />
    }
    <nb-chat-form (send)="sendMessage($event, 'John', 'https://i.gifer.com/no.gif', false)"
        [showButton]="false"
        dropFiles />
</nb-chat>
```

`status` colours the header and the form:

### Example: Colored Chat

`chat/chat-colors.component.ts`:

```ts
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
      ::ng-deep nb-layout-column {
        justify-content: center;
        display: flex;
      }
      nb-chat {
        width: 500px;
        margin: 0.5rem 0 2rem 2rem;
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
                        avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                        avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                        avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                        avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                        avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                avatar: 'https://techcrunch.com/wp-content/uploads/2015/08/safe_image.gif'
            }
        })
    }
}
```

`chat/chat-colors.component.html`:

```html
@for (chat of chats; track chat) {
<nb-chat [title]="chat.title"
    [status]="chat.status"
    size="small">
    @for (msg of chat.messages; track msg) {
    <nb-chat-message [type]="msg.type"
        [message]="msg.text"
        [reply]="msg.reply"
        [sender]="msg.user.name"
        [date]="msg.date"
        [files]="msg.files"
        [avatar]="msg.user.avatar" />
    }
    <nb-chat-form (send)="sendMessage(chat.messages, $event)" />
</nb-chat>
}
```

`size` gives the chat a fixed height:

### Example: Chat Sizes

`chat/chat-sizes.component.ts`:

```ts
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
      ::ng-deep nb-layout-column {
        justify-content: center;
        display: flex;
      }
      nb-chat {
        width: 500px;
        margin: 0.5rem 0 2rem 2rem;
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
                        avatar: 'https://i.gifer.com/no.gif'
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
                        avatar: 'https://s3.amazonaws.com/pix.iemoji.com/images/emoji/apple/ios-12/256/robot-face.png'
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
                avatar: 'https://techcrunch.com/wp-content/uploads/2015/08/safe_image.gif'
            }
        })
    }
}
```

A chat looks like a card, to sit among them in a page. One that floats over the page, e.g. opened from a button in
a corner, has a shadow instead of a border with `appearance="floating"`:

### Example: Floating Chat

`chat/chat-floating.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbChatComponent,
    NbChatFormComponent,
    NbChatMessageComponent,
    NbIconComponent
} from '@liquid-js/lyr-core'

interface Message {
    text: string
    date: Date
    reply: boolean
    sender: string
}

@Component({
    selector: 'nb-chat-floating',
    template: `
    <p>Questions about your order? Our support team is online from 9 am to 5 pm.</p>

    @if (open()) {
    <nb-chat appearance="floating"
      title="Support"
      size="medium"
      class="floating-chat">
      @for (message of messages(); track message) {
      <nb-chat-message [message]="message.text"
        [reply]="message.reply"
        [sender]="message.sender"
        [date]="message.date" />
      }
      <nb-chat-form (send)="send($event.message)" />
    </nb-chat>
    }

    <button nbButton
      type="button"
      status="primary"
      shape="round"
      size="large"
      class="chat-toggle"
      [attr.aria-label]="open() ? 'Close the chat' : 'Chat with support'"
      [attr.aria-expanded]="open()"
      (click)="open.set(!open())">
      <nb-icon [icon]="open() ? 'close-outline' : 'message-circle-outline'" />
    </button>
  `,
    styles: [
        `
      :host {
        display: block;
        min-height: 36rem;
      }

      .floating-chat {
        position: fixed;
        inset-inline-end: 1.5rem;
        bottom: 6rem;
        width: min(22rem, calc(100vw - 3rem));
      }

      .chat-toggle {
        position: fixed;
        inset-inline-end: 1.5rem;
        bottom: 1.5rem;
      }
    `
    ],
    imports: [NbButtonComponent, NbChatComponent, NbChatFormComponent, NbChatMessageComponent, NbIconComponent]
})
export class ChatFloatingComponent {
    readonly open = signal(true)
    readonly messages = signal<Message[]>([
        { text: 'Hi! How can we help?', date: new Date(), reply: false, sender: 'Jane Doe' }
    ])

    send(text: string) {
        this.messages.update((messages) => [...messages, { text, date: new Date(), reply: true, sender: 'You' }])
    }
}
```

# Custom message types

Besides built-in message types, you could provide custom ones with their own template to render.
As an example, let's add the `link` message type.
<br>
First, you need to provide a template for the `link` message type:
```html
<nb-chat>
  <a *nbCustomMessage="'link'" href="https://example.com">example.com</a>
</nb-chat>
```
Then, add the `nb-chat-message` component with the `link` type:
```html
<nb-chat>
  <a *nbCustomMessage="'link'" href="https://example.com">example.com</a>
  <nb-chat-message type="link"></nb-chat-message>
</nb-chat>
```

<div class="note note-warning">
  <div class="note-title">Important!</div>
  <div class="note-body">
    Custom chat messages must be defined before the `nb-chat-message`.
  </div>
</div>

Custom message templates could have arbitrary data associated with them. Let's extract hardcoded link
href and text. To pass some data to the custom message template, use the `customMessageData` input
of the `nb-chat-message` component:
```html
...
<nb-chat-message type="link" [customMessageData]="{ href: 'https://example.com', text: 'example.com' }">
</nb-chat-message>
...
```
When `customMessageData` is set, this object would become a template context and you'll be able
to reference it via `let varName` syntax:
```html
<a *nbCustomMessage="'link'; let data" [href]="data.href">{{ data.text }}</a>
```

That's it, full example will look like this:
```html
<nb-chat title="Lyra Conversational UI">
  <a *nbCustomMessage="'link'; let data" [href]="data.href">{{ data.text }}</a>
  <nb-chat-message type="link" [customMessageData]="{ href: 'https://example.com', text: 'example.com' }">
  </nb-chat-message>
</nb-chat>
```

If you want to style your custom template from the ground up you could turn off generic message styling
(such as round borders, color, background, etc.) via the `noStyles` input:
```html
  <div *nbCustomMessage="'my-custom-type'; noStyles: true">...</div>
```
When you decide to use your own styles, the `isReply` property of the custom message template context
would come in handy. This property allows you to determine whether the message is a reply or not.
For example, to change link text color (as replies have a different background):
```html
<a *nbCustomMessage="'link'; let data; let isReply=isReply"
   [href]="data.href"
   [class.link-control]="!isReply">
  {{ data.label }}
</a>
```

Below, you could find a more complex example with multiple custom message types:

### Example: Custom message

`chat/chat-custom-message.component.ts`:

```ts
import { Component, OnInit } from '@angular/core'
import {
    NbChatComponent,
    NbChatCustomMessageDirective,
    NbButtonComponent,
    NbChatMessageComponent,
    NbChatFormComponent
} from '@liquid-js/lyr-core'
import { ChatCustomMessageTableComponent } from './components/chat-custom-message-table.component'

@Component({
    templateUrl: './chat-custom-message.component.html',
    styleUrls: ['./chat-custom-message.component.scss'],
    imports: [
        NbChatComponent,
        NbChatCustomMessageDirective,
        NbButtonComponent,
        ChatCustomMessageTableComponent,
        NbChatMessageComponent,
        NbChatFormComponent
    ]
})
export class ChatCustomMessageComponent implements OnInit {

    readonly tableData = {
        columns: ['First Name', 'Last Name', 'Age'],
        rows: [
            { firstName: 'Robert', lastName: 'Baratheon', age: 46 },
            { firstName: 'Jaime', lastName: 'Lannister', age: 31 }
        ]
    }

    messages = new Array<any>()

    ngOnInit() {
        this.loadMessages()
    }

    sendMessage(event: any) {
        this.messages.push({
            text: event.message,
            date: new Date(),
            reply: true,
            type: 'text',
            user: {
                name: 'John Smith',
                avatar: 'https://i.gifer.com/no.gif'
            }
        })
    }

    private loadMessages() {
        this.messages = [
            {
                type: 'link',
                text: 'Now you able to use links!',
                customMessageData: {
                    href: 'https://liquid-js.github.io/lyra/',
                    text: 'Go to Lyra'
                },
                reply: false,
                date: new Date(),
                user: {
                    name: 'Jane Doe',
                    avatar: 'https://i.gifer.com/no.gif'
                }
            },
            {
                type: 'link',
                customMessageData: {
                    href: 'https://github.com/Liquid-JS/lyra',
                    text: 'Go to Lyra on GitHub'
                },
                reply: true,
                date: new Date(),
                user: {
                    name: 'Richard Roe',
                    avatar: 'https://i.gifer.com/no.gif'
                }
            },
            {
                type: 'button',
                customMessageData: 'Click to scroll down',
                reply: false,
                date: new Date(),
                user: {
                    name: 'Mary Major',
                    avatar: ''
                }
            },
            {
                type: 'table',
                text: 'Now let\'s try to add a table',
                customMessageData: this.tableData,
                reply: false,
                date: new Date(),
                user: {
                    name: 'Sam Taylor',
                    avatar: 'https://i.gifer.com/no.gif'
                }
            },
            {
                type: 'table',
                text: 'And one more table but now in the reply',
                customMessageData: this.tableData,
                reply: true,
                date: new Date(),
                user: {
                    name: 'Sam Taylor',
                    avatar: 'https://i.gifer.com/no.gif'
                }
            }
        ]
    }
}
```

`chat/chat-custom-message.component.html`:

```html
<nb-chat #chatComponent
    title="Lyra Conversational UI"
    size="large"
    [scrollBottom]="false">

    <a *nbCustomMessage="'link'; let data"
        [href]="data.href"
        target="_blank">
        {{ data.text }}
    </a>

    <div *nbCustomMessage="'button'; let buttonText">
        <p class="text-control button-custom-message-text">Wow! Button in a message!</p>
        <button nbButton
            status="control"
            (click)="chatComponent.scrollListBottom()">
            {{ buttonText }}
        </button>
    </div>

    <nb-custom-message-table *nbCustomMessage="'table'; noStyles: true; let tableData; let isReply=isReply"
        [columns]="tableData.columns"
        [rows]="tableData.rows"
        [isReply]="isReply" />

    @for (msg of messages; track msg) {
    <nb-chat-message [type]="msg.type"
        [message]="msg.text"
        [reply]="msg.reply"
        [sender]="msg.user.name"
        [date]="msg.date"
        [customMessageData]="msg.customMessageData" />
    }

    <nb-chat-form (send)="sendMessage($event)"
        [dropFiles]="false" />

</nb-chat>
```

`chat/chat-custom-message.component.scss`:

```scss
nb-chat {
    width: 500px;
    margin: 0 auto;
}

img {
    width: 100%;
    height: auto;
}

.button-custom-message-text {
    margin-top: 0;
}
```

`chat/components/chat-custom-message-table.component.ts`:

```ts
import { Component, input } from '@angular/core'

@Component({
    selector: 'nb-custom-message-table',
    templateUrl: './chat-custom-message-table.component.html',
    styleUrls: ['./chat-custom-message-table.component.scss'],
    host: { '[class.reply]': 'isReply()' }
})
export class ChatCustomMessageTableComponent {
    readonly columns = input<string[]>([])

    readonly rows = input<Array<{ firstName: string, lastName: string, age: number }>>([])

    readonly isReply = input<boolean>()
}
```

`chat/components/chat-custom-message-table.component.html`:

```html
<table>
    <thead>
        <tr>
            @for (column of columns(); track column) {
            <th>{{ column }}</th>
            }
        </tr>
    </thead>

    <tbody>
        @for (row of rows(); track row) {
        <tr>
            <td>{{ row.firstName }}</td>
            <td>{{ row.lastName }}</td>
            <td>{{ row.age }}</td>
        </tr>
        }
    </tbody>
</table>
```

`chat/components/chat-custom-message-table.component.scss`:

```scss
@use "@liquid-js/lyr-core/styles/theming" as *;

:host {
    display: block;
    margin-top: 0.5rem;
    padding: 1rem;
    border-radius: 0.5rem;
}

:host(.reply) {
    background: nb-theme(background-basic-color-2);
    @include nb-ltr(border-top-right-radius, 0);
    @include nb-rtl(border-top-left-radius, 0);
}

:host(:not(.reply)) {
    background: nb-theme(background-primary-color-1);
    color: nb-theme(text-control-color);
    @include nb-ltr(border-top-left-radius, 0);
    @include nb-rtl(border-top-right-radius, 0);
}

table {
    width: 100%;
}
```

### Inputs

- `appearance`: `NbContainerAppearance | undefined` — Chat appearance: `outline`, a card's border, or `floating`, a shadow instead, for a chat over the page, e.g. opened from a button in a corner.
- `noMessagesPlaceholder`: `string` — Text shown while there are no messages; "No messages yet." by default.
- `scrollBottom`: `boolean` — Scrolls to the latest message as messages arrive (default).
- `size`: `NbComponentSize` — A fixed height: `tiny`, `small`, `medium`, `large` or `giant`. Unset by default.
- `status`: `NbComponentOrCustomStatus` — Colours the header and the form: `basic` (default), `primary`, `success`, `info`, `warning`, `danger`, `control` or a custom status.
- `title`: `string` — The title in the header, which also names the list of messages; an `nbChatTitle` template replaces it.

### Properties

- `appearance`: `WritableSignal<NbContainerAppearance>` — The appearance in use: the input's, the app's default, or 'outline'.

### Methods

- `scrollListBottom(): void`
- `updateView(): void`

### Theme variables

- `chat-background-color`: `#ffffff`, following `background-basic-color-1`
- `chat-border-width`: `0.0625rem`, following `card-border-width`
- `chat-border-style`: `solid`, following `card-border-style`
- `chat-border-color`: `#e4e9f2`, following `card-border-color`
- `chat-border-radius`: `0.25rem`, following `card-border-radius`
- `chat-shadow`: `none`, following `card-shadow`
- `chat-floating-shadow`: `0,0.5rem,1rem,0,rgba(44, 51, 73, 0.1)`, following `card-floating-shadow`
- `chat-padding`: `1rem,1.5rem`, following `card-padding`
- `chat-scrollbar-color`: `#e4e9f2`, following `scrollbar-color`
- `chat-scrollbar-background-color`: `#f7f9fc`, following `scrollbar-background-color`
- `chat-scrollbar-width`: `0.3125rem`, following `scrollbar-width`
- `chat-text-color`: `#222b45`, following `text-basic-color`
- `chat-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `chat-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `chat-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `chat-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `chat-header-text-font-family`: `Inter, sans-serif`, following `text-subtitle-font-family`
- `chat-header-text-font-size`: `0.9375rem`, following `text-subtitle-font-size`
- `chat-header-text-font-weight`: `600`, following `text-subtitle-font-weight`
- `chat-header-text-line-height`: `1.5rem`, following `text-subtitle-line-height`
- `chat-tiny-height`: `13.5rem`
- `chat-small-height`: `21rem`
- `chat-medium-height`: `28.5rem`
- `chat-large-height`: `36rem`
- `chat-giant-height`: `43.5rem`
- `chat-basic-background-color`: `#ffffff`, following `background-basic-color-1`
- `chat-basic-text-color`: `#222b45`, following `text-basic-color`
- `chat-primary-background-color`: `#3469d1`, following `color-primary-default`
- `chat-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `chat-success-background-color`: `#03ce86`, following `color-success-default`
- `chat-success-text-color`: `#ffffff`, following `text-control-success-color`
- `chat-info-background-color`: `#0095ff`, following `color-info-default`
- `chat-info-text-color`: `#ffffff`, following `text-control-info-color`
- `chat-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `chat-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `chat-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `chat-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `chat-control-background-color`: `#ffffff`, following `color-control-default`
- `chat-control-text-color`: `#222b45`, following `color-basic-800`
- `chat-divider-color`: `#edf1f7`, following `divider-color`
- `chat-divider-style`: `solid`, following `divider-style`
- `chat-divider-width`: `1px`, following `divider-width`
- `chat-message-background`: `#3469d1`, following `color-primary-default`
- `chat-message-text-color`: `#ffffff`, following `text-control-color`
- `chat-message-reply-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `chat-message-reply-text-color`: `#222b45`, following `text-basic-color`
- `chat-message-avatar-background-color`: `#c5cee0`, following `color-basic-500`
- `chat-message-sender-text-color`: `#8f9bb3`, following `text-hint-color`
- `chat-message-quote-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `chat-message-quote-text-color`: `#8f9bb3`, following `text-hint-color`
- `chat-message-file-text-color`: `#8f9bb3`, following `text-hint-color`
- `chat-message-file-background-color`: `rgba(0, 0, 0, 0)`
- `chat-message-max-width`: `100%`
- `chat-message-gap`: `1.5rem`
- `chat-form-input-max-height`: `8rem`

## NbChatMessageComponent

A message in an `nb-chat`, with its sender, time and avatar; a `reply` is the other side of the conversation.

`type` sets what the message holds:
- `text` (default) - the message text
- `file` - `files`, images as previews and other files with an icon, grouped when there are several
- `quote` - a `quote` of another message above the text
- `map` - a Google Maps picture of `latitude` and `longitude`
- a custom type, rendered with the chat's `nbCustomMessage` template of that type

### Example: Available Types

`chat/chat-message-types-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-chat-message-type-showcase',
    templateUrl: './chat-message-types-showcase.component.html',
    styles: [
        `
      nb-chat {
        margin: 0 auto;
        width: 500px;
      }
    `
    ],
    imports: [NbChatComponent, NbChatMessageComponent]
})
export class ChatMessageTypesShowcaseComponent {
    date = new Date()
}
```

`chat/chat-message-types-showcase.component.html`:

```html
<nb-chat title="Message Types"
    size="large">
    <nb-chat-message message="Gif message"
        type="file"
        sender="John Doe"
        [reply]="true"
        [date]="date"
        [files]="[{ url: 'http://www.reactiongifs.com/r/wnd1.gif', type: 'image/gif' }]"
        avatar="https://i.gifer.com/no.gif" />
    <nb-chat-message message="Image message"
        type="file"
        sender="John Doe"
        [reply]="true"
        [date]="date"
        [files]="[{ url: 'https://picsum.photos/320/240/?image=387', type: 'image/jpeg' }]"
        avatar="https://i.gifer.com/no.gif" />
    <nb-chat-message message="Map message"
        type="map"
        sender="John Doe"
        [reply]="true"
        [date]="date"
        [latitude]="53.914321"
        [longitude]="27.5998355"
        avatar="https://i.gifer.com/no.gif" />
    <nb-chat-message message="File message"
        type="file"
        sender="John Doe"
        [reply]="true"
        [date]="date"
        [files]="[{ url: 'http://google.com', icon: 'file-text-outline' }]"
        [avatar]="'https://i.gifer.com/no.gif'" />
    <nb-chat-message message="Quote message"
        type="quote"
        sender="John Doe"
        [reply]="true"
        quote="Quooted message here"
        [date]="date"
        avatar="https://i.gifer.com/no.gif" />
    <nb-chat-message message="Group of files message"
        type="file"
        sender="John Doe"
        [reply]="true"
        [date]="date"
        [files]="[
      { url: 'http://google.com', icon: 'file-text-outline' },
      { url: 'https://picsum.photos/320/240/?image=387', type: 'image/jpeg' },
      { url: 'http://www.reactiongifs.com/r/wnd1.gif', type: 'image/gif' }
    ]"
        avatar="https://i.gifer.com/no.gif" />
</nb-chat>
```

Message with attached files:
```html
<nb-chat-message
  type="file"
  [files]="[ { url: '...' } ]"
  message="Hello world!">
</nb-chat-message>
```

Map message:
```html
<nb-chat-message
  type="map"
  [latitude]="53.914"
  [longitude]="27.59"
  message="Here I am">
</nb-chat-message>
```

### Inputs

- `avatar`: `string` — URL of the sender's picture, shown beside a message that isn't a `reply`.
- `customMessageData`: `unknown` — What a custom message's template gets as its `$implicit` context.
- `date`: `Date` — When the message was sent.
- `dateFormat`: `string` — `DatePipe` format of the date; `shortTime` by default.
- `files`: `NbChatMessageFile[]` — The files of a `file` message: `{ url, type }` for an image shown as a preview, `{ url, icon }` for another file.
- `latitude`: `number` — Latitude of a `map` message.
- `longitude`: `number` — Longitude of a `map` message.
- `message`: `string` — The message text.
- `quote`: `string` — The quoted text of a `quote` message.
- `reply`: `boolean` — Marks a message from the other side of the conversation: aligned to the other edge, in the reply colours, without an avatar.
- `sender`: `string` — The sender's name, shown with the message; its initials stand in for a missing `avatar`.
- `type`: `string` — Message type: `text` (default), `file`, `map`, `quote`, or a custom one with an `nbCustomMessage` template.

### Methods

- `_areDefaultStylesEnabled(): boolean`
- `_getTemplate(): TemplateRef<unknown>`
- `_getTemplateContext(): {$implicit: unknown, isReply: boolean}`
- `_isBuiltInMessageType(): boolean`
- `getInitials(): string`

### Theme variables

- `chat-message-background`: `#3469d1`, following `color-primary-default`
- `chat-message-text-color`: `#ffffff`, following `text-control-color`
- `chat-message-reply-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `chat-message-reply-text-color`: `#222b45`, following `text-basic-color`
- `chat-message-avatar-background-color`: `#c5cee0`, following `color-basic-500`
- `chat-message-sender-text-color`: `#8f9bb3`, following `text-hint-color`
- `chat-message-quote-background-color`: `#f7f9fc`, following `background-basic-color-2`
- `chat-message-quote-text-color`: `#8f9bb3`, following `text-hint-color`
- `chat-message-file-text-color`: `#8f9bb3`, following `text-hint-color`
- `chat-message-file-background-color`: `rgba(0, 0, 0, 0)`
- `chat-message-max-width`: `100%`
- `chat-message-gap`: `1.5rem`

## NbChatFormComponent

The message field and send button at the bottom of an `nb-chat`.

```ts
<nb-chat-form showButton="true" buttonIcon="paper-plane-outline">
</nb-chat-form>
```

The message can have several lines: Enter sends it and Shift+Enter starts a new line. The field grows with the
message, up to `chat-form-input-max-height`, and then scrolls.

With `dropFiles` it handles files drag&drop with a file preview, and adds files and images pasted into the
field, e.g. a screenshot.

Drag & drop available for files and images:

### Example: Drag & Drop Chat

`chat/chat-drop.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbChatComponent, NbChatMessageComponent, NbChatFormComponent, NbChatFormFile } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-chat-drop',
    styles: [
        `
      ::ng-deep nb-layout-column {
        justify-content: center;
        display: flex;
      }
      nb-chat {
        width: 500px;
        height: 80vw;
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
                avatar: 'https://i.gifer.com/no.gif'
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
                avatar: 'https://i.gifer.com/no.gif'
            }
        })
    }
}
```

`chat/chat-drop.component.html`:

```html
<nb-chat title="Drag & Drop chat"
    size="medium">
    @for (msg of messages; track msg) {
    <nb-chat-message [type]="msg.type"
        [message]="msg.text"
        [reply]="msg.reply"
        [sender]="msg.user.name"
        [date]="msg.date"
        [files]="msg.files"
        [avatar]="msg.user.avatar" />
    }
    <nb-chat-form (send)="sendMessage($event)"
        dropFiles />
</nb-chat>
```

`send` emits the message and its files; the form is then cleared.

```ts
<nb-chat-form (send)="onNewMessage($event)">
</nb-chat-form>

// ...

onNewMessage({ message: string, files: any[] }) {
  this.service.sendToServer(message, files);
}
```

### Inputs

- `buttonIcon`: `string` — Icon of the send button, shown while `buttonTitle` is empty.
- `buttonTitle`: `string` — Text of the send button, in place of its icon.
- `dropFilePlaceholder`: `string` — Placeholder of the field while a file is dragged over the form; "Drop file to send" by default.
- `dropFiles`: `boolean` — Takes files dropped on the form or pasted into the field, shown as previews above it and sent with the message.
- `message`: `string` — The message text. Two-way bindable; cleared once the message is sent.
- `messagePlaceholder`: `string` — Placeholder of the field; "Type a message" by default.
- `showButton`: `boolean` — Shows the send button (default). Enter sends the message either way.

### Outputs

- `messageChange`: `string` — Emits when `message` changes.
- `onInputChange`: `string` — Emits the text as the user types.
- `send`: `{message: string, files: NbChatFormFile[]}` — Emits the message and the files dropped or pasted with it; images come with their previews.

### Methods

- `onDragLeave(event: DragEvent): void`
- `onDragOver(event: DragEvent): void`
- `onDrop(event: DragEvent): void`
- `onEnter(event: Event): void`
- `onInput(event: Event): void`
- `onModelChange(value: string): void`
- `onPaste(event: ClipboardEvent): void`
- `removeFile(file: File): void`
- `sendMessage(): void`
- `setStatus(status: NbComponentOrCustomStatus): void`

## NbChatCustomMessageDirective

A template for the messages of a custom `type` in an `nb-chat`, declared before them, as a structural directive or
on an `ng-template`. It gets the message's `customMessageData` as `$implicit` and whether it's a reply as `isReply`:

```html
<div *nbCustomMessage="'my-custom-type'; let data">
  <!-- custom message -->
</div>
```
or
```html
<ng-template nbCustomMessage='my-custom-type' let-data>
  <!-- custom message -->
</ng-template>
```

### Inputs

- `nbCustomMessage`: `string` — The message type the template renders.
- `nbCustomMessageNoStyles`: `boolean` — Drops the message styles, such as the rounded corners, text colour and background, so a custom message can be styled from the ground up.

### Properties

- `noStyles`: `Signal<boolean>` — Whether the message is rendered without the default message styles.
- `type`: `Signal<string>` — The custom message type.

### Methods

- `ngOnDestroy(): void`
- `ngOnInit(): void`

## NbChatTitleDirective

A template for the chat's title, in place of its `title` text: `<ng-template nbChatTitle [context]="..." let-data>`
in an `nb-chat`, which renders it with `context` as `$implicit`.

### Inputs

- `context`: `object` — The value the template gets as `$implicit`.

This page on the web: https://liquid-js.github.io/lyra/components/more/chat-ui/
