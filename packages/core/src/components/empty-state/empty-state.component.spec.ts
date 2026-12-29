import { Component, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'

import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent,
    NbIconConfig,
    NbIconLibraries,
    provideNbTheme
} from '@liquid-js/lyr-core'

@Component({
    // The theme applies in an element with its class.
    template: `
    <div class="nb-theme-default" [attr.dir]="dir()">
      <div class="box">
        <nb-empty-state class="full" [icon]="icon()">
          <nb-empty-state-title class="title">No results</nb-empty-state-title>
          <nb-empty-state-description class="description">
            Nothing matches “quarterly report”. Try other words, or search all the folders you can open.
          </nb-empty-state-description>
          <nb-empty-state-actions class="actions">
            <button nbButton class="first" status="primary">Search all folders</button>
            <button nbButton class="second">Clear</button>
          </nb-empty-state-actions>
        </nb-empty-state>
      </div>
      <div class="row">
        <nb-empty-state class="in-row">
          <nb-empty-state-title class="heading-title"><h2>This folder is empty</h2></nb-empty-state-title>
        </nb-empty-state>
      </div>
      <nb-card class="card">
        <nb-card-body>
          <nb-empty-state class="in-card">
            <img class="picture" alt="" width="80" height="40" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
            <nb-empty-state-description class="card-description"><p>One</p><p>Two</p></nb-empty-state-description>
          </nb-empty-state>
        </nb-card-body>
      </nb-card>
    </div>
  `,
    styleUrl: './empty-state.component.spec.scss',
    styles: `
      .box { width: 40rem; height: 30rem; }
      .row { display: flex; width: 30rem; height: 12rem; }
      .card { height: 20rem; width: 30rem; }
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [
        NbEmptyStateComponent,
        NbEmptyStateTitleComponent,
        NbEmptyStateDescriptionComponent,
        NbEmptyStateActionsComponent,
        NbButtonComponent,
        NbCardComponent,
        NbCardBodyComponent
    ]
})
class EmptyStateHostComponent {
    readonly dir = signal('ltr')
    readonly icon = signal<string | NbIconConfig | undefined>('search')
}

describe('NbEmptyStateComponent', () => {
    let fixture: ComponentFixture<EmptyStateHostComponent>
    let element: HTMLElement

    const render = async () => {
        fixture.detectChanges()
        await fixture.whenStable()
    }
    const find = (selector: string) => element.querySelector(selector) as HTMLElement
    const box = (selector: string) => find(selector).getBoundingClientRect()
    const style = (selector: string) => getComputedStyle(find(selector))
    const rootPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize)
    /** A theme variable's value where the empty state is. */
    const theme = (name: string) => getComputedStyle(find('.full')).getPropertyValue(`--${name}`).trim()
    /** A colour as the browser computes it, e.g. a variable's hex value as `rgb(…)`. */
    const color = (value: string) => {
        const probe = document.createElement('span')
        probe.style.color = value
        document.body.appendChild(probe)
        const computed = getComputedStyle(probe).color
        probe.remove()
        return computed
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            search: '<svg viewBox="0 0 24 24"><rect width="24" height="24"/></svg>',
            folder: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"/></svg>'
        })
        libraries.setDefaultPack('test')
        fixture = TestBed.createComponent(EmptyStateHostComponent)
        element = fixture.nativeElement
        document.body.appendChild(element)
        await render()
    })

    afterEach(() => element.remove())

    it('should show the icon first, hidden from screen readers, and the parts in the markup\'s order', () => {
        const parts = Array.from(find('.full').children).map((child) => child.localName)
        expect(parts).toEqual(['nb-icon', 'nb-empty-state-title', 'nb-empty-state-description', 'nb-empty-state-actions'])
        const icon = find('.full > nb-icon')
        expect(icon.getAttribute('aria-hidden')).toBe('true')
        expect(icon.querySelector('rect')).not.toBeNull()
    })

    it('should take the icon as a config, and leave it out without one', async () => {
        fixture.componentInstance.icon.set({ icon: 'folder', status: 'primary' })
        await render()
        expect(find('.full > nb-icon circle')).not.toBeNull()
        expect(style('.full > nb-icon').color).toBe(color(theme('icon-primary-color')))

        fixture.componentInstance.icon.set(undefined)
        await render()
        expect(find('.full > nb-icon')).toBeNull()
    })

    it('should fill its container and centre its parts both ways', () => {
        const outer = box('.box')
        const state = box('.full')
        expect(state.width).toBe(outer.width)
        expect(state.height).toBe(outer.height)

        const centre = outer.left + outer.width / 2
        for (const part of ['.full > nb-icon', '.title', '.description', '.actions']) {
            const inner = box(part)
            expect(Math.abs(inner.left + inner.width / 2 - centre), part).toBeLessThanOrEqual(1)
        }
        expect(style('.description').textAlign).toBe('center')
        const above = box('.full > nb-icon').top - outer.top
        const below = outer.bottom - box('.actions').bottom
        expect(Math.abs(above - below)).toBeLessThanOrEqual(1)
    })

    it('should fill a flex row as an item and a card\'s body', () => {
        expect(box('.in-row').width).toBe(box('.row').width)
        expect(box('.in-row').height).toBe(box('.row').height)

        const body = box('.card nb-card-body')
        const state = box('.in-card')
        expect(state.height).toBe(body.height - parseFloat(getComputedStyle(find('.card nb-card-body')).paddingTop) * 2)
        const content = box('.picture').top - state.top
        expect(Math.abs(content - (state.bottom - box('.card-description').bottom))).toBeLessThanOrEqual(1)
    })

    it('should size and space its parts by the theme', () => {
        const rem = rootPx()
        const icon = box('.full > nb-icon')
        expect(icon.width).toBe(4 * rem)
        expect(icon.height).toBe(4 * rem)
        expect(style('.full > nb-icon').color).toBe(color(theme('text-hint-color')))

        expect(box('.title').top - icon.bottom).toBe(rem)
        expect(box('.description').top - box('.title').bottom).toBe(0.5 * rem)
        expect(box('.actions').top - box('.description').bottom).toBe(1.25 * rem)
        expect(box('.second').left - box('.first').right).toBe(0.5 * rem)

        expect(box('.description').width).toBeLessThanOrEqual(22 * rem)
        expect(box('.description').width).toBeGreaterThan(20 * rem)
        const full = box('.full')
        expect(box('.full > nb-icon').top - full.top).toBeGreaterThanOrEqual(2.5 * rem)
        expect(parseFloat(style('.full').paddingInlineStart)).toBe(1.5 * rem)
    })

    it('should set the title\'s and the description\'s type and colours', () => {
        const title = style('.title')
        expect(title.fontSize).toBe(`${1.375 * rootPx()}px`)
        expect(title.fontWeight).toBe('700')
        expect(title.color).toBe(color(theme('text-basic-color')))
        const description = style('.description')
        expect(description.fontSize).toBe(`${0.9375 * rootPx()}px`)
        expect(description.color).toBe(color(theme('text-hint-color')))
    })

    it('should give a heading in the title the title\'s type, without a margin, whatever its level', () => {
        const heading = style('.heading-title h2')
        const title = style('.heading-title')
        expect(heading.fontSize).toBe(title.fontSize)
        expect(heading.fontWeight).toBe(title.fontWeight)
        expect(heading.lineHeight).toBe(title.lineHeight)
        expect(heading.color).toBe(title.color)
        expect(heading.marginTop).toBe('0px')
        expect(heading.marginBottom).toBe('0px')
    })

    it('should give a picture in the icon\'s place the icon\'s gap, and paragraphs of the description the text gap', () => {
        const rem = rootPx()
        expect(box('.card-description').top - box('.picture').bottom).toBe(rem)
        const [one, two] = Array.from(find('.card-description').querySelectorAll('p')).map((p) => p.getBoundingClientRect())
        expect(two.top - one.bottom).toBe(0.5 * rem)
    })

    it('should take its sizes from the theme\'s variables', async () => {
        const state = find('.full')
        state.style.setProperty('--empty-state-icon-size', '2rem')
        state.style.setProperty('--empty-state-text-max-width', '10rem')
        state.style.setProperty('--empty-state-actions-margin', '3rem')
        await render()
        const rem = rootPx()
        expect(box('.full > nb-icon').width).toBe(2 * rem)
        expect(box('.description').width).toBeLessThanOrEqual(10 * rem)
        expect(box('.actions').top - box('.description').bottom).toBe(3 * rem)
    })

    it('should centre its parts and put the first action on the right in a right-to-left page', async () => {
        fixture.componentInstance.dir.set('rtl')
        await render()
        const outer = box('.box')
        const centre = outer.left + outer.width / 2
        for (const part of ['.full > nb-icon', '.title', '.description', '.actions']) {
            const inner = box(part)
            expect(Math.abs(inner.left + inner.width / 2 - centre), part).toBeLessThanOrEqual(1)
        }
        expect(box('.first').left).toBeGreaterThan(box('.second').right)
    })
})
