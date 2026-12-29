import { Component, inject } from '@angular/core'
import { NbToastrService, NbIconConfig, NbButtonComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-toastr-icon',
    templateUrl: './toastr-icon.component.html',
    host: { class: 'example-items-rows' },
    imports: [NbButtonComponent]
})
export class ToastrIconComponent {
    private readonly toastrService = inject(NbToastrService)

    private index = 0

    showDefaultIcon() {
        this.toastrService.show('Message', `Toast: ${++this.index}`)
    }

    showWithoutIcon() {
        this.toastrService.show('Message', `Toast: ${++this.index}`, { hasIcon: false })
    }

    showCustomIcon(icon: string) {
        const iconConfig: NbIconConfig = { icon, pack: 'icons' }
        this.toastrService.show('Message', `Toast: ${++this.index}`, { icon: iconConfig })
    }
}
