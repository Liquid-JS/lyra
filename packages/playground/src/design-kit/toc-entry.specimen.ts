import { afterNextRender, Component, ElementRef, inject, viewChild } from '@angular/core'
import { NbTocComponent } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/**
 * A table of contents' entry, a section's heading or one under it, selected or not: a list whose article is at its
 * top, whose first entry is selected, and one whose article is scrolled to its end, whose last, nested entry is. Each
 * article scrolls in its own box, so the page's size doesn't change which is selected. Each kind of entry is tagged
 * once, after the lists mark their selected entries.
 */
@Component({
    template: `
        <div class="specimens">
            <div style="width: 20rem; height: 6rem; overflow: auto">
                <article #first>
                    <h2>Getting started</h2>
                    <h3>Install</h3>
                    <h2>Components</h2>
                    <p style="height: 8rem">Buttons, fields and lists.</p>
                </article>
            </div>
            <nb-toc [container]="first"
                style="width: 14rem" />
            <div #scroller
                style="width: 20rem; height: 6rem; overflow: auto">
                <article #second>
                    <h2>Customising</h2>
                    <p style="height: 8rem">Themes, fonts and colours.</p>
                    <h3>Set up a theme</h3>
                    <p style="height: 8rem">The theme's variables.</p>
                </article>
            </div>
            <nb-toc [container]="second"
                style="width: 14rem" />
        </div>
    `,
    imports: [NbTocComponent]
})
export class TocEntrySpecimenComponent {
    protected readonly scroller = viewChild.required<ElementRef<HTMLElement>>('scroller')

    constructor() {
        const host: HTMLElement = inject(ElementRef).nativeElement
        afterNextRender(() => {
            const scroller = this.scroller().nativeElement
            scroller.scrollTo({ top: scroller.scrollHeight })
            // The lists mark their selected entries a frame or so after they scroll.
            const tag = (tries: number) => {
                const marked = host.querySelectorAll('nb-toc a.selected').length === 2 && host.querySelector('li li > a.selected')
                if (!marked && tries > 0) {
                    setTimeout(() => tag(tries - 1), 50)
                    return
                }
                const tagged = new Set<string>()
                for (const entry of Array.from(host.querySelectorAll<HTMLElement>('nb-toc a'))) {
                    const inputs = {
                        level: entry.matches('li li > a') ? 'nested' : 'top',
                        selected: entry.classList.contains('selected') ? 'true' : 'false'
                    }
                    const key = JSON.stringify(inputs)
                    if (!tagged.has(key)) {
                        tagged.add(key)
                        entry.setAttribute('data-kit', kit('toc-entry', inputs))
                    }
                }
            }
            tag(60)
        })
    }
}
