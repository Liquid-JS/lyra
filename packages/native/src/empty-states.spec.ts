import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbButtonComponent,
    NbEmptyStateActionsComponent,
    NbEmptyStateComponent,
    NbEmptyStateDescriptionComponent,
    NbEmptyStateTitleComponent,
    NbIconLibraries,
    provideNbTheme
} from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
type Look = typeof LOOKS[number]

/** What each look sets, in px: the icon's size and gap, the title's size and weight, the gaps under it. */
const EXPECTED: Record<Look, { icon: number, iconGap: number, title: number, weight: string, textGap: number, actions: number }> = {
    default: { icon: 64, iconGap: 16, title: 22, weight: '700', textGap: 8, actions: 20 },
    android: { icon: 64, iconGap: 16, title: 22, weight: '400', textGap: 8, actions: 20 },
    // AdwStatusPage: a 128px icon, 36px gaps around the text, a title-1 title (181 % of 14.67px, 800), 12px over the
    // description.
    gnome: { icon: 128, iconGap: 36, title: 26.555, weight: '800', textGap: 12, actions: 36 },
    // ContentUnavailableView: a 48pt icon 19pt over a bold Title 2, the description 3pt under it, the actions 20pt under.
    ios: { icon: 48, iconGap: 19, title: 22, weight: '700', textGap: 3, actions: 20 },
    // PlaceholderMessage: a 96px icon, a 18px demibold heading, 8px apart, the action 26px under the text.
    kde: { icon: 96, iconGap: 8, title: 18, weight: '600', textGap: 8, actions: 26 },
    macos: { icon: 48, iconGap: 14, title: 17, weight: '700', textGap: 4, actions: 16 },
    // Fluent's Subtitle.
    windows: { icon: 64, iconGap: 16, title: 20, weight: '600', textGap: 8, actions: 20 }
}

// Each look's empty state, with an action and without.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        <nb-empty-state class="with-action" icon="search">
          <nb-empty-state-title>No results</nb-empty-state-title>
          <nb-empty-state-description>Nothing matches “quarterly report”.</nb-empty-state-description>
          <nb-empty-state-actions><button nbButton status="primary">Search all folders</button></nb-empty-state-actions>
        </nb-empty-state>
        <nb-empty-state class="without-action" icon="search">
          <nb-empty-state-title>This folder is empty</nb-empty-state-title>
          <nb-empty-state-description>Files you add to it show here.</nb-empty-state-description>
        </nb-empty-state>
      </div>
    }
  `,
    styleUrl: './empty-states.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbEmptyStateComponent, NbEmptyStateTitleComponent, NbEmptyStateDescriptionComponent, NbEmptyStateActionsComponent, NbButtonComponent]
})
class EmptyStatesComponent {
    readonly looks = LOOKS
}

describe('An empty state in each look', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', { search: '<svg viewBox="0 0 24 24"><rect width="24" height="24"/></svg>' })
        libraries.setDefaultPack('test')
        const fixture = TestBed.createComponent(EmptyStatesComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const part = (look: Look, kind: string, selector: string) =>
        element.querySelector(`[data-look="${look}"] .${kind} > ${selector}`) as HTMLElement
    const box = (look: Look, kind: string, selector: string) => part(look, kind, selector).getBoundingClientRect()
    const color = (value: string) => {
        const probe = document.createElement('span')
        probe.style.color = value
        document.body.appendChild(probe)
        const computed = getComputedStyle(probe).color
        probe.remove()
        return computed
    }
    const variable = (look: Look, name: string) =>
        getComputedStyle(element.querySelector(`[data-look="${look}"]`) as Element).getPropertyValue(`--${name}`).trim()

    it('should size and space its parts as the platform does', () => {
        for (const look of LOOKS) {
            const expected = EXPECTED[look]
            const icon = box(look, 'with-action', 'nb-icon')
            const title = box(look, 'with-action', 'nb-empty-state-title')
            const description = box(look, 'with-action', 'nb-empty-state-description')
            const actions = box(look, 'with-action', 'nb-empty-state-actions')
            const titleStyle = getComputedStyle(part(look, 'with-action', 'nb-empty-state-title'))
            expect(icon.width, `${look} icon`).toBeCloseTo(expected.icon, 1)
            expect(title.top - icon.bottom, `${look} icon gap`).toBeCloseTo(expected.iconGap, 1)
            expect(parseFloat(titleStyle.fontSize), `${look} title size`).toBeCloseTo(expected.title, 1)
            expect(titleStyle.fontWeight, `${look} title weight`).toBe(expected.weight)
            expect(description.top - title.bottom, `${look} text gap`).toBeCloseTo(expected.textGap, 1)
            expect(actions.top - description.bottom, `${look} actions`).toBeCloseTo(expected.actions, 1)
        }
    })

    it('should dim a GNOME status page\'s icon and keep its description in the text\'s colour', () => {
        const icon = getComputedStyle(part('gnome', 'without-action', 'nb-icon')).color
        expect(icon).toBe(color('rgb(0, 0, 6, 0.44)'))
        const description = getComputedStyle(part('gnome', 'without-action', 'nb-empty-state-description')).color
        expect(description).toBe(color(variable('gnome', 'text-basic-color')))
    })

    it('should show a KDE placeholder message at 75 % without an action and whole with one', () => {
        const dim = color('rgb(35, 38, 41, 0.75)')
        const whole = color(variable('kde', 'text-basic-color'))
        for (const selector of ['nb-icon', 'nb-empty-state-title', 'nb-empty-state-description']) {
            expect(getComputedStyle(part('kde', 'without-action', selector)).color, selector).toBe(dim)
            expect(getComputedStyle(part('kde', 'with-action', selector)).color, selector).toBe(whole)
        }
    })

    it('should give Apple\'s looks a secondary icon and description, and iOS the Subheadline for the description', () => {
        for (const look of ['ios', 'macos'] as const) {
            const hint = color(variable(look, 'text-hint-color'))
            expect(getComputedStyle(part(look, 'with-action', 'nb-icon')).color, look).toBe(hint)
            expect(getComputedStyle(part(look, 'with-action', 'nb-empty-state-description')).color, look).toBe(hint)
        }
        expect(getComputedStyle(part('ios', 'with-action', 'nb-empty-state-description')).fontSize).toBe('15px')
    })
})
