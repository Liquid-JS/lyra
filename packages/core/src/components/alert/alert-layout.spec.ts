import { Component, inject, provideEnvironmentInitializer, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbAlertActionsComponent, NbAlertComponent, NbAlertTitleComponent, NbButtonComponent, NbIconLibraries, provideNbComponentDefaults,
    provideNbTheme
} from '@liquid-js/lyr-core'

const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>'
// A default pack with the icons the alerts name.
const icons = () => provideEnvironmentInitializer(() => {
    const libraries = inject(NbIconLibraries)
    libraries.registerSvgPack('test', { sign: ICON, own: ICON })
    libraries.setDefaultPack('test')
})
const LONG = 'Your changes stay on this device until you\'re back online, and sync once the connection returns.'

@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div class="nb-theme-default" [attr.dir]="dir" [attr.data-dir]="dir" style="width: 36rem">
        <nb-alert status="info" icon="sign" class="short">
          <nb-alert-title>Sync is paused</nb-alert-title>
          Your changes stay on this device.
          <nb-alert-actions><button nbButton size="small" status="control">Retry</button></nb-alert-actions>
        </nb-alert>
        <nb-alert status="info" icon="sign" class="long">
          <nb-alert-title>Sync is paused</nb-alert-title>
          {{ long }}
          <nb-alert-actions><button nbButton size="small" status="control">Retry</button></nb-alert-actions>
        </nb-alert>
        <nb-alert status="info" icon="sign" closable class="closable">
          <nb-alert-title>Sync is paused</nb-alert-title>
          Your changes stay on this device.
          <nb-alert-actions><button nbButton size="small" status="control">Retry</button></nb-alert-actions>
        </nb-alert>
        <nb-alert status="warning" icon="sign" class="message-only">Your storage is almost full.</nb-alert>
        <nb-alert status="warning" class="plain">Your storage is almost full.</nb-alert>
        <div class="alert-layout-look">
          <nb-alert status="info" class="look">
            Your changes stay on this device.
            <nb-alert-actions><button nbButton size="small" status="control">Retry</button></nb-alert-actions>
          </nb-alert>
        </div>
      </div>
    }
  `,
    styleUrl: './alert-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent, NbButtonComponent]
})
class AlertLayoutComponent {
    readonly long = LONG
}

describe('An alert\'s icon, title and actions', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), icons()] })
        const fixture = TestBed.createComponent(AlertLayoutComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const box = (dir: string, alert: string, part: string) => {
        const found = element.querySelector(`[data-dir="${dir}"] nb-alert.${alert}${part ? ' ' + part : ''}`)
        expect(found, `${dir} ${alert} ${part}`).toBeTruthy()
        return (found as Element).getBoundingClientRect()
    }
    // The end of a box in a direction, and how far it is past another's: positive when after it.
    const after = (dir: string, a: DOMRect, b: DOMRect) => (dir === 'ltr' ? a.left - b.right : b.left - a.right)

    for (const dir of ['ltr', 'rtl']) {
        it(`should put the icon at the start, in the middle of the title's line, ${dir}`, () => {
            const icon = box(dir, 'short', '.icon')
            const title = box(dir, 'short', 'nb-alert-title')
            expect(after(dir, title, icon)).toBeGreaterThan(0)
            expect(Math.abs(icon.top + icon.height / 2 - (title.top + title.height / 2))).toBeLessThanOrEqual(0.5)
        })

        it(`should put the icon in the middle of the message's first line without a title, ${dir}`, () => {
            const alert = element.querySelector(`[data-dir="${dir}"] nb-alert.message-only`) as HTMLElement
            const range = document.createRange()
            range.selectNodeContents(alert.querySelector('.text') as Node)
            const line = range.getClientRects()[0]
            const icon = box(dir, 'message-only', '.icon')
            expect(Math.abs(icon.top + icon.height / 2 - (line.top + line.height / 2))).toBeLessThanOrEqual(0.5)
            expect(after(dir, line, icon)).toBeGreaterThan(0)
        })

        it(`should put the title above the message, ${dir}`, () => {
            const title = box(dir, 'short', 'nb-alert-title')
            const text = box(dir, 'short', '.text')
            expect(title.top).toBeCloseTo(text.top, 0)
            expect(text.bottom - title.bottom).toBeGreaterThan(title.height / 2)
        })

        it(`should put the actions beside a short message, centred on it, at the end, ${dir}`, () => {
            const alert = box(dir, 'short', '')
            const text = box(dir, 'short', '.text')
            const actions = box(dir, 'short', 'nb-alert-actions')
            expect(after(dir, actions, text)).toBeGreaterThan(0)
            expect(Math.abs(actions.top + actions.height / 2 - (text.top + text.height / 2))).toBeLessThanOrEqual(0.5)
            const padding = parseFloat(getComputedStyle(element.querySelector(`[data-dir="${dir}"] nb-alert.short`) as Element).paddingInlineEnd)
            expect(dir === 'ltr' ? alert.right - actions.right : actions.left - alert.left).toBeCloseTo(padding, 0)
        })

        it(`should put the actions under a message too long to share its line, at the end, ${dir}`, () => {
            const alert = box(dir, 'long', '')
            const main = box(dir, 'long', '.main')
            const actions = box(dir, 'long', 'nb-alert-actions')
            expect(actions.top).toBeGreaterThanOrEqual(main.bottom)
            const style = getComputedStyle(element.querySelector(`[data-dir="${dir}"] nb-alert.long`) as Element)
            expect(dir === 'ltr' ? alert.right - actions.right : actions.left - alert.left).toBeCloseTo(parseFloat(style.paddingInlineEnd), 0)
            // The text has the alert's width, not what the actions leave of it.
            expect(main.width).toBeCloseTo(alert.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight), 0)
        })

        it(`should put a closable alert's actions on a row of their own under the message, at the end, ${dir}`, () => {
            const alert = box(dir, 'closable', '')
            const main = box(dir, 'closable', '.main')
            const actions = box(dir, 'closable', 'nb-alert-actions')
            const button = box(dir, 'closable', 'nb-alert-actions button')
            const close = box(dir, 'closable', '.close')
            expect(actions.top).toBeGreaterThanOrEqual(main.bottom)
            // The button at the end, before the close button's column.
            const style = getComputedStyle(element.querySelector(`[data-dir="${dir}"] nb-alert.closable`) as Element)
            expect(dir === 'ltr' ? alert.right - button.right : button.left - alert.left).toBeCloseTo(parseFloat(style.paddingInlineEnd), 0)
            expect(after(dir, close, button)).toBeGreaterThanOrEqual(0)
        })

        it(`should let a look's CSS lay the actions out otherwise, ${dir}`, () => {
            expect(box(dir, 'look', 'nb-alert-actions').top).toBeGreaterThanOrEqual(box(dir, 'look', '.text').bottom)
        })
    }

    it('should show no icon without one', () => {
        expect(element.querySelector('nb-alert.plain .icon')).toBeNull()
        expect(element.querySelector('nb-alert.plain')?.classList).not.toContain('has-icon')
        expect(element.querySelector('nb-alert.short')?.classList).toContain('has-icon')
    })
})

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-alert status="success" class="default">Saved</nb-alert>
      <nb-alert status="success" icon="own" class="own">Saved</nb-alert>
      <nb-alert status="success" icon="" class="none">Saved</nb-alert>
      <nb-alert status="basic" class="basic">Saved</nb-alert>
      <nb-alert status="success" appearance="outline" class="outline">Saved</nb-alert>
      <nb-alert status="success" [icon]="{ icon: 'own', status: 'danger' }" class="own-status">Saved</nb-alert>
    </div>
  `,
    styleUrl: './alert-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbAlertComponent]
})
class AlertIconsComponent {}

describe('An alert\'s icon from the app\'s defaults', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                icons(),
                provideNbComponentDefaults({ alert: { statusIcons: { success: 'sign', basic: '' } } })
            ]
        })
        const fixture = TestBed.createComponent(AlertIconsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const icon = (alert: string) => element.querySelector(`nb-alert.${alert} .icon`)

    it('should show the status\'s icon, unless the alert sets its own, or none', () => {
        expect(icon('default')?.innerHTML).toContain('circle')
        expect(icon('own')).toBeTruthy()
        expect(icon('none')).toBeNull()
        expect(icon('basic')).toBeNull()
    })

    it('should colour the icon by the alert\'s status and appearance, or by its own status', () => {
        const color = (selector: string) => getComputedStyle(element.querySelector(selector) as Element).color
        const value = (name: string) => getComputedStyle(element.querySelector('.nb-theme-default') as Element).getPropertyValue(name).trim()
        const probe = document.createElement('span')
        element.appendChild(probe)
        const colorOf = (css: string) => {
            probe.style.color = css
            return getComputedStyle(probe).color
        }

        expect(color('nb-alert.default .icon')).toBe(colorOf(value('--alert-success-icon-color')))
        expect(color('nb-alert.outline .icon')).toBe(colorOf(value('--alert-outline-success-icon-color')))
        expect(color('nb-alert.outline .icon')).not.toBe(color('nb-alert.default .icon'))
        expect(color('nb-alert.own-status .icon')).toBe(colorOf(value('--icon-danger-color')))
    })
})
