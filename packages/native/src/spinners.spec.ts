import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbSpinnerComponent,
    NbSpinnerDirective,
    NbThemeService,
    provideNbTheme
} from '@liquid-js/lyr-core'
import { nbAndroidLook } from '@liquid-js/lyr-native/android'
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome'
import { nbIosLook } from '@liquid-js/lyr-native/ios'
import { nbKdeLook } from '@liquid-js/lyr-native/kde'
import { provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'
import { nbMacosLook } from '@liquid-js/lyr-native/macos'
import { nbWindowsLook } from '@liquid-js/lyr-native/windows'

// Each look's size for controls that set none.
const LOOKS = { macos: 'tiny', windows: 'small', gnome: 'small', kde: 'small', ios: 'medium', android: 'medium' } as const

// Spinners that set no size, as an app built on a look places them: on a button, over a card and on their own.
@Component({
    template: `
    <div [class]="'nb-theme-' + look">
      <button nbButton id="button" [nbSpinner]="true">Save</button>
      <button nbButton id="large" size="large" [nbSpinner]="true">Save</button>
      <nb-card id="card" [nbSpinner]="true"><nb-card-body>Orders</nb-card-body></nb-card>
      <div id="alone" style="position: relative; height: 4rem"><nb-spinner /></div>
    </div>
  `,
    styleUrl: './spinners.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbButtonComponent, NbCardComponent, NbCardBodyComponent, NbSpinnerComponent, NbSpinnerDirective]
})
class SpinnersComponent {
    look = 'default'
}

describe('Spinners in each look', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(),
                provideNbPlatformLooks(nbMacosLook, nbWindowsLook, nbGnomeLook, nbKdeLook, nbIosLook, nbAndroidLook)
            ]
        })
    })

    for (const [look, size] of Object.entries(LOOKS)) {
        it(`should fit a button in ${look}, and take the look's size, ${size}, elsewhere`, async () => {
            TestBed.inject(NbThemeService).changeTheme(look)
            const fixture = TestBed.createComponent(SpinnersComponent)
            fixture.componentInstance.look = look
            document.body.appendChild(fixture.nativeElement)
            fixture.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            const element = fixture.nativeElement as HTMLElement
            const spinner = (id: string) => element.querySelector(`#${id} nb-spinner`) as HTMLElement
            for (const id of ['button', 'card', 'alone']) {
                expect(spinner(id).classList, `${look} ${id}`).toContain(`size-${size}`)
            }
            expect(spinner('large').classList).toContain('size-large')
            // Inside the button, with room around it.
            for (const id of ['button', 'large']) {
                const circle = (spinner(id).querySelector('.spin-circle') as HTMLElement).offsetHeight
                expect(circle, `${look} ${id}`).toBeLessThan((element.querySelector(`#${id}`) as HTMLElement).offsetHeight - 4)
            }
            fixture.destroy()
            element.remove()
        })
    }
})
