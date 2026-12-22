import { assert } from 'vitest'
import { Component, signal, viewChild, ElementRef, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { RouterModule } from '@angular/router'
import { NbLayoutComponent, NbLayoutColumnComponent } from '../layout/layout.component'
import { NbTooltipDirective } from '../tooltip/tooltip.directive'
import { NbPopoverDirective } from './popover.directive'
import { NbPosition, provideNbTheme } from '@liquid-js/lyr-core'

const CORNERS = [
    NbPosition.TOP_START,
    NbPosition.TOP_END,
    NbPosition.BOTTOM_START,
    NbPosition.BOTTOM_END,
    NbPosition.START_TOP,
    NbPosition.START_BOTTOM,
    NbPosition.END_TOP,
    NbPosition.END_BOTTOM
]

@Component({
    selector: 'nb-overlay-arrow-test',
    template: `
    <nb-layout>
      <nb-layout-column>
        <div class="arrow-host">
          <button #popoverButton aria-label="Popover" [nbPopover]="content" [nbPopoverPlacement]="position()"
            nbPopoverAdjustment="noop"></button>
          <button #tooltipButton aria-label="Tooltip" [nbTooltip]="text" [nbTooltipPlacement]="position()"
            nbTooltipAdjustment="noop"></button>
        </div>
        <ng-template #content><div class="arrow-content"></div></ng-template>
      </nb-layout-column>
    </nb-layout>
  `,
    styleUrl: './popover-arrow.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbPopoverDirective, NbTooltipDirective, RouterModule]
})
class NbOverlayArrowTestComponent {
    readonly position = signal(NbPosition.TOP)
    readonly text = 'A tooltip wider and taller than its button'
    readonly popoverButton = viewChild.required<ElementRef<HTMLElement>>('popoverButton')
    readonly tooltipButton = viewChild.required<ElementRef<HTMLElement>>('tooltipButton')
    readonly popover = viewChild.required(NbPopoverDirective)
    readonly tooltip = viewChild.required(NbTooltipDirective)
}

// An arrow points at its host: its middle is within the host's extent along the edge the overlay lines up with.
function expectPointsAtHost(arrow: Element | null, host: HTMLElement, position: NbPosition, kind: string) {
    assert(arrow, `no ${kind} arrow at ${position}`)
    const arrowRect = arrow.getBoundingClientRect()
    const hostRect = host.getBoundingClientRect()
    const vertical = position.startsWith('top') || position.startsWith('bottom')
    const middle = vertical ? arrowRect.left + arrowRect.width / 2 : arrowRect.top + arrowRect.height / 2
    const [from, to] = vertical ? [hostRect.left, hostRect.right] : [hostRect.top, hostRect.bottom]
    expect(middle, `${kind} at ${position}`).toBeGreaterThanOrEqual(from)
    expect(middle, `${kind} at ${position}`).toBeLessThanOrEqual(to)
}

describe('overlay arrows', () => {
    it('should point a corner popover\'s and tooltip\'s arrow at the host', async () => {
        TestBed.configureTestingModule({
            imports: [RouterModule.forRoot([])],
            providers: [provideNbTheme()]
        })
        const fixture = TestBed.createComponent(NbOverlayArrowTestComponent)
        const host = fixture.componentInstance
        fixture.detectChanges()
        await fixture.whenStable()

        for (const position of CORNERS) {
            host.position.set(position)
            fixture.detectChanges()
            for (const [kind, directive, button] of [
                ['popover', host.popover(), host.popoverButton()],
                ['tooltip', host.tooltip(), host.tooltipButton()]
            ] as const) {
                directive.show()
                fixture.detectChanges()
                await fixture.whenStable()
                await new Promise((done) => requestAnimationFrame(done))
                expectPointsAtHost(document.querySelector(`nb-${kind} .arrow`), button.nativeElement, position, kind)
                directive.hide()
                fixture.detectChanges()
                await fixture.whenStable()
            }
        }
    })
})

@Component({
    template: `
    <nb-layout>
      <nb-layout-column>
        <div class="arrow-host">
          <button aria-label="Popover" nbPopover="Sort by name" [nbPopoverArrow]="arrow()"></button>
          <button aria-label="Tooltip" nbTooltip="Add a project" [nbTooltipArrow]="arrow()"></button>
        </div>
      </nb-layout-column>
    </nb-layout>
  `,
    styleUrl: './popover-arrow.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutColumnComponent, NbPopoverDirective, NbTooltipDirective, RouterModule]
})
class NbOverlayNoArrowTestComponent {
    readonly arrow = signal(true)
    readonly popover = viewChild.required(NbPopoverDirective)
    readonly tooltip = viewChild.required(NbTooltipDirective)
}

describe('overlays without arrows', () => {
    const shown = async (fixture: ComponentFixture<NbOverlayNoArrowTestComponent>, kind: 'popover' | 'tooltip') => {
        const directive = kind === 'popover' ? fixture.componentInstance.popover() : fixture.componentInstance.tooltip()
        directive.show()
        fixture.detectChanges()
        await fixture.whenStable()
        const arrow = document.querySelector<HTMLElement>(`nb-${kind} .arrow`)
        assert(arrow, `no ${kind}`)
        const style = getComputedStyle(arrow)
        const result = { display: style.display, width: arrow.getBoundingClientRect().width }
        directive.hide()
        fixture.detectChanges()
        await fixture.whenStable()
        return result
    }

    it('should leave out a popover\'s and a tooltip\'s arrow with nbPopoverArrow and nbTooltipArrow set to false', async () => {
        TestBed.configureTestingModule({ imports: [RouterModule.forRoot([])], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NbOverlayNoArrowTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()

        for (const kind of ['popover', 'tooltip'] as const) {
            expect((await shown(fixture, kind)).display, kind).toBe('block')
        }
        fixture.componentInstance.arrow.set(false)
        fixture.detectChanges()
        for (const kind of ['popover', 'tooltip'] as const) {
            expect((await shown(fixture, kind)).display, kind).toBe('none')
        }
    })

    it('should size a tooltip\'s arrow by tooltip-arrow-size, so a theme can leave it out with 0', async () => {
        TestBed.configureTestingModule({ imports: [RouterModule.forRoot([])], providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(NbOverlayNoArrowTestComponent)
        fixture.detectChanges()
        await fixture.whenStable()
        expect((await shown(fixture, 'tooltip')).width).toBe(12)

        // A theme sets it where the overlays are, as here on their container.
        const container = document.querySelector<HTMLElement>('.cdk-overlay-container')
        assert(container)
        container.style.setProperty('--tooltip-arrow-size', '0px')
        try {
            expect((await shown(fixture, 'tooltip')).width).toBe(0)
        } finally {
            container.style.removeProperty('--tooltip-arrow-size')
        }
    })
})
