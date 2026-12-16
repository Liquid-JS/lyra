import { Component } from '@angular/core'
import { NbTocComponent } from '@liquid-js/lyr-core'

import { kit } from './specimen'

/**
 * A table of contents of an article's headings, nested, beside the article. The article scrolls in its own box, at its
 * top, so its first section is current whatever the page's size.
 */
@Component({
    template: `
        <div class="specimens">
            <div style="width: 20rem; height: 12rem; overflow: auto">
                <article #article>
                    <h2>Getting started</h2>
                    <h3>Install</h3>
                    <h3>Set up a theme</h3>
                    <h2>Components</h2>
                    <h3>Buttons</h3>
                    <h2>Customising</h2>
                    <p style="height: 12rem">Themes, fonts and colours.</p>
                </article>
            </div>
            <nb-toc [attr.data-kit]="kit('toc', {})"
                [container]="article"
                style="width: 14rem" />
        </div>
    `,
    imports: [NbTocComponent]
})
export class TocSpecimenComponent {
    readonly kit = kit
}
