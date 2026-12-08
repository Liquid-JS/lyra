// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { CHAT_ROUTES } from '../../../../../playground/src/playground/with-layout/chat/chat.routes'
import { ChatColorsComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-colors.component'
import { ChatConversationShowcaseComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-conversation-showcase.component'
import { ChatFloatingComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-floating.component'
import { ChatDropComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-drop.component'
import { ChatMessageTypesShowcaseComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-message-types-showcase.component'
import { ChatShowcaseComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-showcase.component'
import { ChatSizesComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-sizes.component'
import { ChatTestComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-test.component'
import { ChatCustomMessageComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-custom-message.component'
import { ChatTemplateTitleComponent } from '../../../../../playground/src/playground/with-layout/chat/chat-template-title.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'

/** The chat examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-chat-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('chat/chat-colors.component') {
          <nb-chat-colors />
        }
        @case ('chat/chat-conversation-showcase.component') {
          <nb-chat-conversation-showcase />
        }
        @case ('chat/chat-floating.component') {
          <nb-chat-floating />
        }
        @case ('chat/chat-drop.component') {
          <nb-chat-drop />
        }
        @case ('chat/chat-message-types-showcase.component') {
          <nb-chat-message-type-showcase />
        }
        @case ('chat/chat-showcase.component') {
          <nb-chat-showcase />
        }
        @case ('chat/chat-sizes.component') {
          <nb-chat-sizes />
        }
        @case ('chat/chat-test.component') {
          <nb-chat-test />
        }
        @case ('chat/chat-custom-message.component') {
          <nb-chat-custom-message />
        }
        @case ('chat/chat-template-title.component') {
          <nb-chat-template-title />
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        ChatColorsComponent,
        ChatConversationShowcaseComponent,
        ChatFloatingComponent,
        ChatDropComponent,
        ChatMessageTypesShowcaseComponent,
        ChatShowcaseComponent,
        ChatSizesComponent,
        ChatTestComponent,
        ChatCustomMessageComponent,
        ChatTemplateTitleComponent
    ]
})
export class NgdChatExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = CHAT_ROUTES[0].providers ?? []
}
