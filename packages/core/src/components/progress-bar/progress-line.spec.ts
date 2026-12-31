import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

import { NbComponentSize, NbProgressBarComponent, provideNbComponentDefaults, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" style="width: 20rem">
      @for (size of sizes; track size) {
        <nb-progress-bar [class]="size" shape="line" [size]="size" [value]="40" displayValue />
      }
      <nb-progress-bar class="value" shape="line" status="primary" [value]="value()" displayValue />
      <nb-progress-bar class="custom" shape="line" status="success" [value]="80"><b>12 of 15</b></nb-progress-bar>
      <nb-progress-bar class="plain" shape="line" [value]="40" aria-label="Upload" />
      <nb-progress-bar class="control" shape="line" status="control" [value]="40" displayValue />
      <nb-progress-bar class="ring" shape="ring" [value]="40" />
      <nb-progress-bar class="control-ring" shape="ring" status="control" [value]="40" />
      <div dir="rtl">
        <nb-progress-bar class="rtl" shape="line" [value]="40" displayValue />
      </div>
    </div>
  `,
    styleUrl: './progress-ring.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbProgressBarComponent]
})
class ProgressLineHostComponent {
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly value = signal(9)
}

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-progress-bar class="unset" [value]="40" />
      <nb-progress-bar class="bar" shape="bar" [value]="40" />
    </div>
  `,
    styleUrl: './progress-ring.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbProgressBarComponent]
})
class ProgressDefaultsHostComponent {}

describe('nb-progress-bar line', () => {
    let fixture: ComponentFixture<ProgressLineHostComponent>

    const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
    const rect = (selector: string) => element(selector).getBoundingClientRect()
    const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize)

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        fixture = TestBed.createComponent(ProgressLineHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
    })

    it('should draw a thin line, as thick as its size says', () => {
        const thickness = { tiny: 0.125, small: 0.25, medium: 0.375, large: 0.5, giant: 0.625 }
        for (const [size, rems] of Object.entries(thickness)) {
            expect(element(`.${size}`).classList).toContain('shape-line')
            expect(rect(`.${size} .progress-container`).height).toBeCloseTo(rems * rem(), 1)
            // The fill is as thick as the line, as long as the value.
            expect(rect(`.${size} .progress-value`).height).toBeCloseTo(rems * rem(), 1)
            expect(element(`.${size} .progress-value`).style.width).toBe('40%')
        }
    })

    it('should show the value or custom text after the line, at its end, beside its middle', () => {
        for (const selector of ['.medium', '.custom']) {
            const host = rect(selector)
            const line = rect(`${selector} .progress-container`)
            const text = rect(`${selector} .progress-line-text`)
            expect(text.right).toBeCloseTo(host.right, 0)
            expect(text.left).toBeGreaterThan(line.right)
            expect(text.top + text.height / 2).toBeCloseTo(line.top + line.height / 2, 0)
        }
        expect(element('.medium .progress-line-text').textContent?.trim()).toBe('40%')
        expect(element('.custom .progress-line-text b').textContent).toBe('12 of 15')
        // In the size's type, with figures of one width.
        const giant = getComputedStyle(element('.giant .progress-line-text'))
        expect(giant.fontVariantNumeric).toBe('tabular-nums')
        expect(parseFloat(giant.fontSize)).toBeGreaterThan(parseFloat(getComputedStyle(element('.tiny .progress-line-text')).fontSize))
    })

    it('should keep the line\'s length as the value grows to 100%', async () => {
        const length = () => rect('.value .progress-container').width
        const at9 = length()
        for (const value of [10, 100]) {
            fixture.componentInstance.value.set(value)
            fixture.detectChanges()
            await fixture.whenStable()
            expect(length()).toBeCloseTo(at9, 0)
        }
    })

    it('should take the full width without text', () => {
        expect(getComputedStyle(element('.plain .progress-line-text')).display).toBe('none')
        expect(rect('.plain .progress-container').width).toBeCloseTo(rect('.plain').width, 0)
    })

    it('should end at the start in right-to-left text, the value after it', () => {
        const host = rect('.rtl')
        const line = rect('.rtl .progress-container')
        const text = rect('.rtl .progress-line-text')
        expect(text.left).toBeCloseTo(host.left, 0)
        expect(text.right).toBeLessThan(line.left)
        expect(rect('.rtl .progress-value').right).toBeCloseTo(line.right, 0)
    })

    it('should be a progress bar for assistive technologies, as the bar is', () => {
        const host = element('.plain')
        expect(host.getAttribute('role')).toBe('progressbar')
        expect(host.getAttribute('aria-valuemin')).toBe('0')
        expect(host.getAttribute('aria-valuemax')).toBe('100')
        expect(host.getAttribute('aria-valuenow')).toBe('40')
        expect(host.getAttribute('aria-label')).toBe('Upload')
        expect(element('.medium').getAttribute('aria-label')).toBe('Progress')
    })

    it('should colour its value as a ring\'s, a control one\'s as a control ring\'s', () => {
        const color = (selector: string) => getComputedStyle(element(selector)).color
        expect(color('.medium .progress-line-text')).toBe(color('.ring .progress-ring'))
        expect(color('.control .progress-line-text')).toBe(color('.control-ring .progress-ring'))
        expect(color('.control .progress-line-text')).not.toBe(color('.medium .progress-line-text'))
    })
})

describe('nb-progress-bar shape default', () => {
    it('should draw a progress bar that sets no shape as the app\'s default says, and one that sets it as it says', async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbComponentDefaults({ progressBar: { shape: 'line' } })]
        })
        const fixture = TestBed.createComponent(ProgressDefaultsHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const unset = fixture.nativeElement.querySelector('.unset') as HTMLElement
        const bar = fixture.nativeElement.querySelector('.bar') as HTMLElement
        expect(unset.classList).toContain('shape-line')
        expect(unset.querySelector('.progress-line-text')).not.toBeNull()
        expect(bar.classList).toContain('shape-bar')
        expect(bar.querySelector('.progress-line-text')).toBeNull()
    })

    it('should be a bar without a default', () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NbProgressBarComponent)
        fixture.detectChanges()
        expect((fixture.nativeElement as HTMLElement).classList).toContain('shape-bar')
    })
})
