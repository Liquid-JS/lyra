/// <reference types="@vitest/browser-playwright" />
import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

import { cdp } from 'vitest/browser'

import { NbProgressBarComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem">
      <nb-progress-bar class="bar" [indeterminate]="on()" [value]="60" displayValue>Syncing</nb-progress-bar>
      <nb-progress-bar class="line" shape="line" [indeterminate]="on()" [value]="60" displayValue>Checking</nb-progress-bar>
      <nb-progress-bar class="ring" shape="ring" [indeterminate]="on()" [value]="60" />
      <div dir="rtl">
        <nb-progress-bar class="rtl" shape="line" [indeterminate]="on()" [value]="60" />
      </div>
    </div>
  `,
    styleUrl: './progress-ring.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbProgressBarComponent]
})
class IndeterminateHostComponent {
    readonly on = signal(true)
}

describe('NbProgressBar indeterminate', () => {
    let fixture: ComponentFixture<IndeterminateHostComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    // The segment where its run starts: animations paused at their start.
    const atStart = (selector: string) => {
        for (const animation of element(selector).getAnimations({ subtree: true })) {
            animation.pause()
            animation.currentTime = 0
        }
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(IndeterminateHostComponent)
        document.body.appendChild(fixture.nativeElement)
        await render()
    })

    afterEach(() => fixture.nativeElement.remove())

    it('should give assistive technologies no value, and show none', async () => {
        for (const selector of ['.bar', '.line', '.ring']) {
            expect(element(selector).hasAttribute('aria-valuenow'), selector).toBe(false)
            expect(element(selector).getAttribute('role')).toBe('progressbar')
        }
        expect(element('.bar').textContent?.trim()).toBe('')
        expect(element('.line .progress-line-text').textContent?.trim()).toBe('Checking')

        fixture.componentInstance.on.set(false)
        await render()
        expect(element('.bar').getAttribute('aria-valuenow')).toBe('60')
        expect(element('.bar .progress-value').textContent).toContain('60%')
        expect(element('.bar').classList).not.toContain('indeterminate')
    })

    it('should run a segment along the track, from before its start, in either direction', () => {
        for (const selector of ['.bar', '.line', '.rtl']) {
            const segment = element(`${selector} .progress-value`)
            const track = element(`${selector} .progress-container`).getBoundingClientRect()
            expect(getComputedStyle(segment).animationName, selector).toContain('nb-progress-run')
            atStart(selector)
            const box = segment.getBoundingClientRect()
            expect(box.width, selector).toBeCloseTo(track.width * 0.4, 0)
            if (selector === '.rtl') {
                expect(box.left, selector).toBeCloseTo(track.right, 0)
            } else {
                expect(box.right, selector).toBeCloseTo(track.left, 0)
            }
        }
    })

    it('should turn a quarter arc round the ring', () => {
        const ring = element('.ring .progress-ring')
        expect(getComputedStyle(ring).getPropertyValue('--nb-progress').trim()).toBe('25')
        expect(getComputedStyle(ring, ':before').animationName).toContain('nb-progress-turn')
        expect(getComputedStyle(element('.ring .progress-ring-caps')).animationName).toContain('nb-progress-turn')
    })

    it('should fade the whole track in and out instead with reduced motion', async () => {
        const reduced = (on: boolean) => cdp().send('Emulation.setEmulatedMedia', {
            features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : '' }]
        })
        await reduced(true)
        try {
            const segment = element('.bar .progress-value')
            const track = element('.bar .progress-container').getBoundingClientRect()
            expect(getComputedStyle(segment).animationName).toContain('nb-progress-fade')
            expect(segment.getBoundingClientRect().left).toBeCloseTo(track.left, 0)
            expect(segment.getBoundingClientRect().width).toBeCloseTo(track.width, 0)
            const ring = element('.ring .progress-ring')
            expect(getComputedStyle(ring).getPropertyValue('--nb-progress').trim()).toBe('100')
            expect(getComputedStyle(ring, ':before').animationName).toContain('nb-progress-fade')
        } finally {
            await reduced(false)
        }
    })
})
