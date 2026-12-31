import { Component, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'

import { NbUserComponent, provideNbTheme } from '@liquid-js/lyr-core'

const LOOKS = ['default', 'android', 'gnome', 'ios', 'kde', 'macos', 'windows'] as const
const SIZES = ['tiny', 'small', 'medium', 'large', 'giant'] as const

// Each look's avatars with wide initials in every size.
@Component({
    template: `
    @for (look of looks; track look) {
      <div [class]="'nb-theme-' + look" [attr.data-look]="look">
        @for (size of sizes; track size) {
          <nb-user [size]="size" name="Will Wilson" onlyPicture shape="round" [attr.data-size]="size" />
        }
      </div>
    }
  `,
    styleUrl: './user-initials.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbUserComponent]
})
class UserInitialsComponent {
    readonly looks = LOOKS
    readonly sizes = SIZES
}

describe('An avatar\'s initials in each look', () => {
    it('should fit inside the avatar, in its middle, in every size', async () => {
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })
        const fixture = TestBed.createComponent(UserInitialsComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const element = fixture.nativeElement as HTMLElement

        for (const look of LOOKS) {
            for (const size of SIZES) {
                const picture = element.querySelector(`[data-look="${look}"] nb-user[data-size="${size}"] .user-picture`) as HTMLElement
                const range = document.createRange()
                range.selectNodeContents(picture)
                const text = range.getBoundingClientRect()
                const box = picture.getBoundingClientRect()
                expect(text.width, `${look} ${size}`).toBeLessThanOrEqual(box.width)
                expect(Math.abs(text.left + text.width / 2 - box.left - box.width / 2), `${look} ${size}`).toBeLessThanOrEqual(0.5)
                expect(Math.abs(text.top + text.height / 2 - box.top - box.height / 2), `${look} ${size}`).toBeLessThanOrEqual(0.5)
            }
        }
        fixture.destroy()
    })
})
