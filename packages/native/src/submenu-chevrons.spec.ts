import { Component, CUSTOM_ELEMENTS_SCHEMA, signal, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbMenuComponent, type NbMenuItem, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// A menu with a closed submenu in each look's context menu, and in its sidebar's place, outside one.
@Component({
    template: `
    <div [attr.dir]="dir()">
      @for (look of looks; track look) {
        <div [class]="'nb-theme-' + look" [attr.data-look]="look">
          <nb-context-menu style="display: block">
            <nb-menu [items]="items" />
          </nb-context-menu>
          <nb-menu class="outside" [items]="items" />
        </div>
      }
    </div>
  `,
    styleUrl: './submenu-chevrons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class SubmenusComponent {
    readonly looks = LOOKS
    readonly dir = signal<'ltr' | 'rtl'>('ltr')
    readonly items: NbMenuItem[] = [{ title: 'Move to', children: [{ title: 'Archive' }, { title: 'Trash' }] }]
}

/** Which way a chevron drawn pointing down points, turned by its transform: `end`, `start`, `down` or `up`. */
function pointing(icon: Element, dir: 'ltr' | 'rtl'): string {
    const transform = getComputedStyle(icon).transform
    const [a = 1, b = 0] = transform === 'none' ? [] : (/matrix\(([^)]+)\)/.exec(transform)?.[1].split(',').map(Number) ?? [])
    // Down, (0, 1), turned by the matrix: (c, d) = (-b, a) for a rotation.
    const [x, y] = [-b, a]
    if (Math.abs(y) > 0.5) {
        return y > 0 ? 'down' : 'up'
    }
    return (x > 0) === (dir === 'ltr') ? 'end' : 'start'
}

describe('A closed submenu\'s chevron', () => {
    for (const dir of ['ltr', 'rtl'] as const) {
        it(`should point to the row's end in every look, in a context menu and outside one, as platforms' menus do (${dir})`, async () => {
            TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
            const fixture = TestBed.createComponent(SubmenusComponent)
            fixture.componentInstance.dir.set(dir)
            document.body.appendChild(fixture.nativeElement)
            fixture.detectChanges()
            await fixture.whenStable()
            const element = fixture.nativeElement as HTMLElement
            const chevron = (look: string, where: string) => {
                const icon = element.querySelector(`[data-look="${look}"] ${where} .expand-state`)
                expect(icon, `${look} ${where}`).toBeTruthy()
                return pointing(icon as Element, dir)
            }

            for (const look of LOOKS) {
                expect(chevron(look, 'nb-context-menu'), look).toBe('end')
                expect(chevron(look, '.outside'), look).toBe('end')
            }
            fixture.destroy()
        })
    }
})
