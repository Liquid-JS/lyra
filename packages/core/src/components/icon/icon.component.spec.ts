/// <reference types="@vitest/browser-playwright" />

import { Component, ElementRef, input } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { By } from '@angular/platform-browser'
import { cdp } from 'vitest/browser'

import { NbIconLibraries, NbIconComponent, provideNbTheme } from '@liquid-js/lyr-core'

@Component({
    template: ' <nb-icon #iconEl [icon]="icon()" /> ',
    imports: [NbIconComponent]
})
class IconTestComponent {
    readonly icon = input(undefined)
}

describe('Component: NbIcon', () => {
    let fixture: ComponentFixture<IconTestComponent>
    let iconElement: ElementRef
    let iconsLibrary: NbIconLibraries

    beforeEach(() => {
        const bed = TestBed.configureTestingModule({
            imports: [IconTestComponent],
            providers: [provideNbTheme(), NbIconLibraries]
        })

        fixture = bed.createComponent(IconTestComponent)
        iconsLibrary = bed.inject(NbIconLibraries)

        iconsLibrary.registerSvgPack('svg-pack', { home: '<svg><rect></rect></svg>' }, { packClass: 'custom-pack' })
        iconsLibrary.setDefaultPack('svg-pack')

        iconElement = fixture.debugElement.query(By.directive(NbIconComponent))
    })

    it('should add pack classes that contain several names', () => {
        iconsLibrary.registerSvgPack('multi-class-pack', { home: '<svg></svg>' }, { packClass: 'pack-a pack-b' })
        iconsLibrary.setDefaultPack('multi-class-pack')
        fixture.componentRef.setInput('icon', 'home')
        expect(() => fixture.detectChanges()).not.toThrow()

        expect(iconElement.nativeElement.classList.contains('pack-a')).toBe(true)
        expect(iconElement.nativeElement.classList.contains('pack-b')).toBe(true)
    })

    it('should render icon', () => {
        fixture.componentRef.setInput('icon', 'home')
        fixture.detectChanges()

        const svg = iconElement.nativeElement.querySelector('svg')

        expect(iconElement.nativeElement.classList.contains('custom-pack')).toBeTruthy()
        expect(svg.innerHTML).toContain('<rect></rect>')
    })

    it('should show an icon once it loads', async () => {
        iconsLibrary.registerSvgIcons('svg-pack', { gear: () => Promise.resolve('<svg><circle></circle></svg>') })
        fixture.componentRef.setInput('icon', 'gear')
        fixture.detectChanges()
        expect(iconElement.nativeElement.innerHTML).toBe('')

        await fixture.whenStable()

        expect(iconElement.nativeElement.innerHTML).toBe('<svg width="100%" height="100%" fill="currentColor"><circle></circle></svg>')
    })

    it('should show an icon registered after it rendered', async () => {
        fixture.componentRef.setInput('icon', 'gear')
        fixture.detectChanges()
        expect(iconElement.nativeElement.innerHTML).toBe('')

        iconsLibrary.registerSvgIcons('svg-pack', { gear: '<svg><circle></circle></svg>' })
        await fixture.whenStable()

        expect(iconElement.nativeElement.innerHTML).toBe('<svg width="100%" height="100%" fill="currentColor"><circle></circle></svg>')
    })

    describe('for screen readers', () => {
        @Component({
            template: `
                <button type="button" class="named"><nb-icon icon="edit" pack="symbols" />Edit</button>
                <button type="button" class="by-icon"><nb-icon icon="visibility" pack="symbols" [attr.aria-label]="label" /></button>
            `,
            imports: [NbIconComponent]
        })
        class LabelledIconsComponent {
            readonly label = 'Show password'
        }

        // The accessible names Chrome gives the buttons of the frames the tests run in, in order.
        async function buttonNames() {
            interface Frame { frame: { id: string }, childFrames?: Frame[] }
            interface AXNode { role?: { value?: string }, name?: { value?: string } }
            const { frameTree } = await cdp().send('Page.getFrameTree') as { frameTree: Frame }
            const frames = (frame: Frame): string[] => [frame.frame.id, ...(frame.childFrames ?? []).flatMap(frames)]
            const names = new Array<string | undefined>()
            for (const frameId of frames(frameTree)) {
                const { nodes } = await cdp().send('Accessibility.getFullAXTree', { frameId }) as { nodes: AXNode[] }
                names.push(...nodes.filter((node) => node.role?.value === 'button').map((node) => node.name?.value))
            }
            return names
        }

        it('should keep a ligature font\'s icon name out of the name of the button it\'s in', async () => {
            iconsLibrary.registerFontPack('symbols', { packClass: 'material-symbols', ligature: true })
            const icons = TestBed.createComponent(LabelledIconsComponent)
            icons.detectChanges()
            await icons.whenStable()
            const icon = (icons.nativeElement as HTMLElement).querySelector('.named nb-icon') as HTMLElement

            expect(icon.textContent).toBe('edit')
            expect(icon.hasAttribute('aria-hidden')).toBe(false)
            const names = await buttonNames()
            expect(names).toContain('Edit')
            expect(names).not.toContain('edit Edit')
        })

        it('should keep the name an app gives an icon, bound or not', async () => {
            iconsLibrary.registerFontPack('symbols', { packClass: 'material-symbols', ligature: true })
            const icons = TestBed.createComponent(LabelledIconsComponent)
            icons.detectChanges()
            await icons.whenStable()

            expect(await buttonNames()).toContain('Show password')
        })
    })

    describe('with SVGs of other icon sets', () => {
        const lucide = `<!-- @license lucide-static - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
>
  <path d="m15 5 4 4" />
</svg>`
        const fluent = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><path d="M2 2h16v16H2z"/></svg>'
        const framework7 = '<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56"><path d="M8 8h40v40H8z"/></svg>'
        const unscaled = '<svg xmlns="http://www.w3.org/2000/svg" width="32px" height="32px"><path d="M0 0h32v32H0z"/></svg>'
        const coloured = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#ff0000" d="M0 0h12v24H0z"/><path style="fill: #0000ff" d="M12 0h12v24H12z"/></svg>'

        @Component({
            template: `
                <span style="color: rgb(0, 128, 0)">
                    @for (icon of icons; track icon) {
                        <nb-icon [icon]="icon" pack="sets" style="width: 16px; height: 16px" />
                    }
                </span>
            `,
            imports: [NbIconComponent]
        })
        class IconSetsComponent {
            readonly icons = ['lucide', 'fluent', 'framework7', 'unscaled', 'coloured']
        }

        function render() {
            iconsLibrary.registerSvgPack('sets', { lucide, fluent, framework7, unscaled, coloured })
            const sets = TestBed.createComponent(IconSetsComponent)
            document.body.appendChild(sets.nativeElement)
            sets.detectChanges()
            const element: HTMLElement = sets.nativeElement
            const svgs = Array.from(element.querySelectorAll('nb-icon > svg'))
            const paths = (index: number) => Array.from(svgs[index]?.querySelectorAll('path') ?? []).map((path) => getComputedStyle(path))
            return { sets, svgs, paths }
        }

        it('should fit any SVG to the icon\'s box, whatever its own width and height', () => {
            const { sets, svgs } = render()

            expect(svgs).toHaveLength(5)
            for (const svg of svgs) {
                const { width, height } = svg.getBoundingClientRect()
                expect([width, height]).toEqual([16, 16])
            }
            // An SVG without a viewBox scales from its own size.
            expect(svgs[3]?.getAttribute('viewBox')).toBe('0 0 32 32')
            sets.nativeElement.remove()
        })

        it('should give an SVG without a colour of its own the text colour, and keep the colours of others', () => {
            const { sets, paths } = render()
            const green = 'rgb(0, 128, 0)'

            expect(paths(0)[0]?.fill).toBe('none')
            expect(paths(0)[0]?.stroke).toBe(green)
            expect(paths(1)[0]?.fill).toBe(green)
            expect(paths(2)[0]?.fill).toBe(green)
            expect(paths(4).map((path) => path.fill)).toEqual(['rgb(255, 0, 0)', 'rgb(0, 0, 255)'])
            sets.nativeElement.remove()
        })
    })
})
