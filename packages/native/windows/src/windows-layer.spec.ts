import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { assert } from 'vitest'

import { provideNbTheme } from '@liquid-js/lyr-core'

// Layouts' elements as the structure CSS names them, in the Windows themes and Lyra's own: beside an open sidebar under
// a header, beside a compacted one, beside a collapsed one, under a header alone, and with neither.
@Component({
    template: `
    @for (theme of themes; track theme) {
      <div [class]="'nb-theme-' + theme" [attr.data-theme]="theme" style="width: 800px">
        @for (layout of layouts; track layout.id) {
          <nb-layout [attr.data-layout]="layout.id">
            <div class="scrollable-container">
              <div class="layout">
                @if (layout.header) {
                  <nb-layout-header></nb-layout-header>
                }
                <div class="layout-container" style="display: flex">
                  @if (layout.sidebar) {
                    <nb-sidebar [class]="layout.sidebar" style="width: 200px"></nb-sidebar>
                  }
                  <div class="content">
                    <div class="columns"><nb-layout-column>The page</nb-layout-column></div>
                  </div>
                </div>
              </div>
            </div>
          </nb-layout>
        }
      </div>
    }
  `,
    styleUrl: './windows-look.spec.scss',
    encapsulation: ViewEncapsulation.None,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
class WindowsLayersComponent {
    readonly themes = ['windows', 'windows-dark', 'default']
    readonly layouts = [
        { id: 'pane', header: true, sidebar: 'start expanded' },
        { id: 'compact', header: true, sidebar: 'start compacted' },
        { id: 'collapsed', header: true, sidebar: 'start collapsed' },
        { id: 'top', header: true, sidebar: '' },
        { id: 'none', header: false, sidebar: '' }
    ]
}

describe('the Windows look\'s content layer', () => {
    function render() {
        const fixture = TestBed.configureTestingModule({ providers: [provideNbTheme()] }).createComponent(WindowsLayersComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        return (theme: string, id: string) => {
            const content = host.querySelector<HTMLElement>(`[data-theme="${theme}"] [data-layout="${id}"] .content`)
            const column = content?.querySelector('nb-layout-column')
            assert(content && column, `no ${id} layout in ${theme}`)
            const style = getComputedStyle(content)
            return {
                background: style.backgroundColor,
                column: getComputedStyle(column).backgroundColor,
                top: style.borderTopWidth,
                start: style.borderInlineStartWidth,
                corner: style.borderStartStartRadius,
                stroke: style.borderTopColor
            }
        }
    }

    it('should put the page beside a sidebar on a layer, edged along its top and the sidebar\'s side, its corner rounded', () => {
        const layer = render()
        expect(layer('windows', 'pane')).toEqual({
            // LayerFillColorDefault, #80ffffff, over Mica's #f3f3f3; CardStrokeColorDefault.
            background: 'rgb(249, 249, 249)',
            column: 'rgb(249, 249, 249)',
            top: '1px',
            start: '1px',
            corner: '8px',
            stroke: 'rgba(0, 0, 0, 0.06)'
        })
        // #4c3a3a3a over #202020.
        expect(layer('windows-dark', 'pane')).toEqual(expect.objectContaining({ background: 'rgb(40, 40, 40)', corner: '8px' }))
        expect(layer('windows', 'compact')).toEqual(expect.objectContaining({ start: '1px', corner: '8px' }))
    })

    it('should edge the layer along its top only, square, under a header alone or beside a collapsed sidebar', () => {
        const layer = render()
        for (const id of ['top', 'collapsed']) {
            expect(layer('windows', id), id).toEqual(expect.objectContaining({
                background: 'rgb(249, 249, 249)',
                top: '1px',
                start: '0px',
                corner: '0px'
            }))
        }
    })

    it('should draw no layer in a layout without a header or a sidebar, nor in Lyra\'s own themes', () => {
        const layer = render()
        expect(layer('windows', 'none')).toEqual(expect.objectContaining({ background: 'rgba(0, 0, 0, 0)', top: '0px' }))
        expect(layer('windows', 'none').column).toBe('rgb(243, 243, 243)')
        expect(layer('default', 'pane')).toEqual(expect.objectContaining({ background: 'rgba(0, 0, 0, 0)', top: '0px', corner: '0px' }))
    })
})
