import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'
import { NbAudioComponent } from '@liquid-js/lyr-extras/media'

@Component({
    selector: 'nb-audio-showcase',
    templateUrl: './audio-showcase.component.html',
    styleUrls: ['./audio-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAudioComponent]
})
export class AudioShowcaseComponent {}
