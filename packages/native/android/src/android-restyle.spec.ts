import { Component, NO_ERRORS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbButtonGroupComponent, NbButtonToggleDirective, NbTagComponent, provideNbTheme } from '@liquid-js/lyr-core'

// The parts of the Android look an app restyles, with the look's values and with the app's own set on the part.
@Component({
    template: `
    <div class="nb-theme-android">
      <span class="secondary-container" style="color: var(--route-tabset-tab-selected-background-color)"></span>
      <span class="primary" style="color: var(--text-primary-color)"></span>
      <nb-tag appearance="outline" text="Open" class="chip" />
      <nb-tag appearance="outline" text="Open" class="selected-chip" [selected]="true" />
      <nb-tag appearance="outline" text="Open" class="own-chip" />
      @for (own of [false, true]; track own) {
        <section [class.own-section]="own" [class.look-section]="!own">
          <p>Today</p>
          <h2 class="subtitle-2">Your move</h2>
          <nb-list><nb-list-item>Jane Doe</nb-list-item></nb-list>
          <nb-card><nb-card-header>Left open</nb-card-header><nb-list><nb-list-item>John Doe</nb-list-item></nb-list></nb-card>
        </section>
      }
      <nb-card><nb-card-header>Left open</nb-card-header><nb-list><nb-list-item class="own-row">John Doe</nb-list-item></nb-list></nb-card>
      @for (own of [false, true]; track own) {
        <nb-button-group segmented [class.own-thumb]="own" [class.look-thumb]="!own">
          <button nbButtonToggle [pressed]="true">Quick</button>
          <button nbButtonToggle>Daily</button>
        </nb-button-group>
      }
    </div>
  `,
    styleUrl: './android-restyle.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonGroupComponent, NbButtonToggleDirective, NbTagComponent],
    // Only the list's and card's elements' names matter to the CSS.
    schemas: [NO_ERRORS_SCHEMA]
})
class RestyleHostComponent {}

describe('Restyling the Android look\'s parts', () => {
    let element: HTMLElement

    beforeEach(async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(RestyleHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        element = fixture.nativeElement as HTMLElement
    })

    afterEach(() => element.remove())

    const style = (selector: string) => getComputedStyle(element.querySelector(selector) as HTMLElement)

    it('should draw an outline tag as Material\'s chip, without a fill, and a selected one on the secondary container', () => {
        expect(style('.chip').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        expect(style('.selected-chip').backgroundColor).toBe(style('.secondary-container').color)
        expect(style('.selected-chip').borderTopColor).toBe(style('.secondary-container').color)
    })

    it('should take a chip\'s fill from its variable set on the tag', () => {
        expect(style('.own-chip').backgroundColor).toBe('rgb(1, 2, 3)')
    })

    it('should draw a section\'s title in the primary colour, 8dp in, 24dp below what\'s above it', () => {
        for (const title of ['.look-section h2', '.look-section nb-card-header']) {
            expect(style(title).color, title).toBe(style('.primary').color)
            expect(style(title).padding, title).toBe('24px 8px 8px')
        }
        expect(style('.look-section nb-card nb-list-item').paddingInline).toBe('16px')
    })

    it('should take a section title\'s colour and padding, and its rows\' padding, from variables set around them', () => {
        for (const title of ['.own-section h2', '.own-section nb-card-header']) {
            expect(style(title).color, title).toBe('rgb(4, 5, 6)')
            expect(style(title).padding, title).toBe('20px 0px 8px')
        }
        expect(style('.own-section nb-card nb-list-item').paddingInline).toBe('6px')
    })

    it('should take a segmented group\'s thumb from its variables set on the group', () => {
        const thumb = (group: string) => getComputedStyle(element.querySelector(`.${group} [aria-pressed=true]`) as HTMLElement, '::after')
        expect(thumb('look-thumb').backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
        expect(thumb('own-thumb').backgroundColor).toBe('rgba(0, 0, 0, 0)')
        expect(thumb('own-thumb').boxShadow).toBe('none')
    })

    it('should let an app\'s plain rule pad a titled group\'s rows', () => {
        expect(style('nb-list-item.own-row').paddingInline).toBe('3px')
    })
})
