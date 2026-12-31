import { NgTemplateOutlet } from '@angular/common'
import {
    afterRenderEffect,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    ErrorHandler,
    inject,
    InjectionToken,
    Injector,
    input,
    Provider,
    Signal,
    signal,
    TemplateRef,
    viewChild
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { isObservable, lastValueFrom, Observable } from 'rxjs'

import { NbButtonComponent } from '../button/button.component'
import { NbCardBodyComponent, NbCardComponent, NbCardFooterComponent, NbCardHeaderComponent } from '../card/card.component'
import { NbButtonAppearance } from '../component-appearance'
import { NbComponentOrCustomStatus } from '../component-status'
import { NbIconComponent, NbIconConfig } from '../icon/icon.component'
import { NbEscapeStack } from '../escape-stack'
import { NbDialogRef } from './dialog-ref'

/** What `NbDialogService.confirm` asks, and its buttons. */
export interface NbConfirmDialogOptions {
    /**
     * The question, e.g. "Delete the invoice?".
     */
    title: string
    /**
     * More about what confirming does: text, or a template for richer content.
     */
    message?: string | TemplateRef<void>
    /**
     * The confirm button's text, e.g. "Delete". Defaults to the `provideNbConfirmDialog` option, "Confirm" unless set.
     */
    confirmText?: string
    /**
     * The cancel button's text. Defaults to the `provideNbConfirmDialog` option, "Cancel" unless set.
     */
    cancelText?: string
    /**
     * Whether confirming destroys something, e.g. deletes it: the confirm button takes the `destructive` role, so its
     * status is the `provideNbConfirmDialog` option `destructiveStatus` (`danger` unless set) and `focusedButton: 'auto'`
     * focuses Cancel.
     */
    destructive?: boolean
    /**
     * The confirm button's status, e.g. `danger` for a destructive action. Defaults to the `provideNbConfirmDialog`
     * option, `primary` unless set; with `destructive`, its `destructiveStatus`.
     */
    status?: NbComponentOrCustomStatus
    /**
     * The confirm button's appearance, e.g. `ghost` for a text button. Defaults to the `provideNbConfirmDialog` option,
     * or else the app's default for buttons.
     */
    confirmAppearance?: NbButtonAppearance
    /**
     * An icon before the confirm button's text, by name or config, e.g. `trash-2-outline` for "Delete"; without a
     * `status`, it's in the button's text colour. Defaults to the `provideNbConfirmDialog` option `responseIcons` for its
     * role, `confirm` or `destructive`; `''` for none.
     */
    confirmIcon?: string | NbIconConfig
    /**
     * An icon before the cancel button's text. Defaults to the `provideNbConfirmDialog` option `responseIcons.cancel`;
     * `''` for none.
     */
    cancelIcon?: string | NbIconConfig
    /**
     * The cancel button's status. Defaults to the `provideNbConfirmDialog` option, `basic` unless set.
     */
    cancelStatus?: NbComponentOrCustomStatus
    /**
     * The cancel button's appearance. Defaults to the `provideNbConfirmDialog` option, `outline` unless set.
     */
    cancelAppearance?: NbButtonAppearance
    /**
     * An icon before the title, by name or config, e.g. `{ icon: 'alert-triangle-outline', status: 'warning' }`.
     * Defaults to the `provideNbConfirmDialog` option, none unless set.
     */
    icon?: string | NbIconConfig
    /**
     * Which button comes first: on the start side, or on top when `buttonLayout` stacks them; `cancel-first` (default)
     * or `confirm-first`. Defaults to the `provideNbConfirmDialog` option.
     */
    buttonOrder?: NbConfirmDialogButtonOrder
    /**
     * How the buttons are laid out: `end`, side by side at the end (default); `fill`, sharing the width, all as wide,
     * each on a row of its own when they don't fit so, the confirming one on top, as stacked; or `stack`, one above the
     * other at full width. Defaults to the `provideNbConfirmDialog` option.
     */
    buttonLayout?: NbConfirmDialogButtonLayout
    /**
     * The number of buttons from which they stack whatever `buttonLayout` says, e.g. `3`, as an iOS alert stacks three
     * or more: the one that confirms on top, then the others, Cancel at the bottom, whatever `buttonOrder` says. With
     * fewer, `buttonLayout` and `buttonOrder` apply; unset, the number never stacks them. Defaults to the
     * `provideNbConfirmDialog` option.
     */
    stackFrom?: number
    /**
     * The button that has the focus as the dialog opens, so Enter presses it: `cancel` (default), `confirm`, `auto`
     * (Cancel when confirming is `destructive`, else the confirm button), or `none`, the dialog itself, so Enter presses
     * neither, as the dialog's `autoFocus: false` does. Its button gets the `response-default` class, which a theme may
     * tint as its platform's default button. Defaults to the `provideNbConfirmDialog` option.
     */
    focusedButton?: NbConfirmDialogFocus
    /**
     * Runs when the user confirms. The dialog stays open until it completes, with the confirm button loading and the
     * dialog not dismissable; if it fails, the dialog stays open so the user can retry or cancel, and the error goes to
     * Angular's `ErrorHandler`.
     */
    action?: () => Promise<unknown> | Observable<unknown>
}

/** A button of the confirm dialog. */
export type NbConfirmDialogButton = 'cancel' | 'confirm'

/**
 * What has the focus as a confirm dialog or a question opens: the `cancel` or the `confirm` button, `auto` (Cancel when
 * confirming is destructive, else the confirm button), or `none`, the dialog itself.
 */
export type NbConfirmDialogFocus = NbConfirmDialogButton | 'auto' | 'none'

/**
 * What a response does, which places its button and styles it: `confirm` carries out what the dialog asks, e.g.
 * "Save"; `destructive` does so by destroying something, e.g. "Delete" or "Don't save"; `cancel` leaves things as
 * they were; `other` is another choice, e.g. "Save as…".
 */
export type NbDialogResponseRole = 'confirm' | 'destructive' | 'cancel' | 'other'

/** A response to `NbDialogService.ask`: a button, and the value the question resolves to when it's pressed. */
export interface NbDialogResponse<T> {
    /** What `ask` resolves to when this response is chosen. */
    value: T
    /** The button's text. */
    text: string
    /** What the response does, which places its button and styles it. */
    role: NbDialogResponseRole
    /**
     * The button's status. Defaults by role to the `provideNbConfirmDialog` options: `status` for `confirm`,
     * `destructiveStatus` for `destructive`, `cancelStatus` for the others.
     */
    status?: NbComponentOrCustomStatus
    /**
     * The button's appearance. Defaults to the `provideNbConfirmDialog` option `confirmAppearance` for the response
     * that confirms (the first `confirm`, or else the first `destructive` one), `cancelAppearance` for the others.
     */
    appearance?: NbButtonAppearance
    /**
     * An icon before the button's text, by name or config, e.g. `trash-2-outline` for "Delete"; without a `status`, it's
     * in the button's text colour. Defaults to the `provideNbConfirmDialog` option `responseIcons` for its role; `''` for
     * none.
     */
    icon?: string | NbIconConfig
    /**
     * Runs when the response is chosen, as `confirm`'s `action` does: the dialog stays open until it completes, with
     * the button loading and the dialog not dismissable; if it fails, the dialog stays open and the error goes to
     * Angular's `ErrorHandler`.
     */
    action?: () => Promise<unknown> | Observable<unknown>
}

/** What `NbDialogService.ask` asks, and its responses. */
export interface NbAskDialogOptions<T> {
    /** The question, e.g. "Save the changes to the report?". */
    title: string
    /** More about the question: text, or a template for richer content. */
    message?: string | TemplateRef<void>
    /** An icon before the title, by name or config. Defaults to the `provideNbConfirmDialog` option. */
    icon?: string | NbIconConfig
    /** The responses, each a button. Their order here is the order of the ones between the confirming one and Cancel. */
    responses: ReadonlyArray<NbDialogResponse<T>>
    /**
     * Which comes first: with `confirm-first`, the response that confirms, then the others as given, then Cancel;
     * `cancel-first` (default) is the reverse. Defaults to the `provideNbConfirmDialog` option.
     */
    buttonOrder?: NbConfirmDialogButtonOrder
    /** How the buttons are laid out, as for `confirm`. Defaults to the `provideNbConfirmDialog` option. */
    buttonLayout?: NbConfirmDialogButtonLayout
    /**
     * The number of responses from which their buttons stack, as for `confirm`: the confirming one on top, Cancel at
     * the bottom. Defaults to the `provideNbConfirmDialog` option.
     */
    stackFrom?: number
    /**
     * What has the focus as the dialog opens, as for `confirm`: `confirm` is the response that confirms, `cancel` the
     * first `cancel` one. Defaults to the `provideNbConfirmDialog` option.
     */
    focusedButton?: NbConfirmDialogFocus
}

/** Which of the confirm dialog's buttons comes first. */
export type NbConfirmDialogButtonOrder = 'cancel-first' | 'confirm-first'

/** How the confirm dialog's buttons are laid out. */
export type NbConfirmDialogButtonLayout = 'end' | 'fill' | 'stack'

/** The defaults `provideNbConfirmDialog` sets, for `confirm` and `ask`. */
export interface NbConfirmDialogDefaults
    extends Omit<NbConfirmDialogOptions, 'title' | 'message' | 'action' | 'destructive' | 'confirmIcon' | 'cancelIcon'> {
    /**
     * An icon for each role's buttons, where a response sets none, e.g. KDE's standard buttons' icons: a check for
     * `confirm`, a bin for `destructive`, a cross for `cancel`; a role left out, or set to `''`, has none. None unless
     * set.
     */
    responseIcons?: Partial<Record<NbDialogResponseRole, string | NbIconConfig>>
    /**
     * The status of a `destructive` response's button, e.g. a `destructive` confirm button; `danger` unless set.
     */
    destructiveStatus?: NbComponentOrCustomStatus
    /**
     * Whether the dialog shows as a sheet, over the dialogs' own `sheet` default, e.g. `false` where dialogs are sheets
     * on a phone but a confirmation stays a dialog, as Material's is. A `sheet` in the config passed to `confirm` or `ask`
     * wins over it.
     */
    sheet?: boolean
}

export const NB_CONFIRM_DIALOG_DEFAULTS = new InjectionToken<NbConfirmDialogDefaults>('Lyra Confirm Dialog Defaults', {
    providedIn: 'root',
    factory: () => ({})
})

/**
 * Confirm dialog defaults under the app's own `provideNbConfirmDialog` ones, e.g. a platform look's from
 * `@liquid-js/lyr-native`, read as each confirm dialog opens: the app's defaults, then the dialog's own options, win
 * over them.
 */
export const NB_BASE_CONFIRM_DIALOG_DEFAULTS = new InjectionToken<Signal<NbConfirmDialogDefaults>>('Lyra Base Confirm Dialog Defaults')

/**
 * Sets the defaults of `NbDialogService.confirm`'s options other than its title, message and action, e.g. a platform's
 * button order, and the status of destructive responses; the texts are the `confirmDialog` texts of `NbTextsService`
 * otherwise. `NbDialogService.ask` takes them too.
 */
export function provideNbConfirmDialog(defaults: NbConfirmDialogDefaults): Provider {
    return {
        provide: NB_CONFIRM_DIALOG_DEFAULTS,
        useValue: defaults
    }
}

let lastConfirmDialogId = 0

/**
 * The confirm dialog defaults in effect where `injector` is: the app's `provideNbConfirmDialog` ones over the base
 * ones, e.g. a platform look's.
 *
 * @internal
 */
export function nbConfirmDialogDefaults(injector: Injector): NbConfirmDialogDefaults {
    return { ...injector.get(NB_BASE_CONFIRM_DIALOG_DEFAULTS, null)?.(), ...injector.get(NB_CONFIRM_DIALOG_DEFAULTS) }
}

/**
 * The dialog `NbDialogService.confirm` and `NbDialogService.ask` open. Each response's button has the
 * `response-<role>` class, e.g. `response-destructive`, and the one with the focus as it opens `response-default`,
 * so a theme can draw them as its platform does.
 */
@Component({
    selector: 'nb-confirm-dialog',
    template: `
    <nb-card appearance="floating">
      <nb-card-header [id]="titleId">
        @if (icon(); as icon) {
          <nb-icon [config]="icon" />
        }
        <span dir="auto">{{ options().title }}</span>
      </nb-card-header>
      @if (options().message; as message) {
        <nb-card-body [id]="messageId">
          @if (isTemplate(message)) {
            <ng-container *ngTemplateOutlet="message" />
          } @else {
            <span dir="auto">{{ message }}</span>
          }
        </nb-card-body>
      }
      <nb-card-footer #actions class="actions" [class]="'layout-' + layout()" [class.cancel-first]="buttonOrder() === 'cancel-first'">
        @for (response of buttons(); track response) {
          <button
            nbButton
            type="button"
            [class]="'response-' + response.role"
            [class.response-default]="response === focused()"
            [appearance]="appearance(response)"
            [status]="status(response)"
            [loading]="busyResponse() === response"
            [disabled]="busy() && busyResponse() !== response"
            [attr.cdkFocusInitial]="response === focused() ? '' : null"
            (click)="respond(response)">
            @if (responseIcon(response); as icon) {
              <nb-icon [config]="icon" />
            }
            {{ response.text }}
          </button>
        }
      </nb-card-footer>
    </nb-card>
  `,
    styles: `
    /* In a layer of its own, so an app's max-width on nb-confirm-dialog is the one that counts. */
    @layer nb-confirm-dialog {
      :host {
        display: block;
        max-width: 32rem;
      }
    }

    nb-card {
      margin: 0;
    }

    nb-card-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    nb-icon {
      flex: none;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 0.5rem;
    }

    /*
     * All as wide, sharing the row, where it holds them at the widest one's width, --nb-fill-button-width, which the
     * component measures, as --nb-fill-width for them all; otherwise each on a row of its own. Each at least as wide
     * as the widest, so a dialog that's as wide as its content makes room for them side by side.
     */
    .layout-fill > [nbButton] {
      flex: 1 1 calc((var(--nb-fill-width, 0px) - 100%) * 999);
      min-width: var(--nb-fill-button-width, max-content);
    }

    /* Each at its own width, to measure the widest. */
    .layout-fill.measuring > [nbButton] {
      flex: none;
      width: max-content;
      min-width: 0;
    }

    /* Wrapped, the confirming one on top, as alerts stack their buttons: Cancel leads a row, and goes to the bottom. */
    .layout-fill.cancel-first {
      flex-wrap: wrap-reverse;
    }

    .layout-stack {
      flex-direction: column;
      align-items: stretch;
    }
  `,
    imports: [
        NgTemplateOutlet,
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbCardFooterComponent,
        NbButtonComponent,
        NbIconComponent
    ]
})
export class NbConfirmDialogComponent {
    protected readonly dialogRef = inject<NbDialogRef<NbConfirmDialogComponent, NbDialogResponse<unknown>>>(NbDialogRef)
    protected readonly appDefaults = inject(NB_CONFIRM_DIALOG_DEFAULTS)
    protected readonly baseDefaults = inject(NB_BASE_CONFIRM_DIALOG_DEFAULTS, { optional: true })
    // The app's defaults over the base ones, e.g. a platform look's.
    protected readonly defaults = computed<NbConfirmDialogDefaults>(() => ({ ...this.baseDefaults?.(), ...this.appDefaults }))
    protected readonly errorHandler = inject(ErrorHandler)
    protected readonly actions = viewChild.required('actions', { read: ElementRef<HTMLElement> })

    constructor() {
        // `fill` needs the width its buttons take side by side at the widest one's width, which changes with their
        // labels and fonts, not with the dialog's width.
        afterRenderEffect((onCleanup) => {
            const actions = this.actions().nativeElement
            if (this.layout() !== 'fill' || !this.buttons().length) {
                return
            }
            this.measureFill(actions)
            let current = true
            void actions.ownerDocument.fonts.ready.then(() => current && this.measureFill(actions))
            onCleanup(() => (current = false))
        })

        // Escape dismisses it, unless an action is running; it's for this dialog only, not one it was opened from.
        const escape = inject(NbEscapeStack).add(() => this.dismiss())
        inject(DestroyRef).onDestroy(() => escape.remove())
        // As does a click beside it, where it closes on one, e.g. an anchored dialog.
        this.dialogRef.onBackdropClick.pipe(takeUntilDestroyed()).subscribe(() => {
            if (this.dismissOnBackdropClick) {
                this.dismiss()
            }
        })
    }

    static nextIds() {
        const id = lastConfirmDialogId++
        return { titleId: `nb-confirm-dialog-title-${id}`, messageId: `nb-confirm-dialog-message-${id}` }
    }

    /**
     * What it asks, and its responses.
     *
     * @docs-private
     */
    readonly options = input.required<NbAskDialogOptions<unknown>>()

    titleId = ''
    messageId = ''
    /** Whether a click on the backdrop dismisses it. */
    dismissOnBackdropClick = false

    /** The response whose action is running. */
    protected readonly busyResponse = signal<NbDialogResponse<unknown> | undefined>(undefined)

    /**
     * Whether a response's action is running.
     */
    readonly busy = computed(() => !!this.busyResponse())

    protected readonly icon = computed(() => this.options().icon ?? this.defaults().icon)
    protected readonly buttonOrder = computed(() => this.options().buttonOrder ?? this.defaults().buttonOrder ?? 'cancel-first')
    protected readonly buttonLayout = computed(() => this.options().buttonLayout ?? this.defaults().buttonLayout ?? 'end')
    protected readonly focusedButton = computed(() => this.options().focusedButton ?? this.defaults().focusedButton ?? 'cancel')
    /** Whether there are enough responses that `stackFrom` stacks them. */
    protected readonly stackedByCount = computed(() => {
        const stackFrom = this.options().stackFrom ?? this.defaults().stackFrom
        return stackFrom !== undefined && this.options().responses.length >= stackFrom
    })
    protected readonly layout = computed(() => (this.stackedByCount() ? 'stack' : this.buttonLayout()))

    /** The response that confirms: the first `confirm` one, or else the first `destructive` one. */
    protected readonly confirming = computed(() => {
        const { responses } = this.options()
        return responses.find(({ role }) => role === 'confirm') ?? responses.find(({ role }) => role === 'destructive')
    })
    protected readonly cancelling = computed(() => this.options().responses.find(({ role }) => role === 'cancel'))

    /**
     * The responses in their buttons' order: the confirming one, the others as given, then Cancel, or the reverse;
     * stacked by `stackFrom`, always the former, the confirming one on top, as alerts stack their buttons.
     */
    protected readonly buttons = computed(() => {
        const confirming = this.confirming()
        const responses = this.options().responses
        const ordered = [
            ...(confirming ? [confirming] : []),
            ...responses.filter((response) => response !== confirming && response.role !== 'cancel'),
            ...responses.filter(({ role }) => role === 'cancel')
        ]
        return this.stackedByCount() || this.buttonOrder() === 'confirm-first' ? ordered : ordered.reverse()
    })

    /** The response whose button has the focus as the dialog opens. */
    protected readonly focused = computed(() => {
        const confirming = this.confirming()
        switch (this.focusedButton()) {
            case 'none':
                return undefined
            case 'confirm':
                return confirming
            case 'cancel':
                return this.cancelling()
            case 'auto':
                return confirming?.role === 'destructive' || !confirming ? this.cancelling() : confirming
        }
    })

    protected status(response: NbDialogResponse<unknown>): NbComponentOrCustomStatus {
        const defaults = this.defaults()
        switch (response.role) {
            case 'confirm':
                return response.status ?? defaults.status ?? 'primary'
            case 'destructive':
                return response.status ?? defaults.destructiveStatus ?? 'danger'
            default:
                return response.status ?? defaults.cancelStatus ?? 'basic'
        }
    }

    // A response's own icon, or its role's from the defaults; '' for none.
    protected responseIcon(response: NbDialogResponse<unknown>): string | NbIconConfig | undefined {
        return (response.icon ?? this.defaults().responseIcons?.[response.role]) || undefined
    }

    // Unset, the confirming button follows the app's default appearance for buttons, as any button does.
    protected appearance(response: NbDialogResponse<unknown>): NbButtonAppearance | undefined {
        return response === this.confirming()
            ? response.appearance ?? this.defaults().confirmAppearance
            : response.appearance ?? this.defaults().cancelAppearance ?? 'outline'
    }

    /** Chooses the response: runs its action, if it has one, then closes with it. */
    async respond(response: NbDialogResponse<unknown>) {
        if (this.busy()) {
            return
        }
        const { action } = response
        if (!action) {
            this.dialogRef.close(response)
            return
        }
        this.busyResponse.set(response)
        try {
            const result = action()
            await (isObservable(result) ? lastValueFrom(result, { defaultValue: undefined }) : result)
            this.dialogRef.close(response)
        } catch (error) {
            this.errorHandler.handleError(error)
        } finally {
            this.busyResponse.set(undefined)
        }
    }

    /** Chooses the response that confirms. */
    confirm() {
        const confirming = this.confirming()
        return confirming && this.respond(confirming)
    }

    /** Chooses the first `cancel` response. */
    cancel() {
        const cancelling = this.cancelling()
        return cancelling && this.respond(cancelling)
    }

    /** Closes it without an answer, as Escape does: no response was chosen. */
    dismiss() {
        if (!this.busy()) {
            this.dialogRef.close()
        }
    }

    private measureFill(actions: HTMLElement) {
        actions.classList.add('measuring')
        // At their own size, not as the dialog's opening animation scales them.
        const scale = actions.getBoundingClientRect().width / actions.offsetWidth || 1
        const widths = [...actions.children].map((button) => button.getBoundingClientRect().width / scale)
        actions.classList.remove('measuring')
        const widest = Math.max(0, ...widths)
        const gap = parseFloat(getComputedStyle(actions).columnGap) || 0
        actions.style.setProperty('--nb-fill-button-width', `${widest}px`)
        actions.style.setProperty('--nb-fill-width', `${widths.length * widest + (widths.length - 1) * gap}px`)
    }

    protected isTemplate(message: string | TemplateRef<void>): message is TemplateRef<void> {
        return message instanceof TemplateRef
    }
}
