import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbActionComponent, NbActionsComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's actions in every size, with and without a badge.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          <nb-actions [size]="size" [attr.data-size]="size">
            <nb-action [icon]="{ icon: 'search-outline', pack: 'essentials' }" />
            <nb-action [icon]="{ icon: 'email-outline', pack: 'essentials' }" badgeText="3" badgeStatus="danger" />
          </nb-actions>
        }
      </div>
    }
  `,
    styleUrl: './action-icons.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbActionsComponent, NbActionComponent]
})
class ActionIconsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('An action\'s icon in each look', () => {
    it('should sit in the middle of the action\'s height, with a badge or without, in every size', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(ActionIconsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const look of LOOKS) {
            for (const size of SIZES) {
                for (const action of element.querySelectorAll(`[data-look="${look}"] nb-actions[data-size="${size}"] nb-action`)) {
                    const box = action.getBoundingClientRect()
                    const icon = (action.querySelector('nb-icon') as Element).getBoundingClientRect()
                    const link = (action.querySelector('a') as Element).getBoundingClientRect()
                    expect(icon.top + icon.height / 2, `${look} ${size}`).toBeCloseTo(box.top + box.height / 2, 0)
                    // The link that holds it is no taller than the action.
                    expect(link.height, `${look} ${size}`).toBeLessThanOrEqual(box.height)
                }
            }
        }
        fixture.destroy()
    })
})
