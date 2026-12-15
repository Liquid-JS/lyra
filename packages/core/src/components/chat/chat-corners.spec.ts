import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbChatComponent, NbChatMessageComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    <div class="nb-theme-borderless" dir="ltr" style="width: 24rem">
      <nb-chat title="Support" style="height: 20rem">
        <nb-chat-message message="Hi" sender="Alex Taylor" />
      </nb-chat>
    </div>
  `,
    styleUrl: './chat-corners.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbChatComponent, NbChatMessageComponent]
})
class BorderlessChatHostComponent {}

describe('A chat in a theme whose borders are a bare 0', () => {
    it('should round its header with its corners', async () => {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(BorderlessChatHostComponent)
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const chat = getComputedStyle(element.querySelector('nb-chat') as HTMLElement)
        expect(chat.getPropertyValue('--chat-border-width').trim()).toBe('0px')
        expect(getComputedStyle(element.querySelector('nb-chat .header') as HTMLElement).borderTopLeftRadius).toBe('24px')
    })
})
