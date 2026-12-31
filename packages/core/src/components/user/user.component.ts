import { Component, input, computed, linkedSignal } from '@angular/core'

import { injectNbDefaults } from '../component-defaults'
import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { NbComponentSize } from '../component-size'
import { NbComponentShape } from '../component-shape'
import { NbComponentOrCustomStatus } from '../component-status'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbBadgePosition, NbBadgeComponent } from '../badge/badge.component'

/** @internal */
declare const $localize: NbLocalize

/** A word's first character as a reader sees it, e.g. a whole emoji. */
function firstGrapheme(word: string): string {
    if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
        const [first] = new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(word)
        return first?.segment ?? ''
    }
    return Array.from(word)[0] ?? ''
}

/**
 * A user's avatar with their name and title beside it.
 *
 * @stacked-example(Showcase, user/user-showcase.component)
 *
 * ```html
 * <nb-user name="John Doe" title="Engineer"></nb-user>
 * ```
 *
 * ### Installation
 *
 * Import `NbUserComponent` into your standalone component:
 * ```ts
 * @Component({
 *   imports: [NbUserComponent],
 * })
 * export class PageComponent { }
 * ```
 *
 * ### Usage
 *
 * `size` sizes it:
 * @stacked-example(Multiple Sizes, user/user-sizes.component)
 *
 * `showName`, `showTitle` and `onlyPicture` hide the captions:
 * @stacked-example(Hide captions in user component, user/user-hide-captions.component)
 *
 * The avatar is `picture`, a URL or a data URL, or else the name's initials on a `color` or `status` background;
 * `initials` sets them where the name's first letters aren't right, and `showInitials` turns them off:
 * @stacked-example(Avatar image settings, user/user-avatar-settings.component)
 *
 * `shape` sets the avatar's corners:
 * @stacked-example(Shapes, user/user-shape.component)
 *
 * An avatar of a size or shape of its own sets its size's and shape's variables on the user, rather than styling its
 * parts, e.g. a dome, `<nb-user class="dome" shape="rectangle">`:
 *
 * ```css
 * nb-user.dome {
 *   --user-medium-width: 2.75rem;
 *   --user-medium-height: 2.125rem;
 *   --user-rectangle-border-radius: 50% 50% 0 0 / 100% 100% 0 0;
 * }
 * ```
 * @styles
 *
 * user-picture-box-background-color:
 * user-picture-box-border-color:
 * user-picture-box-border-width:
 * user-initials-text-color:
 * user-initials-basic-background-color:
 * user-initials-basic-text-color:
 * user-initials-primary-background-color:
 * user-initials-primary-text-color:
 * user-initials-success-background-color:
 * user-initials-success-text-color:
 * user-initials-info-background-color:
 * user-initials-info-text-color:
 * user-initials-warning-background-color:
 * user-initials-warning-text-color:
 * user-initials-danger-background-color:
 * user-initials-danger-text-color:
 * user-initials-control-background-color:
 * user-initials-control-text-color:
 * user-initials-text-font-family:
 * user-initials-text-font-weight:
 * user-name-text-color:
 * user-name-text-font-family:
 * user-name-text-font-weight:
 * user-title-text-color:
 * user-title-text-font-family:
 * user-title-text-font-weight:
 * user-rectangle-border-radius:
 * user-semi-round-border-radius:
 * user-round-border-radius:
 * user-tiny-height:
 * user-tiny-width:
 * user-tiny-initials-text-font-size:
 * user-tiny-initials-text-line-height:
 * user-tiny-name-text-font-size:
 * user-tiny-name-text-line-height:
 * user-tiny-title-text-font-size:
 * user-tiny-title-text-line-height:
 * user-small-height:
 * user-small-width:
 * user-small-initials-text-font-size:
 * user-small-initials-text-line-height:
 * user-small-name-text-font-size:
 * user-small-name-text-line-height:
 * user-small-title-text-font-size:
 * user-small-title-text-line-height:
 * user-medium-height:
 * user-medium-width:
 * user-medium-initials-text-font-size:
 * user-medium-initials-text-line-height:
 * user-medium-name-text-font-size:
 * user-medium-name-text-line-height:
 * user-medium-title-text-font-size:
 * user-medium-title-text-line-height:
 * user-large-height:
 * user-large-width:
 * user-large-initials-text-font-size:
 * user-large-initials-text-line-height:
 * user-large-name-text-font-size:
 * user-large-name-text-line-height:
 * user-large-title-text-font-size:
 * user-large-title-text-line-height:
 * user-giant-height:
 * user-giant-width:
 * user-giant-initials-text-font-size:
 * user-giant-initials-text-line-height:
 * user-giant-name-text-font-size:
 * user-giant-name-text-line-height:
 * user-giant-title-text-font-size:
 * user-giant-title-text-line-height:
 */
@Component({
    selector: 'nb-user',
    styleUrls: ['./user.component.scss'],
    templateUrl: './user.component.html',
    imports: [NbBadgeComponent],
    host: {
        '[class]': 'hostClasses()'
    }
})
export class NbUserComponent {
    // The app's defaults for this type, which the inputs below start from.
    protected readonly nbDefaults = injectNbDefaults('user')

    protected readonly texts = injectNbTexts('user', () => ({
        anonymous: $localize`:@@nb.user.anonymous:Anonymous`
    }))

    /** The name shown, "Anonymous" without one. */
    protected readonly displayName = computed(() => this.name() ?? this.texts().anonymous)

    /**
     * The name, shown beside the avatar; "Anonymous" without one, which the initials follow too.
     *
     * @sample Alex Smith
     */
    readonly name = input<string>()

    /**
     * A title under the name, e.g. a role.
     *
     * @sample Product designer
     */
    readonly title = input<string>()

    /**
     * The picture's URL, or a data URL. Without one, or when it fails to load, the initials show (JD for John Doe).
     * The picture names the user for assistive technologies only when the name isn't shown.
     */
    readonly picture = input<string>()

    /** Whether the picture failed to load, so the initials show; a new picture tries again. */
    protected readonly pictureFailed = linkedSignal({ source: this.picture, computation: () => false })

    /** Whether the picture shows, rather than the initials. */
    protected readonly pictureShown = computed(() => !!this.picture() && !this.pictureFailed())

    /** A CSS colour for the initials' background; takes precedence over `status`. */
    readonly color = input<string>()

    /**
     * Colours the initials' area with a status: `basic`, `primary`, `success`, `info`, `warning`, `danger` or
     * `control`, by its `user-initials-<status>-*` variables. Unset by default: the initials then sit on
     * `user-picture-box-background-color` inside the area's `user-picture-box-border-*`, in `user-initials-text-color`.
     * `color` takes precedence.
     */
    readonly status = input<NbComponentOrCustomStatus>()

    /** `tiny`, `small`, `medium` (default), `large` or `giant`. */
    readonly sizeInput = input<NbComponentSize | undefined>(undefined, { alias: 'size' })
    /** The size in use: the input's, the app's default, or 'medium'. */
    readonly size = linkedSignal<NbComponentSize>(() => this.sizeInput() ?? this.nbDefaults().size ?? 'medium')

    /** The avatar's shape: `rectangle`, `semi-round` or `round` (default). */
    readonly shapeInput = input<NbComponentShape | undefined>(undefined, { alias: 'shape' })
    /** The shape in use: the input's, the app's default, or 'round'. */
    readonly shape = linkedSignal<NbComponentShape>(() => this.shapeInput() ?? this.nbDefaults().shape ?? 'round')

    /** Shows the name. */
    readonly showName = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /** Shows the title. */
    readonly showTitle = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /**
     * The initials to show, in place of the ones from the name, e.g. for a name whose initials aren't its first two
     * words' first letters.
     */
    readonly initials = input<string>()

    /** Shows the initials when there's no picture; without them, the background shows on its own. */
    readonly showInitials = input<boolean, NbBooleanInput>(true, { transform: convertToBoolProperty })

    /** Shows the avatar alone, without the name and the title. */
    readonly onlyPicture = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /** Text of a badge on the avatar; no badge without it. */
    readonly badgeText = input<string>()

    /** The badge's status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`. */
    readonly badgeStatus = input<NbComponentOrCustomStatus>('basic')

    /**
     * Where the badge sits on the avatar: `top left`, `top right` (default), `bottom left`, `bottom right`,
     * `top start`, `top end`, `bottom start` or `bottom end`.
     */
    readonly badgePosition = input<NbBadgePosition>()

    protected readonly nameVisible = computed(() => this.showName() && !this.onlyPicture())

    protected readonly titleVisible = computed(() => this.showTitle() && !this.onlyPicture())

    /**
     * The initials shown: `initials`, or the first letters of the first two words of the name: whole characters, so an
     * emoji or a letter with a combining mark stays whole. A name that's initials already, two or three capitals such
     * as `PS`, is shown as it is.
     */
    getInitials(): string {
        const initials = this.initials()
        if (initials) {
            return initials
        }
        const words = this.displayName().split(/\s+/).filter(Boolean)
        if (words.length === 1 && /^\p{Lu}{2,3}$/u.test(words[0] ?? '')) {
            return words[0] ?? ''
        }
        return words
            .slice(0, 2)
            .map((word) => firstGrapheme(word))
            .join('')
            .toLocaleUpperCase()
    }

    protected readonly hostClasses = computed(() =>
        [
            this.size() && `size-${this.size()}`,
            this.shape() && `shape-${this.shape()}`,
            this.status() && `status-${this.status()}`
        ].filter(Boolean)
    )
}
