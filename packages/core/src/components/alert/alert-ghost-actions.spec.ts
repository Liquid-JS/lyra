import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbAlertActionsComponent, NbAlertComponent, NbAlertTitleComponent, NbButtonComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div class="nb-theme-default" [attr.dir]="dir" [attr.data-dir]="dir" style="width: 22rem">
        @for (size of sizes; track size) {
          <nb-alert outline status="warning" [attr.data-size]="size" class="plain">
            <nb-alert-title>Storage almost full</nb-alert-title>
            Free up space or upgrade your plan.
            <nb-alert-actions><button nbButton ghost [size]="size" status="warning">Manage</button></nb-alert-actions>
          </nb-alert>
          <nb-alert outline status="warning" closable [attr.data-size]="size" class="closable">
            <nb-alert-title>Storage almost full</nb-alert-title>
            Free up space or upgrade your plan.
            <nb-alert-actions><button nbButton ghost [size]="size" status="warning">Manage</button></nb-alert-actions>
          </nb-alert>
          <nb-alert outline status="warning" closable [attr.data-size]="size" class="filled">
            Free up space or upgrade your plan.
            <nb-alert-actions><button nbButton [size]="size" status="warning">Manage</button></nb-alert-actions>
          </nb-alert>
        }
      </div>
    }
  `,
    styleUrl: './alert-layout.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbAlertComponent, NbAlertTitleComponent, NbAlertActionsComponent, NbButtonComponent]
})
class AlertGhostActionsComponent {
    readonly sizes = ['small', 'medium', 'large'] as const
}

describe('An alert\'s ghost actions', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(AlertGhostActionsComponent)
        element = fixture.nativeElement as HTMLElement
        document.body.appendChild(element)
        fixture.detectChanges()
        await fixture.whenStable()
        await document.fonts.ready
    })

    afterEach(() => element.remove())

    const alert = (dir: string, kind: string, size: string) =>
        element.querySelector(`[data-dir="${dir}"] nb-alert.${kind}[data-size="${size}"]`) as HTMLElement
    // Within a pixel, as text and borders round.
    const near = (actual: number, expected: number, what: string) => expect(Math.abs(actual - expected), what).toBeLessThan(1.5)
    // The label's box: the button's, less its inline padding and its line's room above and below.
    const label = (button: HTMLElement) => {
        const box = button.getBoundingClientRect()
        const style = getComputedStyle(button)
        const line = parseFloat(style.lineHeight)
        const middle = box.top + box.height / 2
        return {
            left: box.left + parseFloat(style.paddingLeft),
            right: box.right - parseFloat(style.paddingRight),
            bottom: middle + line / 2
        }
    }

    it('should end its label where the text does, and sit its line on the bottom padding', () => {
        for (const dir of ['ltr', 'rtl']) for (const size of ['small', 'medium', 'large']) {
            const host = alert(dir, 'plain', size)
            const box = host.getBoundingClientRect()
            const style = getComputedStyle(host)
            const px = (name: string) => parseFloat(style.getPropertyValue(name))
            const text = label(host.querySelector('nb-alert-actions button') as HTMLElement)
            if (dir === 'ltr') {
                near(text.right, box.right - px('border-right-width') - px('padding-right'), `${dir} ${size}`)
            } else {
                near(text.left, box.left + px('border-left-width') + px('padding-left'), `${dir} ${size}`)
            }
            near(text.bottom, box.bottom - px('border-bottom-width') - px('padding-bottom'), `${dir} ${size}`)
        }
    })

    it('should end its label in a closable alert where the close button\'s glyph does', () => {
        for (const dir of ['ltr', 'rtl']) for (const size of ['small', 'medium', 'large']) {
            const host = alert(dir, 'closable', size)
            const glyph = (host.querySelector('.close nb-icon') as HTMLElement).getBoundingClientRect()
            const text = label(host.querySelector('nb-alert-actions button') as HTMLElement)
            near(dir === 'ltr' ? text.right : text.left, dir === 'ltr' ? glyph.right : glyph.left, `${dir} ${size}`)
        }
    })

    it('should keep a filled action\'s box inside the padding', () => {
        for (const size of ['small', 'medium', 'large']) {
            const host = alert('ltr', 'filled', size)
            const box = host.getBoundingClientRect()
            const style = getComputedStyle(host)
            const button = (host.querySelector('nb-alert-actions button') as HTMLElement).getBoundingClientRect()
            near(button.bottom, box.bottom - parseFloat(style.borderBottomWidth) - parseFloat(style.paddingBottom), size)
            near(box.right - button.right, parseFloat(style.paddingRight) + parseFloat(style.borderRightWidth), size)
        }
    })
})
