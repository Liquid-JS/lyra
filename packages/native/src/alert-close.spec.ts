import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbAlertComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// Each look's closable alerts, of one line and of several, filled and outlined: left to right, right to left, and in a
// page with no `dir` (without `nb-layout`, which sets the document's).
@Component({
    template: `
    @for (dir of ['ltr', 'rtl', 'none']; track dir) {
      <div [attr.dir]="dir === 'none' ? null : dir" [attr.data-dir]="dir">
        @for (look of looks; track look) {
          <div [class]="'nb-theme-' + look" [attr.data-look]="look">
            <nb-alert status="info" closable class="filled">Your changes were saved.</nb-alert>
            <nb-alert status="info" appearance="outline" closable class="outline">Your changes were saved.</nb-alert>
            <nb-alert status="info" closable class="filled-long" style="width: 26rem">Sync is paused. Your changes stay on this device until you're back online.</nb-alert>
            <nb-alert status="info" appearance="outline" closable class="outline-long" style="width: 26rem">Sync is paused. Your changes stay on this device until you're back online.</nb-alert>
          </div>
        }
      </div>
    }
  `,
    styleUrl: './alert-close.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbAlertComponent]
})
class AlertCloseComponent {
    readonly looks = LOOKS
}

describe('An alert\'s close button in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(AlertCloseComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const boxes = (dir: string, look: string, kind: string) => {
        const alert = element.querySelector(`[data-dir="${dir}"] [data-look="${look}"] nb-alert.${kind}`) as HTMLElement
        const range = document.createRange()
        range.selectNodeContents(alert.querySelector('.text') as Node)
        return {
            alert: alert.getBoundingClientRect(),
            close: (alert.querySelector('.close') as Element).getBoundingClientRect(),
            text: range.getBoundingClientRect(),
            lines: [...range.getClientRects()]
        }
    }

    it('should stay inside a one-line alert', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const kind of ['filled', 'outline']) {
                    const { alert, close } = boxes(dir, look, kind)
                    expect(close.top, `${dir} ${look} ${kind}`).toBeGreaterThanOrEqual(alert.top)
                    expect(close.bottom, `${dir} ${look} ${kind}`).toBeLessThanOrEqual(alert.bottom)
                }
            }
        }
    })

    it('should keep a message that wraps clear of it, on each line', () => {
        for (const dir of ['ltr', 'rtl', 'none']) {
            for (const look of LOOKS) {
                for (const kind of ['filled-long', 'outline-long']) {
                    const { close, lines } = boxes(dir, look, kind)
                    expect(lines.length, `${dir} ${look} ${kind}`).toBeGreaterThan(1)
                    for (const line of lines) {
                        // The line's end stays before the close button's start: left of it left to right, right of it right to left.
                        const clear = dir !== 'rtl' ? close.left - line.right : line.left - close.right
                        expect(clear, `${dir} ${look} ${kind}`).toBeGreaterThanOrEqual(0)
                    }
                }
            }
        }
    })

    it('should sit in the middle of the first line where the platform puts it there: KDE\'s KMessageWidget, WinUI\'s InfoBar', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const [look, kind] of [['kde', 'filled'], ['kde', 'outline'], ['windows', 'outline']]) {
                const { close, text } = boxes(dir, look, kind)
                expect(Math.abs(close.top + close.height / 2 - text.top - text.height / 2), `${dir} ${look} ${kind}`).toBeLessThanOrEqual(0.5)
            }
        }
    })
})
