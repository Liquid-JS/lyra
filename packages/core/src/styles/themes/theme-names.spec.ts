import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

@Component({
    template: '<div class="names"></div>',
    styleUrl: './theme-names.spec.scss',
    encapsulation: ViewEncapsulation.None
})
class ThemeNamesHostComponent {}

// A theme's misspelt names are warned of, where other variables start like them; an app's own variables, named apart
// from Lyra's, aren't.
describe('theme names that are likely misspelt', () => {
    let problems: string

    beforeEach(() => {
        const fixture = TestBed.createComponent(ThemeNamesHostComponent)
        fixture.detectChanges()
        problems = getComputedStyle(fixture.nativeElement.querySelector('.names') as HTMLElement).getPropertyValue('--problems')
    })

    it('should name a variable that starts like others but none of them', () => {
        expect(problems).toContain('`button-filled-primary-background-colour` isn\'t a theme variable')
    })

    it('should name a value that names no variable but starts like others', () => {
        expect(problems).toContain('`card-text-color: text-hint-colour` names no theme variable')
    })

    it('should pass variables and values of an app\'s own, custom statuses, and CSS values', () => {
        for (const name of ['card-border-color', 'color-accent', 'app-header-logo-size', 'brand', 'open-sans', 'my-font-family']) {
            expect(problems).not.toContain(name)
        }
    })
})
