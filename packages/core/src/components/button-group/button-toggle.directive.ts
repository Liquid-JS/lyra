import { DestroyRef, Directive, inject, input, linkedSignal, output, Renderer2 } from '@angular/core'

import { convertToBoolProperty, NbBooleanInput } from '../helpers'
import { type NbButtonAppearance, type NbButtonToggleAppearance } from '../component-appearance'
import { NB_BUTTON_GROUP } from '../button/button-group-injection-tokens'
import { NbButton } from '../button/base-button'
import { NB_SPINNER_CONTAINER } from '../spinner/spinner-container'

const toggleStatuses = ['primary', 'success', 'info', 'warning', 'danger', 'control']

/**
 * A button with a pressed state, `aria-pressed` for assistive technologies. It's `basic` until pressed, then in its
 * status, or `primary` for a `basic` one. In an `nb-button-group` without `multiple` a click doesn't unpress it, as
 * with radio buttons.
 *
 * On a link, `a[nbButtonToggle]`, it's one of a set of pages, such as a segmented control of routes: a click follows
 * the link and leaves the pressed state to `pressed`, which shows as `aria-current="page"`. Bind it to the link's
 * `routerLinkActive`, and give that `ariaCurrentWhenActive="page"` too, as it clears `aria-current` otherwise:
 * ```html
 * <a nbButtonToggle routerLink="/generator/wifi" routerLinkActive #wifi="routerLinkActive"
 *    ariaCurrentWhenActive="page" [pressed]="wifi.isActive">WiFi</a>
 * ```
 */
@Directive({
    selector: 'button[nbButtonToggle],a[nbButtonToggle]',
    providers: [
        { provide: NbButton, useExisting: NbButtonToggleDirective },
        // A spinner on the toggle fits it.
        { provide: NB_SPINNER_CONTAINER, useExisting: NbButtonToggleDirective }
    ],
    exportAs: 'nbButtonToggle',
    host: {
        '[attr.aria-pressed]': 'isLink ? null : isPressed()',
        '[attr.aria-current]': 'isLink && isPressed() ? "page" : null',
        '(click)': 'onClick()'
    }
})
export class NbButtonToggleDirective<T = unknown> extends NbButton<NbButtonToggleAppearance> {
    protected readonly buttonGroup = inject(NB_BUTTON_GROUP, { optional: true })

    // A link's pressed state is the page it's on, which `pressed` gives.
    protected readonly isLink = this.hostElement.nativeElement.tagName === 'A'

    /** The buttons' default appearance, but `filled` for `hero`, which toggles don't have. */
    protected override defaultAppearance(appearance?: NbButtonAppearance): NbButtonToggleAppearance {
        return appearance && appearance !== 'hero' ? appearance : 'filled'
    }

    /**
     * Value the button group emits in `valueChange` while the toggle is pressed.
     */
    readonly value = input<T>()

    /**
     * Whether the button is pressed; on a link, whether it's the current page. Supports two-way binding with
     * `[(pressed)]`.
     */
    readonly pressed = input<boolean, NbBooleanInput>(false, { transform: convertToBoolProperty })

    /**
     * Emits when a click or the button group changes the pressed state.
     */
    readonly pressedChange = output<boolean>()

    /**
     * The current pressed state: the `pressed` input, until a click or the button group changes it.
     */
    readonly isPressed = linkedSignal(() => this.pressed())

    protected override statusClasses() {
        const status = this.properties().status
        // A toggle is `basic` until pressed, and a `basic` one is `primary` when pressed.
        const pressedStatus = status === 'basic' ? 'primary' : status
        return [
            !this.isPressed() ? 'status-basic' : toggleStatuses.includes(pressedStatus) ? `status-${pressedStatus}` : undefined,
            // `success` isn't one of the status service's core statuses, so check the toggle's own list first.
            !toggleStatuses.includes(status) && this.statusService.isCustomStatus(status)
                ? this.statusService.getStatusClass(status)
                : undefined
        ]
    }

    constructor() {
        super()
        if (this.isLink) {
            // A disabled link isn't followed: a capture listener runs before the link's own, e.g. routerLink's.
            const listen = (event: Event) => {
                if (this.properties().disabled) {
                    event.preventDefault()
                    event.stopImmediatePropagation()
                }
            }
            const unlisten = inject(Renderer2).listen(this.hostElement.nativeElement, 'click', listen, { capture: true })
            inject(DestroyRef).onDestroy(unlisten)
        }
    }

    onClick() {
        // A link's pressed state follows the page it's on.
        if (this.isLink) {
            return
        }
        // In a group without `multiple` a click doesn't unpress the toggle, as with radio buttons.
        if (this.buttonGroup?.multiple() || !this.isPressed()) {
            this.setPressed(!this.isPressed())
        }
    }

    /**
     * Sets the pressed state and emits `pressedChange` when it changes.
     */
    setPressed(pressed: boolean) {
        if (this.isPressed() !== pressed) {
            this.isPressed.set(pressed)
            this.pressedChange.emit(pressed)
        }
    }
}
