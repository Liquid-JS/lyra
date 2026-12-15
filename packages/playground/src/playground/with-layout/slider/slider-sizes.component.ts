import { Component } from '@angular/core'
import { NbComponentSize, NbCardComponent, NbCardBodyComponent, NbSliderComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-slider-sizes',
    templateUrl: './slider-sizes.component.html',
    styleUrls: ['./slider-example.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbSliderComponent]
})
export class SliderSizesComponent {
    volume: number | null = 60
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
}
