import { Component, signal, TemplateRef, viewChild } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import {
    NbKeys,
    NbKeysDirective,
    NbKeysPlatform,
    NbTooltipDirective,
    provideNbComponentDefaults,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    template: `
    <button type="button" aria-label="Bold" [nbTooltip]="content()" [nbKeys]="keys()" [nbTooltipKeys]="tooltipKeys()"
      (click)="clicks.set(clicks() + 1)">B</button>
    <ng-template #template>Bold text</ng-template>
  `,
    imports: [NbTooltipDirective, NbKeysDirective]
})
class TooltipKeysTestComponent {
    readonly tooltip = viewChild.required(NbTooltipDirective)
    readonly template = viewChild.required<TemplateRef<unknown>>('template')
    readonly content = signal<string | TemplateRef<unknown>>('Bold')
    readonly keys = signal<NbKeys | null | undefined>('Mod+B')
    readonly tooltipKeys = signal<NbKeys | null | undefined>(undefined)
    readonly clicks = signal(0)
}

async function setUp(platform: NbKeysPlatform, show = true) {
    TestBed.configureTestingModule({
        providers: [provideNbTheme(), provideNbComponentDefaults({ keys: { platform, show } })]
    })
    const fixture = TestBed.createComponent(TooltipKeysTestComponent)
    document.body.appendChild(fixture.nativeElement)
    await fixture.whenStable()
    const open = async () => {
        fixture.componentInstance.tooltip().show()
        await fixture.whenStable()
        return document.querySelector<HTMLElement>('nb-tooltip')
    }
    return { fixture, component: fixture.componentInstance, button: fixture.nativeElement.querySelector('button') as HTMLButtonElement, open }
}

describe('NbTooltipDirective with a keyboard shortcut', () => {
    afterEach(() => document.querySelectorAll('nb-tooltip').forEach((tooltip) => tooltip.remove()))

    it('should end a text with the host\'s keys as the platform writes them, hidden from assistive tech', async () => {
        const { open } = await setUp('apple')
        const tooltip = await open()

        expect(tooltip?.textContent?.trim()).toBe('Bold (⌘B)')
        const keys = tooltip?.querySelector('.keys')
        expect(keys?.getAttribute('aria-hidden')).toBe('true')
        expect(keys?.getAttribute('dir')).toBe('ltr')
    })

    it('should write the keys as Windows does on Windows', async () => {
        const { open } = await setUp('windows')
        expect((await open())?.textContent?.trim()).toBe('Bold (Ctrl+B)')
    })

    it('should leave the keys out where shortcuts don\'t show', async () => {
        const { open } = await setUp('apple', false)
        const tooltip = await open()

        expect(tooltip?.textContent?.trim()).toBe('Bold')
        expect(tooltip?.querySelector('.keys')).toBeNull()
    })

    it('should leave a template as it is', async () => {
        const { fixture, component, open } = await setUp('windows')
        component.content.set(component.template())
        fixture.detectChanges()

        expect((await open())?.textContent?.trim()).toBe('Bold text')
    })

    it('should show keys bound elsewhere, and name them for assistive tech, without binding them', async () => {
        const { fixture, component, button, open } = await setUp('windows')
        component.keys.set(undefined)
        component.tooltipKeys.set({ action: 'undo' })
        fixture.detectChanges()

        expect((await open())?.textContent?.trim()).toBe('Bold (Ctrl+Z)')
        expect(button.getAttribute('aria-keyshortcuts')).toBe('Control+Z')
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', code: 'KeyZ', ctrlKey: true, bubbles: true }))
        expect(component.clicks()).toBe(0)
    })

    it('should leave out the host\'s keys for null, and keep its aria-keyshortcuts', async () => {
        const { fixture, component, button, open } = await setUp('windows')
        component.tooltipKeys.set(null)
        fixture.detectChanges()

        expect((await open())?.textContent?.trim()).toBe('Bold')
        expect(button.getAttribute('aria-keyshortcuts')).toBe('Control+B')
    })

    it('should follow the host\'s keys as they change while it shows', async () => {
        const { fixture, component, open } = await setUp('windows')
        const tooltip = await open()
        component.keys.set('Mod+Shift+B')
        fixture.detectChanges()
        await fixture.whenStable()

        expect(document.querySelector('nb-tooltip')?.textContent?.trim() ?? tooltip?.textContent?.trim()).toBe('Bold (Ctrl+Shift+B)')
    })
})
