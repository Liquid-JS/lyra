import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbThemeModule } from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default">
      <p>Run <code>yarn build</code> first.</p>
      <pre>const answer = 42</pre>
      <span class="code">09:30</span>
    </div>
  `,
    styleUrl: './typography.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class CodeHostComponent {}

describe('Code', () => {
    it('should be in the theme\'s code font: inline in its text\'s size, a block in the code typography', async () => {
        const fixture = TestBed.configureTestingModule({ imports: [NbThemeModule.forRoot()] }).createComponent(CodeHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const style = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement)
        const theme = getComputedStyle(element.querySelector('.nb-theme-default') as HTMLElement)
        const mono = theme.getPropertyValue('--font-family-mono').trim()
        expect(mono).toContain('monospace')
        expect(style('code').fontFamily.replace(/\s/g, '')).toBe(mono.replace(/\s/g, ''))
        expect(style('code').fontSize).toBe(style('p').fontSize)
        expect(style('pre').fontFamily.replace(/\s/g, '')).toBe(mono.replace(/\s/g, ''))
        expect(style('pre').fontSize).toBe('14px')
        expect(style('pre').lineHeight).toBe('20px')
        // A text with the class, e.g. a time, in the code typography.
        expect(style('.code').fontFamily.replace(/\s/g, '')).toBe(mono.replace(/\s/g, ''))
        expect(style('.code').fontSize).toBe('14px')
        expect(style('.code').lineHeight).toBe('20px')
    })
})

@Component({
    // The theme applies in an element with its class; the second gives its labels the text colour.
    template: `
    <div class="nb-theme-default">
      <span class="label default">Email</span>
      <div class="custom" style="--text-label-color: var(--text-basic-color)">
        <span class="label">Email</span>
      </div>
    </div>
  `,
    styleUrl: './typography.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class LabelHostComponent {}

describe('Label', () => {
    it('should be in the label colour, the hint colour unless a theme sets its own', async () => {
        const fixture = TestBed.configureTestingModule({ imports: [NbThemeModule.forRoot()] }).createComponent(LabelHostComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement
        const colour = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement).color
        // A variable's colour, as an element in the theme shows it.
        const probe = (variable: string) => {
            const span = document.createElement('span')
            span.style.color = `var(${variable})`
            element.querySelector('.nb-theme-default')?.append(span)
            const value = getComputedStyle(span).color
            span.remove()
            return value
        }

        expect(probe('--text-hint-color')).not.toBe(probe('--text-basic-color'))
        expect(colour('.label.default')).toBe(probe('--text-hint-color'))
        expect(colour('.custom .label')).toBe(probe('--text-basic-color'))
    })
})
