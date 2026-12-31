import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import { NbMenuComponent, type NbMenuItem, provideNbMenu, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const

// Each look's context menu, and its sidebar's place, with every kind of row: plain, with an icon, a count, a submenu, a
// shortcut, under a group's heading and with a check.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div [attr.dir]="dir" [attr.data-dir]="dir">
        @for (look of looks; track look) {
          <div [class]="'nb-theme-' + look" [attr.data-look]="look">
            <nb-context-menu style="display: block; width: 16rem">
              <nb-menu [items]="items" />
            </nb-context-menu>
            <nb-sidebar style="display: block; width: 16rem">
              <nb-menu [items]="items" />
            </nb-sidebar>
          </div>
        }
      </div>
    }
  `,
    styleUrl: './menu-rows.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class MenuRowsComponent {
    readonly looks = LOOKS
    readonly items: NbMenuItem[] = [
        { title: 'Copy', shortcut: 'Ctrl+C' },
        { title: 'Share', icon: { icon: 'paper-plane-outline', pack: 'essentials' } },
        { title: 'Inbox', badge: { text: '12', status: 'danger' } },
        { title: 'Move to', children: [{ title: 'Archive' }, { title: 'Trash' }] },
        { title: 'Rename' },
        { title: '', divider: true },
        { title: 'Sort by', group: true },
        { title: 'Name', ariaRole: 'radio', checked: true },
        { title: 'Date', ariaRole: 'radio', checked: false }
    ]
}

describe('The rows of a menu in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme(), provideNbMenu(), provideRouter([])] })
        const fixture = TestBed.createComponent(MenuRowsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const where = ['nb-context-menu', 'nb-sidebar']
    const item = (dir: string, look: string, menu: string, title: string) => {
        const link = element.querySelector<HTMLElement>(`[data-dir="${dir}"] [data-look="${look}"] ${menu} a[title="${title}"]`)
        expect(link, `${dir} ${look} ${menu} ${title}`).toBeTruthy()
        return link as HTMLElement
    }
    // The box of an element's first text, as drawn.
    const text = (host: Element) => {
        const range = document.createRange()
        range.selectNodeContents([...host.querySelectorAll('span')].find((span) => span.textContent?.trim() && !span.children.length) ?? host)
        return range.getBoundingClientRect()
    }
    // The baseline of an element's text, where an empty inline block after it sits.
    const baseline = (host: Element) => {
        const span = [...host.querySelectorAll('span')].find((each) => each.textContent?.trim() && !each.children.length) as HTMLElement
        const marker = document.createElement('span')
        marker.style.display = 'inline-block'
        span.append(marker)
        const bottom = marker.getBoundingClientRect().bottom
        marker.remove()
        return bottom
    }

    it('should be as tall as a plain row with an icon, a count, a submenu\'s chevron or a shortcut', () => {
        for (const look of LOOKS) {
            for (const menu of where) {
                const plain = item('ltr', look, menu, 'Rename').getBoundingClientRect().height
                for (const title of ['Copy', 'Share', 'Inbox', 'Move to']) {
                    expect(item('ltr', look, menu, title).getBoundingClientRect().height, `${look} ${menu} ${title}`).toBeCloseTo(plain, 0)
                }
            }
        }
    })

    it('should draw a submenu\'s chevron as large as the items\' icons', () => {
        for (const look of LOOKS) {
            const chevron = item('ltr', look, 'nb-sidebar', 'Move to').querySelector('.expand-state') as Element
            const icon = item('ltr', look, 'nb-sidebar', 'Share').querySelector('.menu-icon') as Element
            expect(chevron.getBoundingClientRect().height, look).toBeCloseTo(icon.getBoundingClientRect().height, 0)
        }
    })

    it('should put a shortcut on the title\'s baseline', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const menu of where) {
                    const link = item(dir, look, menu, 'Copy')
                    const shortcut = baseline(link.querySelector('.menu-shortcut') as Element)
                    expect(shortcut, `${dir} ${look} ${menu}`).toBeCloseTo(baseline(link.querySelector('.menu-title') as Element), 0)
                }
            }
        }
    })

    it('should start a group\'s heading where its items\' titles start', () => {
        for (const dir of ['ltr', 'rtl']) {
            for (const look of LOOKS) {
                for (const menu of where) {
                    const heading = text(element.querySelector(`[data-dir="${dir}"] [data-look="${look}"] ${menu} .menu-group`) as Element)
                    const title = text(item(dir, look, menu, 'Name').querySelector('.menu-title') as Element)
                    const start = (rect: DOMRect) => dir === 'ltr' ? rect.left : rect.right
                    expect(start(heading), `${dir} ${look} ${menu}`).toBeCloseTo(start(title), 0)
                }
            }
        }
    })
})
