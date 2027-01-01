import { afterNextRender, Component, ElementRef, inject, ViewEncapsulation } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { NbCardBodyComponent, NbCardComponent, NbLayoutColumnComponent, NbLayoutComponent, NbLayoutHeaderComponent, NbSearchComponent, NbThemeService } from '@liquid-js/lyr-core'

import { loadPlaygroundTheme } from '../playground/playground-theme'
import { kit } from './specimen'

/**
 * A search field in place, `type="field"`, and the strip a `type="bar"` search opens under the layout's header, open:
 * the strip is tagged once it's open, as the search renders it in the header. A page of its own, as the strip is the
 * layout's; at a phone's width, with the `device` query parameter `phone`, the strip alone, whose field takes its width
 * there.
 */
@Component({
    template: `
        @if (themeLoaded()) {
        <nb-layout>
            <nb-layout-header>
                <span class="kit-brand">Acme</span>
                <nb-search type="bar"
                    tag="kit-bar"
                    class="kit-search-bar" />
            </nb-layout-header>
            <nb-layout-column>
                @if (device !== 'phone') {
                <nb-card>
                    <nb-card-body>
                        <!-- A tag of its own, so opening the bar doesn't focus it too. -->
                        <nb-search type="field"
                            tag="kit-field"
                            style="width: 20rem"
                            [attr.data-kit]="kit('search', { type: 'field', device })" />
                    </nb-card-body>
                </nb-card>
                }
            </nb-layout-column>
        </nb-layout>
        }
    `,
    styles: `
        .kit-brand {
            font-weight: 700;
        }

        .kit-search-bar {
            margin-inline-start: auto;
        }
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutComponent, NbLayoutHeaderComponent, NbLayoutColumnComponent, NbCardComponent, NbCardBodyComponent, NbSearchComponent]
})
export class SearchSpecimenComponent {
    readonly kit = kit
    readonly themeLoaded = loadPlaygroundTheme()
    readonly device = inject(ActivatedRoute).snapshot.queryParamMap.get('device') ?? 'laptop'

    constructor() {
        inject(NbThemeService).changeTheme(inject(ActivatedRoute).snapshot.queryParamMap.get('theme') ?? 'default')
        const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
        afterNextRender(() => {
            // Opened as its button opens it, then tagged once it has slid open.
            const open = () => {
                const button = host.querySelector<HTMLButtonElement>('.kit-search-bar .start-search')
                if (!button) {
                    setTimeout(open, 50)
                    return
                }
                button.click()
                setTimeout(() => {
                    // At rest, as a design draws it, not focused as it opens.
                    host.ownerDocument.querySelector<HTMLElement>('.nb-search-bar input')?.blur()
                    host.querySelector('.nb-search-bar')?.setAttribute('data-kit', kit('search', { type: 'bar', device: this.device }))
                }, 400)
            }
            open()
        })
    }
}
