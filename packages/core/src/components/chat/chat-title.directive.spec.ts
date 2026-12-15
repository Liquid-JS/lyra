import { ComponentFixture, TestBed } from '@angular/core/testing'
import { Component, signal } from '@angular/core'
import { By } from '@angular/platform-browser'
import {
    NbChatComponent,
    NbChatMessageComponent,
    NbChatFormComponent,
    NbChatCustomMessageDirective,
    NbChatTitleDirective,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <nb-chat [title]="title">
      <ng-template nbChatTitle [context]="{ text: contextTemplateText }" let-data>
        {{ staticTemplateText }} {{ data.text }}
      </ng-template>

      @for (msg of messages; track msg) {
        <nb-chat-message
          [type]="msg.type"
          [message]="msg.text"
          [reply]="msg.reply"
          [sender]="msg.user.name"
          [date]="msg.date"
          [avatar]="msg.user.avatar"
          [customMessageData]="msg.optionalData"
        >
          <div *nbCustomMessage="'link'; let data">
            <a [href]="data.href">{{ data.label }}</a>
          </div>
        </nb-chat-message>
      }

      <nb-chat-form [dropFiles]="false" />
    </nb-chat>
  `,
    imports: [NbChatComponent, NbChatMessageComponent, NbChatFormComponent, NbChatCustomMessageDirective, NbChatTitleDirective]
})
export class NbChatTitleTemplateTestComponent {
    messages = [
        {
            reply: false,
            type: 'link',
            optionalData: {
                href: 'https://akveo.github.io/ngx-admin/',
                label: 'Visit Akveo Lyra'
            },
            date: new Date(),
            user: {
                name: 'Frodo Baggins',
                // A one-pixel picture, so the test fetches nothing.
                avatar: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
            }
        },
        {
            text: 'Hello, how are you?',
            reply: true,
            type: 'text',
            date: new Date(),
            user: {
                name: 'Bilbo Baggins',
                avatar: ''
            }
        }
    ]

    title = 'chat title'
    staticTemplateText = 'staticTemplateText'
    contextTemplateText = 'contextTemplateText'
}

describe('NbChatTitleDirective', () => {
    let fixture: ComponentFixture<NbChatTitleTemplateTestComponent>
    let testComponent: NbChatTitleTemplateTestComponent

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [NbChatTitleTemplateTestComponent],
            providers: [provideNbTheme()]
        })

        fixture = TestBed.createComponent(NbChatTitleTemplateTestComponent)
        testComponent = fixture.componentInstance
        fixture.detectChanges()
    })

    it('should render title template if provided', () => {
        const chatHeaderElement: HTMLElement = fixture.debugElement
            .query(By.directive(NbChatComponent))
            .query(By.css('.header')).nativeElement
        const expectedText = ` ${testComponent.staticTemplateText} ${testComponent.contextTemplateText} `

        expect(chatHeaderElement.textContent).toEqual(expectedText)
    })

    it('should not render text title if template title is provided', () => {
        const chatHeaderElement: HTMLElement = fixture.debugElement
            .query(By.directive(NbChatComponent))
            .query(By.css('.header')).nativeElement

        expect(chatHeaderElement.textContent).not.toContain(testComponent.title)
    })
})

@Component({
    template: '<nb-chat title="Support" noMessagesPlaceholder="Nothing here yet" />',
    imports: [NbChatComponent]
})
class NbChatTextTitleTestComponent {}

describe('NbChatComponent text title', () => {
    // The texts take their own direction, without changing how the title is aligned in the header.
    it('should isolate the direction of the title and the empty placeholder', () => {
        TestBed.configureTestingModule({
            imports: [NbChatTextTitleTestComponent],
            providers: [provideNbTheme()]
        })
        const fixture = TestBed.createComponent(NbChatTextTitleTestComponent)
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        expect(element.querySelector('.header')?.hasAttribute('dir')).toBe(false)
        expect(element.querySelector('.header [dir="auto"]')?.textContent).toBe('Support')
        expect(element.querySelector('.no-messages')?.getAttribute('dir')).toBe('auto')
    })
})

@Component({
    template: '<nb-chat [title]="title()" />',
    imports: [NbChatComponent]
})
class NbChatMessagesRegionTestComponent {
    readonly title = signal('Support')
}

describe('NbChatComponent messages', () => {
    // A Tab stop, so the messages scroll by keyboard in Safari too, named for screen readers.
    it('should make the messages a named, focusable log', () => {
        TestBed.configureTestingModule({
            imports: [NbChatMessagesRegionTestComponent],
            providers: [provideNbTheme()]
        })
        const fixture = TestBed.createComponent(NbChatMessagesRegionTestComponent)
        fixture.detectChanges()

        const scrollable = (fixture.nativeElement as HTMLElement).querySelector('.scrollable')
        expect(scrollable?.getAttribute('role')).toBe('log')
        expect(scrollable?.getAttribute('tabindex')).toBe('0')
        expect(scrollable?.getAttribute('aria-label')).toBe('Support')

        fixture.componentInstance.title.set('')
        fixture.detectChanges()
        expect(scrollable?.getAttribute('aria-label')).toBe('Messages')
    })
})

@Component({
    template: '<nb-chat><nb-chat-message message="Hi" sender="Alex Taylor" /></nb-chat>',
    imports: [NbChatComponent, NbChatMessageComponent]
})
class NbChatUntitledTestComponent {}

describe('NbChatComponent without a title', () => {
    // A chat in a card whose header names it draws no empty header of its own.
    it('should have no header', () => {
        TestBed.configureTestingModule({
            imports: [NbChatUntitledTestComponent],
            providers: [provideNbTheme()]
        })
        const fixture = TestBed.createComponent(NbChatUntitledTestComponent)
        fixture.detectChanges()

        const element: HTMLElement = fixture.nativeElement
        expect(element.querySelector('.header')).toBeNull()
        expect(element.querySelector('[role="log"]')?.getAttribute('aria-label')).toBeTruthy()
    })
})
