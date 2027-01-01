/// <reference types="@vitest/browser-playwright" />
import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

import { cdp } from 'vitest/browser'

import { NbProgressBarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <nb-progress-bar class="ring" shape="ring" status="primary" [value]="value()" displayValue />
      <nb-progress-bar class="giant" shape="ring" size="giant" [value]="40"><b class="custom">2 of 5</b></nb-progress-bar>
      <nb-progress-bar class="bar" [value]="40"><b class="bar-custom">Uploading</b></nb-progress-bar>
      <div style="--progress-bar-ring-line-cap: round">
        <nb-progress-bar class="round-empty" shape="ring" size="giant" [value]="0" />
        <nb-progress-bar class="round" shape="ring" size="giant" status="primary" [value]="roundValue()" />
        <nb-progress-bar class="round-full" shape="ring" size="giant" [value]="100" />
        <div dir="rtl">
          <nb-progress-bar class="round-rtl" shape="ring" size="giant" status="primary" [value]="roundValue()" />
        </div>
      </div>
    </div>
  `,
    styleUrl: './progress-ring.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbProgressBarComponent]
})
class ProgressRingHostComponent {
    readonly value = signal(25)
    readonly roundValue = signal(30)
}

describe('nb-progress-bar ring', () => {
    let fixture: ComponentFixture<ProgressRingHostComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize)

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(ProgressRingHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
    })

    it('should draw a round ring of its size, filled to the value', () => {
        const ring = element('.ring .progress-ring')
        const rect = ring.getBoundingClientRect()
        expect(rect.width).toBeCloseTo(3.5 * rem(), 0)
        expect(rect.height).toBeCloseTo(rect.width, 0)
        expect(element('.giant .progress-ring').getBoundingClientRect().width).toBeCloseTo(6 * rem(), 0)
        expect(getComputedStyle(ring).getPropertyValue('--nb-progress').trim()).toBe('25')
        // The drawing gets the value, and the fill and track colours.
        const drawing = getComputedStyle(ring, '::before')
        expect(drawing.backgroundImage).toContain('conic-gradient')
        expect(drawing.backgroundImage).toContain('25%')
    })

    it('should show the value or custom content in the middle', () => {
        const ring = element('.ring .progress-ring').getBoundingClientRect()
        const text = element('.ring .progress-ring-content span').getBoundingClientRect()
        expect(element('.ring .progress-ring-content').textContent?.trim()).toBe('25%')
        expect(text.left + text.width / 2).toBeCloseTo(ring.left + ring.width / 2, 0)
        expect(text.top + text.height / 2).toBeCloseTo(ring.top + ring.height / 2, 0)
        expect(element('.giant .progress-ring-content .custom').textContent).toBe('2 of 5')
        // The bar shape still shows its content.
        expect(element('.bar .progress-value .bar-custom').textContent).toBe('Uploading')
    })

    it('should be a progress bar for assistive technologies, and follow the value', async () => {
        const host = element('.ring')
        expect(host.getAttribute('role')).toBe('progressbar')
        expect(host.getAttribute('aria-valuenow')).toBe('25')
        fixture.componentInstance.value.set(80)
        fixture.detectChanges()
        await fixture.whenStable()
        expect(host.getAttribute('aria-valuenow')).toBe('80')
        expect(element('.ring .progress-ring').style.getPropertyValue('--nb-progress')).toBe('80')
    })

    // Where a ring's cap is drawn: the centre of its zero-length line, as the page shows it.
    const capCentre = (selector: string, end: boolean) => {
        const rect = element(`${selector} .progress-ring-caps line${end ? '.progress-ring-cap-end' : ':not(.progress-ring-cap-end)'}`)
            .getBoundingClientRect()
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    }
    // Where a ring's cap belongs: on the middle of the ring, `value` percent clockwise from the top.
    const ringPoint = (selector: string, value: number) => {
        const ring = element(`${selector} .progress-ring`)
        const rect = ring.getBoundingClientRect()
        const thickness = parseFloat(getComputedStyle(ring).getPropertyValue('--nb-progress-thickness')) * rem()
        const radius = rect.width / 2 - thickness / 2
        const angle = value / 100 * 2 * Math.PI
        return { x: rect.left + rect.width / 2 + radius * Math.sin(angle), y: rect.top + rect.height / 2 - radius * Math.cos(angle) }
    }
    const expectAt = (point: { x: number, y: number }, expected: { x: number, y: number }) => {
        expect(point.x).toBeCloseTo(expected.x, 0)
        expect(point.y).toBeCloseTo(expected.y, 0)
    }

    it('should end the value square by default, with nothing drawn over it', () => {
        const caps = getComputedStyle(element('.ring .progress-ring-caps'))
        expect(caps.strokeLinecap).toBe('butt')
        expect(element('.ring .progress-ring-caps').getAttribute('aria-hidden')).toBe('true')
    })

    it('should round both ends of the value with progress-bar-ring-line-cap: round', () => {
        const caps = getComputedStyle(element('.round .progress-ring-caps'))
        expect(caps.strokeLinecap).toBe('round')
        expect(caps.opacity).toBe('1')
        // A dot as wide as the ring, in the value's colour.
        expect(parseFloat(caps.strokeWidth)).toBeCloseTo(0.625 * rem(), 1)
        expect(getComputedStyle(element('.round .progress-ring'), '::before').backgroundImage).toContain(`${caps.stroke} 30%`)
        expectAt(capCentre('.round', false), ringPoint('.round', 0))
        expectAt(capCentre('.round', true), ringPoint('.round', 30))
    })

    it('should draw no ends at 0 % and close the ring at 100 %', () => {
        expect(getComputedStyle(element('.round-empty .progress-ring-caps')).opacity).toBe('0')
        expect(getComputedStyle(element('.round-full .progress-ring-caps')).opacity).toBe('1')
        expectAt(capCentre('.round-full', false), ringPoint('.round-full', 0))
        expectAt(capCentre('.round-full', true), ringPoint('.round-full', 100))
    })

    it('should fill clockwise from the top in RTL too, the ends with it', () => {
        expect(getComputedStyle(element('.round-rtl .progress-ring'), '::before').backgroundImage)
            .toBe(getComputedStyle(element('.round .progress-ring'), '::before').backgroundImage)
        expectAt(capCentre('.round-rtl', false), ringPoint('.round-rtl', 0))
        expectAt(capCentre('.round-rtl', true), ringPoint('.round-rtl', 30))
    })

    it('should move a bar and a ring to a new value at once with reduced motion', async () => {
        const reduced = (on: boolean) => cdp().send('Emulation.setEmulatedMedia', {
            features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : '' }]
        })
        await reduced(true)
        try {
            expect(getComputedStyle(element('.bar .progress-value')).transitionDuration).toBe('0s')
            expect(getComputedStyle(element('.ring .progress-ring')).transitionDuration).toBe('0s')
            // The rounded end follows the value as the drawing does, at once.
            fixture.componentInstance.roundValue.set(80)
            fixture.detectChanges()
            await fixture.whenStable()
            expectAt(capCentre('.round', true), ringPoint('.round', 80))
        } finally {
            await reduced(false)
        }
        expect(getComputedStyle(element('.bar .progress-value')).transitionDuration).not.toBe('0s')
    })
})

@Component({
    template: `
    <div class="nb-theme-default">
      @for (size of sizes; track size) {
        <nb-progress-bar [attr.data-size]="size" shape="ring" [size]="size" [value]="100" displayValue />
      }
    </div>
  `,
    styleUrl: './progress-ring.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbProgressBarComponent]
})
class ProgressRingSizesComponent {
    readonly sizes = ['tiny', 'small', 'medium', 'large', 'giant'] as const
}

describe('nb-progress-bar ring text', () => {
    it('should fit "100%" inside the ring, clear of its line, in each size', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(ProgressRingSizesComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
        for (const size of fixture.componentInstance.sizes) {
            const ring = (fixture.nativeElement as HTMLElement).querySelector(`[data-size="${size}"] .progress-ring`) as HTMLElement
            const style = getComputedStyle(ring)
            const inner = ring.getBoundingClientRect().width - 2 * parseFloat(style.getPropertyValue('--nb-progress-thickness')) * rem
            const text = (ring.querySelector('.progress-ring-content span') as HTMLElement).getBoundingClientRect().width
            // Inside the line in whatever font renders it; and, as "100%" is at most 2.9em wide in a UI font, 1.5px clear
            // of it on each side.
            expect(text, size).toBeLessThanOrEqual(inner)
            expect(parseFloat(style.fontSize) * 2.9 + 3, size).toBeLessThanOrEqual(inner + 0.01)
        }
        fixture.destroy()
        ;(fixture.nativeElement as HTMLElement).remove()
    })
})
