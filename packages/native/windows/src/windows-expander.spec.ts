import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'
import { userEvent } from 'vitest/browser'

import {
    NbAccordionComponent,
    NbAccordionItemBodyComponent,
    NbAccordionItemComponent,
    NbAccordionItemHeaderComponent,
    NbBreadcrumbComponent,
    NbBreadcrumbsComponent,
    NbIconLibraries,
    NbThemeService,
    provideNbTheme
} from '@liquid-js/lyr-core'
import { provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'
import { nbWindowsLook } from '@liquid-js/lyr-native/windows'

// Breadcrumbs and an accordion, its middle item expanded, left to right and right to left, in the theme shown.
@Component({
    template: `
    @for (dir of ['ltr', 'rtl']; track dir) {
      <div [attr.dir]="dir" [class]="dir" style="width: 30rem">
        <nb-breadcrumbs>
          <nb-breadcrumb><a href="#">Settings</a></nb-breadcrumb>
          <nb-breadcrumb><a href="#">System</a></nb-breadcrumb>
          <nb-breadcrumb>Display</nb-breadcrumb>
        </nb-breadcrumbs>
        <nb-accordion>
          <nb-accordion-item>
            <nb-accordion-item-header>Brightness</nb-accordion-item-header>
            <nb-accordion-item-body>Change the brightness.</nb-accordion-item-body>
          </nb-accordion-item>
          <nb-accordion-item expanded>
            <nb-accordion-item-header>Units</nb-accordion-item-header>
            <nb-accordion-item-body>Metric or imperial.</nb-accordion-item-body>
          </nb-accordion-item>
          <nb-accordion-item>
            <nb-accordion-item-header>Scale</nb-accordion-item-header>
            <nb-accordion-item-body>Make text bigger.</nb-accordion-item-body>
          </nb-accordion-item>
        </nb-accordion>
      </div>
    }
  `,
    styleUrl: './windows-look.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbAccordionComponent,
        NbAccordionItemBodyComponent,
        NbAccordionItemComponent,
        NbAccordionItemHeaderComponent,
        NbBreadcrumbComponent,
        NbBreadcrumbsComponent
    ]
})
class ExpanderHostComponent {}

describe('the Windows look\'s breadcrumbs and expanders', () => {
    let host: HTMLElement

    async function render(theme: string) {
        TestBed.configureTestingModule({
            providers: [provideNbTheme({ name: 'default' }), provideNbPlatformLooks(nbWindowsLook)]
        })
        // The chevron comes from the essentials pack; its own drawing here.
        TestBed.inject(NbIconLibraries).registerSvgIcons('essentials', {
            'chevron-right-outline': '<svg viewBox="0 0 10 10"><path d="chevron"/></svg>'
        })
        TestBed.inject(NbThemeService).changeTheme(theme)
        const fixture = TestBed.createComponent(ExpanderHostComponent)
        host = fixture.nativeElement as HTMLElement
        host.className = `nb-theme-${theme}`
        fixture.detectChanges()
        await fixture.whenStable()
        fixture.detectChanges()
    }

    const all = (selector: string) => [...host.querySelectorAll<HTMLElement>(selector)]
    const one = (selector: string) => {
        const element = host.querySelector<HTMLElement>(selector)
        assert(element, `no ${selector}`)
        return element
    }
    const variable = (name: string) => getComputedStyle(host).getPropertyValue(`--${name}`).trim()
    // A colour as getComputedStyle gives it, e.g. rgb(…) for a hex value.
    const colorOf = (value: string) => {
        const probe = document.createElement('span')
        probe.style.color = value
        host.appendChild(probe)
        const color = getComputedStyle(probe).color
        probe.remove()
        return color
    }

    it('should draw breadcrumbs as a BreadcrumbBar: Body text in the primary colour, a 12px chevron between them', async () => {
        await render('windows')
        const crumbs = all('.ltr nb-breadcrumb')
        expect(crumbs.map((crumb) => crumb.querySelector('.separator nb-icon path')?.getAttribute('d') ?? null))
            .toEqual([null, 'chevron', 'chevron'])
        expect(all('.ltr .separator').map((separator) => separator.textContent?.trim())).toEqual(['', ''])
        const icon = one('.ltr .separator nb-icon')
        expect(icon.getBoundingClientRect().width).toBeCloseTo(12, 0)
        expect(getComputedStyle(icon).transform).toBe('none')
        // Pointing the way the text goes.
        expect(getComputedStyle(one('.rtl .separator nb-icon')).transform).toBe('matrix(-1, 0, 0, 1, 0, 0)')

        const text = colorOf(variable('text-basic-color'))
        const link = one('.ltr nb-breadcrumb a')
        expect(getComputedStyle(link).color).toBe(text)
        expect(getComputedStyle(one('.ltr nb-breadcrumb.current')).color).toBe(text)
        expect(getComputedStyle(icon).color).toBe(text)
        expect(getComputedStyle(link).fontSize).toBe('14px')
        expect(getComputedStyle(link).fontWeight).toBe(getComputedStyle(one('.ltr nb-breadcrumb.current')).fontWeight)

        // Lighter under the pointer, without an underline.
        await userEvent.hover(link)
        expect(getComputedStyle(link).color).toBe(colorOf(variable('text-hint-color')))
        expect(getComputedStyle(link).textDecorationLine).toBe('none')
        await userEvent.unhover(link)
    })

    it('should draw an accordion as Expanders: cards 4px apart, 48px headers, the content on the secondary fill', async () => {
        await render('windows')
        const accordion = one('.ltr nb-accordion')
        const items = all('.ltr nb-accordion-item')
        expect(getComputedStyle(accordion).borderTopWidth).toBe('0px')
        expect(getComputedStyle(accordion).boxShadow).toBe('none')
        for (const [index, item] of items.entries()) {
            const style = getComputedStyle(item)
            expect(style.borderTopWidth).toBe('1px')
            expect(style.borderTopColor).toBe(colorOf(variable('card-border-color')))
            expect(style.borderTopLeftRadius).toBe('4px')
            expect(style.borderBottomRightRadius).toBe('4px')
            const next = items[index + 1]
            if (next) {
                expect(next.getBoundingClientRect().top - item.getBoundingClientRect().bottom).toBeCloseTo(4, 0)
            }
        }

        const headers = all('.ltr nb-accordion-item-header')
        for (const header of headers) {
            expect(header.getBoundingClientRect().height).toBeCloseTo(48, 0)
            expect(getComputedStyle(header).fontSize).toBe('14px')
            expect(getComputedStyle(header).borderTopWidth).toBe('0px')
        }
        // Only the expanded header has a line under it, joining its content.
        expect(headers.map((header) => getComputedStyle(header).borderBottomColor === 'rgba(0, 0, 0, 0)'))
            .toEqual([true, false, true])
        const body = one('.ltr nb-accordion-item:not(.collapsed) nb-accordion-item-body')
        expect(getComputedStyle(body).backgroundColor).toBe(colorOf(variable('card-hover-background-color')))
        expect(getComputedStyle(one('.ltr nb-accordion-item:not(.collapsed) .item-body')).paddingTop).toBe('16px')
        // The header keeps its fill under the pointer.
        expect(colorOf(variable('accordion-header-hover-background-color'))).toBe(colorOf(variable('card-background-color')))
    })

    it('should put the header 16px from its start and its chevron in a 32px box 8px from its end, either way', async () => {
        await render('windows')
        for (const dir of ['ltr', 'rtl']) {
            const header = one(`.${dir} nb-accordion-item-header`)
            const box = one(`.${dir} nb-accordion-item-header .expansion-indicator`).getBoundingClientRect()
            const rect = header.getBoundingClientRect()
            const style = getComputedStyle(header)
            expect(style.paddingInlineStart).toBe('16px')
            expect(box.width).toBeCloseTo(32, 0)
            expect(box.height).toBeCloseTo(32, 0)
            const end = dir === 'ltr' ? rect.right - box.right : box.left - rect.left
            expect(end).toBeCloseTo(8, 0)
        }
    })

    it('should leave Lyra\'s own theme its slash and its one card', async () => {
        await render('default')
        expect(all('.ltr .separator').map((separator) => separator.textContent?.trim())).toEqual(['/', '/'])
        expect(host.querySelector('.ltr .separator nb-icon')).toBeNull()
        const items = all('.ltr nb-accordion-item')
        expect(items[1]?.getBoundingClientRect().top).toBeCloseTo(items[0]?.getBoundingClientRect().bottom ?? 0, 0)
        expect(getComputedStyle(one('.ltr nb-accordion')).borderTopWidth).toBe('1px')
    })
})
