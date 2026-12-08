import { Component } from '@angular/core'
import { NbButtonComponent, NbPopoverDirective } from '@liquid-js/lyr-core'
import { DynamicToAddComponent } from './components/dynamic.components'

@Component({
    selector: 'nb-popover-custom-component',
    templateUrl: './popover-custom-component.component.html',
    styles: [
        `
      :host {
        display: block;
        padding-bottom: 3rem;
      }

      ::ng-deep .padded-popover nb-popover {
        padding: 1rem;
      }
    `
    ],
    imports: [NbButtonComponent, NbPopoverDirective]
})
export class PopoverCustomComponentComponent {
    customComponent = DynamicToAddComponent
}
