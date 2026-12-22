import { NgTemplateOutlet } from '@angular/common'
import {
    Component,
    computed,
    DestroyRef,
    ErrorHandler,
    inject,
    InjectionToken,
    input,
    Provider,
    Signal,
    signal,
    TemplateRef
} from '@angular/core'
import { isObservable, lastValueFrom, Observable } from 'rxjs'

import { NbButtonComponent } from '../button/button.component'
import { NbCardBodyComponent, NbCardComponent, NbCardFooterComponent, NbCardHeaderComponent } from '../card/card.component'
import { NbButtonAppearance } from '../component-appearance'
import { NbComponentOrCustomStatus } from '../component-status'
import { NbIconComponent, NbIconConfig } from '../icon/icon.component'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbEscapeStack } from '../escape-stack'
import { NbDialogRef } from './dialog-ref'

/** @internal */
declare const $localize: NbLocalize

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
     * The confirm button's status, e.g. `danger` for a destructive action. Defaults to the `provideNbConfirmDialog`
     * option, `primary` unless set.
     */
    status?: NbComponentOrCustomStatus
    /**
     * The confirm button's appearance, e.g. `ghost` for a text button. Defaults to the `provideNbConfirmDialog` option,
     * or else the app's default for buttons.
     */
    confirmAppearance?: NbButtonAppearance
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
     * Which button comes first: on the start side, or on top when they're stacked; `cancel-first` (default) or
     * `confirm-first`. Defaults to the `provideNbConfirmDialog` option.
     */
    buttonOrder?: NbConfirmDialogButtonOrder
    /**
     * How the buttons are laid out: `end`, side by side at the end (default); `fill`, sharing the width, each on a row
     * of its own when they don't fit; or `stack`, one above the other at full width. Defaults to the
     * `provideNbConfirmDialog` option.
     */
    buttonLayout?: NbConfirmDialogButtonLayout
    /**
     * The button that has the focus as the dialog opens, so Enter presses it: `cancel` (default) or `confirm`. The
     * dialog's `autoFocus: false` leaves both without it. Defaults to the `provideNbConfirmDialog` option.
     */
    focusedButton?: NbConfirmDialogButton
    /**
     * Runs when the user confirms. The dialog stays open until it completes, with the confirm button loading and the
     * dialog not dismissable; if it fails, the dialog stays open so the user can retry or cancel, and the error goes to
     * Angular's `ErrorHandler`.
     */
    action?: () => Promise<unknown> | Observable<unknown>
}

/** A button of the confirm dialog. */
export type NbConfirmDialogButton = 'cancel' | 'confirm'

/** Which of the confirm dialog's buttons comes first. */
export type NbConfirmDialogButtonOrder = 'cancel-first' | 'confirm-first'

/** How the confirm dialog's buttons are laid out. */
export type NbConfirmDialogButtonLayout = 'end' | 'fill' | 'stack'

export type NbConfirmDialogDefaults = Omit<NbConfirmDialogOptions, 'title' | 'message' | 'action'>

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
 * button order; the texts are the `confirmDialog` texts of `NbTextsService` otherwise.
 */
export function provideNbConfirmDialog(defaults: NbConfirmDialogDefaults): Provider {
    return {
        provide: NB_CONFIRM_DIALOG_DEFAULTS,
        useValue: defaults
    }
}

let lastConfirmDialogId = 0

/**
 * The dialog `NbDialogService.confirm` opens.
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
      <nb-card-footer class="actions" [class]="'layout-' + buttonLayout()">
        @if (buttonOrder() === 'confirm-first') {
          <ng-container *ngTemplateOutlet="confirmButton" />
          <ng-container *ngTemplateOutlet="cancelButton" />
        } @else {
          <ng-container *ngTemplateOutlet="cancelButton" />
          <ng-container *ngTemplateOutlet="confirmButton" />
        }
      </nb-card-footer>
    </nb-card>

    <ng-template #cancelButton>
      <button
        nbButton
        type="button"
        [appearance]="cancelAppearance()"
        [status]="cancelStatus()"
        [disabled]="busy()"
        [attr.cdkFocusInitial]="focusedButton() === 'cancel' ? '' : null"
        (click)="cancel()">
        {{ cancelText() }}
      </button>
    </ng-template>
    <ng-template #confirmButton>
      <button
        nbButton
        type="button"
        [appearance]="confirmAppearance()"
        [status]="status()"
        [loading]="busy()"
        [attr.cdkFocusInitial]="focusedButton() === 'confirm' ? '' : null"
        (click)="confirm()">
        {{ confirmText() }}
      </button>
    </ng-template>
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

    /* Each as wide as the widest, filling the row; one that doesn't fit takes a row of its own. */
    .layout-fill > [nbButton] {
      flex: 1 1 0;
      min-width: max-content;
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
    protected readonly dialogRef = inject<NbDialogRef<NbConfirmDialogComponent>>(NbDialogRef)
    protected readonly appDefaults = inject(NB_CONFIRM_DIALOG_DEFAULTS)
    protected readonly baseDefaults = inject(NB_BASE_CONFIRM_DIALOG_DEFAULTS, { optional: true })
    // The app's defaults over the base ones, e.g. a platform look's.
    protected readonly defaults = computed<NbConfirmDialogDefaults>(() => ({ ...this.baseDefaults?.(), ...this.appDefaults }))
    protected readonly texts = injectNbTexts('confirmDialog', () => ({
        confirm: $localize`:@@nb.confirmDialog.confirm:Confirm`,
        cancel: $localize`:@@nb.confirmDialog.cancel:Cancel`
    }))
    protected readonly errorHandler = inject(ErrorHandler)

    constructor() {
    // Escape dismisses it, unless the action is running; it's for this dialog only, not one it was opened from.
        const escape = inject(NbEscapeStack).add(() => this.dismiss())
        inject(DestroyRef).onDestroy(() => escape.remove())
    }

    static nextIds() {
        const id = lastConfirmDialogId++
        return { titleId: `nb-confirm-dialog-title-${id}`, messageId: `nb-confirm-dialog-message-${id}` }
    }

    readonly options = input.required<NbConfirmDialogOptions>()

    titleId = ''
    messageId = ''

    /**
     * Whether the action is running.
     */
    readonly busy = signal(false)

    protected readonly confirmText = computed(
        () => this.options().confirmText ?? this.defaults().confirmText ?? this.texts().confirm
    )
    protected readonly cancelText = computed(
        () => this.options().cancelText ?? this.defaults().cancelText ?? this.texts().cancel
    )
    protected readonly status = computed(() => this.options().status ?? this.defaults().status ?? 'primary')
    // Unset, the confirm button follows the app's default appearance for buttons, as any button does.
    protected readonly confirmAppearance = computed(() => this.options().confirmAppearance ?? this.defaults().confirmAppearance)
    protected readonly cancelStatus = computed(() => this.options().cancelStatus ?? this.defaults().cancelStatus ?? 'basic')
    protected readonly cancelAppearance = computed(
        () => this.options().cancelAppearance ?? this.defaults().cancelAppearance ?? 'outline'
    )
    protected readonly icon = computed(() => this.options().icon ?? this.defaults().icon)
    protected readonly buttonOrder = computed(() => this.options().buttonOrder ?? this.defaults().buttonOrder ?? 'cancel-first')
    protected readonly buttonLayout = computed(() => this.options().buttonLayout ?? this.defaults().buttonLayout ?? 'end')
    protected readonly focusedButton = computed(() => this.options().focusedButton ?? this.defaults().focusedButton ?? 'cancel')

    async confirm() {
        const { action } = this.options()
        if (!action) {
            this.dialogRef.close(true)
            return
        }
        if (this.busy()) {
            return
        }
        this.busy.set(true)
        try {
            const result = action()
            await (isObservable(result) ? lastValueFrom(result, { defaultValue: undefined }) : result)
            this.dialogRef.close(true)
        } catch (error) {
            this.errorHandler.handleError(error)
        } finally {
            this.busy.set(false)
        }
    }

    cancel() {
        if (!this.busy()) {
            this.dialogRef.close(false)
        }
    }

    /** Closes it without an answer, as Escape does: neither button was pressed. */
    dismiss() {
        if (!this.busy()) {
            this.dialogRef.close()
        }
    }

    protected isTemplate(message: string | TemplateRef<void>): message is TemplateRef<void> {
        return message instanceof TemplateRef
    }
}
