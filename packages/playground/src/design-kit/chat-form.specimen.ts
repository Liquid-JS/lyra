import { afterNextRender, Component, ElementRef, inject } from '@angular/core'
import { NbChatComponent, NbChatFormComponent } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/** A chat's form, tagged once it's shown, for a conversation a design composes of its own messages. */
@Component({
    template: `
        <div class="specimens">
            <nb-chat title="Support"
                [scrollBottom]="false"
                style="width: 28rem; height: 12rem">
                <nb-chat-form />
            </nb-chat>
        </div>
    `,
    imports: [NbChatComponent, NbChatFormComponent]
})
export class ChatFormSpecimenComponent {
    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => host.querySelector('nb-chat-form')?.setAttribute('data-kit', kit('chat-form', {})))
    }
}
