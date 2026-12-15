import { Component, input } from '@angular/core'

import { NbCardComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'
import { NgdMdSection } from '../../../documentation/page-data'
import { NgdFragmentTargetDirective } from '../../../@theme/components/fragment-target/fragment-target.directive'
import { NgdMarkdownComponent } from '../../../@theme/components/markdown/markdown.component'

/** An article, a card for each of its sections. */
@Component({
    selector: 'ngd-md-block',
    templateUrl: './md-block.component.html',
    imports: [NgdMarkdownComponent, NbCardComponent, NgdFragmentTargetDirective, NbCardBodyComponent]
})
export class NgdMdBLockComponent {
    readonly sections = input.required<NgdMdSection[]>()
}
