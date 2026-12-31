import { afterNextRender, ElementRef, Injector, TemplateRef, Type, inject, Service } from '@angular/core'
import { InputModalityDetector } from '@angular/cdk/a11y'
import { NavigationStart, Router, UrlTree } from '@angular/router'
import { filter, takeUntil } from 'rxjs/operators'

import { NB_DOCUMENT } from '../../theme.options'
import { injectNbTexts, NbLocalize } from '../../services/texts.service'
import { NbLayoutDirectionService } from '../../services/direction.service'
import { nbSwipeToDismiss } from '../shared/swipe-to-dismiss'
import { setComponentContext } from '../component-context'
import { NbEscapeStack } from '../escape-stack'
import { NbComponentPortal, NbOverlayRef, NbScrollStrategy, NbTemplatePortal } from '../cdk/overlay/mapping'
import {
    NbAdjustableConnectedPositionStrategy,
    NbAdjustment,
    NbGlobalPositionStrategy,
    NbPosition,
    NbPositionBuilderService
} from '../cdk/overlay/overlay-position'
import { NbOverlayService } from '../cdk/overlay/overlay-service'
import { NbGlobalPosition, NbPositionHelper } from '../cdk/overlay/position-helper'
import { animateDialog } from './dialog-animation'
import {
    NbAskDialogOptions,
    NbConfirmDialogComponent,
    nbConfirmDialogDefaults,
    NbConfirmDialogOptions,
    NbDialogResponse
} from './confirm-dialog.component'
import { NbDialogContainerComponent } from './dialog-container'
import { NbDialogRef } from './dialog-ref'
import { NbSheetDetents } from './sheet-detents'
import { NB_BASE_DIALOG_CONFIG, NB_DIALOG_CONFIG, NbDialogConfig, nbDialogAnchor, nbDialogShowsAnchored, nbWarnDialogAnchor } from './dialog-config'

/** @internal */
declare const $localize: NbLocalize

/**
 * Opens dialogs: a component or a template over the page, centred by default, with a backdrop that makes it modal.
 *
 * @stacked-example(Showcase, dialog/dialog-showcase.component)
 *
 * `open` takes the component or template and an optional configuration, and returns an `NbDialogRef` to close the
 * dialog with and to get its result from.
 *
 * ### Installation
 *
 * Add `provideNbDialog()` to the application providers:
 * ```ts
 * bootstrapApplication(AppComponent, {
 *   providers: [provideNbDialog(config)],
 * });
 * ```
 * In a lazy loaded route, add `provideNbDialog()` to the route's `providers` instead, so the route gets its own instance.
 *
 * ### Usage
 *
 * ```ts
 * const dialogRef = this.dialogService.open(MyDialogComponent, { ... });
 * ```
 *
 * `NbDialogRef` holds the rendered component, closes the dialog and emits its result. The dialog's component can
 * inject it:
 *
 * ```ts
 * this.dialogService.open(MyDialogComponent, { ... });
 *
 * // my-dialog.component.ts
 * constructor(protected dialogRef: NbDialogRef) {
 * }
 *
 * close() {
 *   this.dialogRef.close();
 * }
 * ```
 *
 * A dialog can be a template instead of a component:
 * @stacked-example(Template ref, dialog/dialog-template.component)
 *
 * The dialog closes with a result, `dialogRef.close(result)`, which the opener gets from `onClose`:
 * @stacked-example(Result, dialog/dialog-result.component)
 *
 * `onClose` emits `unknown` unless `open` is told the result's type, after the content's:
 *
 * ```ts
 * this.dialogService
 *   .open<EditCustomerComponent, Customer>(EditCustomerComponent, { context: { customer } })
 *   .onClose.subscribe((saved) => saved && this.save(saved));
 * ```
 *
 * ### Configuration
 *
 * `open` takes options, and `provideNbDialog({ ... })` sets their defaults:
 *
 * `context` - data for the content: a component gets its properties as its inputs, a template gets it as
 * `$implicit`.
 *
 * ```ts
 * this.dialogService.open(template, { context: 'Saved.' });
 * ```
 *
 * ```html
 * <ng-template let-message>
 *   {{ message }}
 * </ng-template>
 * ```
 *
 * `hasBackdrop` - covers the page behind the dialog with a backdrop, so only the dialog can be used until it closes.
 * Default is true. Without it the page stays usable while the dialog is open, e.g. for a notice.
 * @stacked-example(Backdrop, dialog/dialog-has-backdrop.component)
 *
 * `closeOnBackdropClick` - closes the dialog with a click on the backdrop, outside the dialog. Default is true. Turn it
 * off where a stray click shouldn't lose what's in the dialog, e.g. a half-filled form.
 * @stacked-example(Backdrop click, dialog/dialog-backdrop-click.component)
 *
 * `closeOnEsc` - closes the dialog with Escape. Default is true. Without it Escape leaves the dialog open, and it closes
 * from its own buttons or a click on the backdrop.
 * @stacked-example(Escape hit, dialog/dialog-esc.component)
 *
 * `closeOnNavigation` - closes the dialog when a navigation leaves its page, e.g. with the browser's back button. A
 * navigation that only changes the query or fragment, as apps do to keep state in the URL, leaves it open. Default is
 * false.
 *
 * `hasScroll` - lets the page behind the dialog scroll while it's open. Default is false: the page stays where it is
 * until the dialog closes. Open each dialog and try to scroll the page.
 * @stacked-example(Scroll, dialog/dialog-scroll.component)
 *
 * `autoFocus` - focuses the dialog's first focusable element once it opens, or the one marked `cdkFocusInitial`, e.g.
 * the Cancel button of a dialog that deletes something. Default is true. Without it a modal
 * dialog takes the focus itself, e.g. so a phone doesn't open its keyboard for a field, and Tab goes to its first
 * element; either way the focus stays in it while it's open, and returns to the element that opened it when it
 * closes. A dialog without a backdrop, e.g. a notice, leaves the focus where it is without it.
 * @stacked-example(Auto focus, dialog/dialog-auto-focus.component)
 *
 * `position` - where the dialog appears: `center` (default), `top`, `bottom`, or a corner such as `bottom-start` or
 * `top-right`, with `positionOffset` as the space between it and the window's edges. A dialog without a backdrop in a
 * corner suits notices such as a cookie consent.
 * @stacked-example(Position, dialog/dialog-position.component)
 *
 * `sheet` - a sheet along the bottom of the screen, as a phone's: a card's details under the thumb, as wide as the
 * screen up to 36rem, flush with the bottom. It slides up as it opens and back down as it closes, rather than fading.
 * One that `closeOnBackdropClick` closes is swiped down to close too, once its content is scrolled to the top. The
 * page dims under it by the theme's `dialog-sheet-backdrop-background-color`, the dialogs' backdrop colour unless set.
 * `sheetOffset` floats it that far from the screen's sides and bottom with all its corners round, as iOS's sheets, and
 * `sheetHandle` shows a drag handle at its top, as Android's handle and iOS's grabber.
 * ```ts
 * this.dialogService.open(DetailsComponent, { sheet: true, closeOnBackdropClick: true })
 * ```
 *
 * `sheetDetents` - the heights a sheet rests at, e.g. `['8rem', '50%', '100%']`: lengths, percentages of the most a
 * sheet can be, or `content`. Its handle, a button, cycles through them and its arrow keys step them; dragging the
 * handle, or the content where it can't scroll that way, moves the sheet between them. `sheetInitialDetent` is the one
 * it opens at, `sheetBackdropFrom` the smallest at which it dims the page and is modal, and `NbDialogRef.sheetDetent`
 * the one it's at. While it's open, `--nb-sheet-height` on the document's root is how much of the screen it covers,
 * e.g. for a map's buttons to stay above it; at its tallest it has the `full-height` class.
 * ```ts
 * this.dialogService.open(PlacesComponent, { sheet: true, hasBackdrop: false, sheetDetents: ['7.5rem', '50%', '100%'] })
 * ```
 *
 * `fullScreen` - the dialog over the whole window, e.g. a step that takes a phone's whole attention, its content
 * filling it with square corners. The content keeps clear of a phone's notch and home bar itself, e.g. with
 * `padding-top: env(safe-area-inset-top)`, or `fullScreenSafeArea` pads it clear of them, its colour reaching the
 * screen's edges and a card's own padding sharing their space.
 * ```ts
 * this.dialogService.open(RecordingComponent, { fullScreen: true, fullScreenSafeArea: true, closeOnBackdropClick: false })
 * ```
 *
 * ### Motion
 *
 * The pane fades in from `dialog-hidden-transform`, a slight scale, and out to it, over the times and curves of the
 * `dialog-enter-animation-*` and `dialog-leave-animation-*` theme variables; a sheet slides as `dialog-sheet-*` set,
 * over a time that suits its height while it's `auto`. Set a duration to `0` to give the pane an animation of the app's
 * own instead. With reduced motion, the pane doesn't move.
 *
 * ### Confirm dialog
 *
 * `confirm` asks the user to confirm an action and resolves to whether they did. Pass `action` to run it from the
 * dialog: it stays open while the action runs, so a failed request can be retried, and closes once it succeeds.
 * @stacked-example(Confirm, dialog/dialog-confirm.component)
 *
 * Its buttons follow the options, as each platform lays them out: `buttonOrder` puts the confirm button first,
 * `buttonLayout` shares the width between them (`fill`) or stacks them (`stack`), `confirmAppearance`,
 * `cancelAppearance` and `cancelStatus` style each, e.g. as text buttons, and `focusedButton` gives the confirm
 * button the focus, so Enter presses it. `icon` shows an icon before the title.
 * @stacked-example(Confirm buttons, dialog/dialog-confirm-buttons.component)
 *
 * `destructive: true` marks an action that destroys something, e.g. deleting: the confirm button takes the
 * `destructiveStatus` of `provideNbConfirmDialog` (`danger` unless set; a platform look's may differ, e.g. Windows draws
 * it in the accent), and `focusedButton: 'auto'` focuses Cancel for it, so Enter doesn't destroy anything by mistake,
 * and the confirm button otherwise. `focusedButton: 'none'` focuses the dialog itself, so Enter presses neither. The
 * focused button has the `response-default` class, which a theme may tint as its platform's default button.
 *
 * Set their defaults, e.g. a platform's button order, or the button texts to translate them, with
 * `provideNbConfirmDialog`:
 * ```ts
 * provideNbConfirmDialog({ buttonOrder: 'confirm-first', buttonLayout: 'fill', focusedButton: 'auto' })
 * ```
 *
 * ### Questions
 *
 * `ask` asks a question with any number of responses, e.g. "Save", "Don't save" and "Cancel", and resolves to the
 * value of the one chosen, or `undefined` when the dialog closes otherwise, e.g. with Escape. Each response has a
 * `role`: `confirm` carries out what the dialog asks, `destructive` does so by destroying something, `cancel` leaves
 * things as they were, and `other` is any other choice. The roles place the buttons: with `confirm-first`, the
 * confirming response (the first `confirm` one, or else the first `destructive` one), then the others as given, then
 * Cancel; `cancel-first` is the reverse. They style them too, by the `provideNbConfirmDialog` options: the confirming
 * button takes `confirmAppearance`, the others `cancelAppearance`; a `confirm` response takes `status`, a `destructive`
 * one `destructiveStatus`, the others `cancelStatus`, unless a response gives its own. A response's `action` runs
 * before it resolves, as `confirm`'s does. Each button has the `response-<role>` class, e.g. `response-cancel`.
 * `stackFrom` stacks the buttons once there are at least that many, as an iOS or macOS alert stacks three or more: the
 * confirming one on top, Cancel at the bottom, whatever `buttonOrder` says; with fewer, `buttonLayout` applies.
 * @stacked-example(Questions, dialog/dialog-ask.component)
 *
 * A response's `icon` shows before its text, by name or config, as `confirm`'s `confirmIcon` and `cancelIcon` do on its
 * buttons. Give it no `status`: it then takes the button's text colour, which reads on the button in every status and
 * look, where e.g. a `danger` icon would vanish on a red button. `responseIcons` in `provideNbConfirmDialog` gives each
 * role's buttons an icon where a response sets none, as the KDE look does with KDE's standard buttons' icons; `''`
 * gives a response, or a role, none.
 * @stacked-example(Question icons, dialog/dialog-ask-icons.component)
 *
 * ### Anchored dialogs
 *
 * `anchor` is the element a dialog is about, usually the button that opened it. The dialog shows by it as a modal
 * popover, at `anchorPlacement` (`bottom` unless set) or another side where that doesn't fit, e.g. a small confirmation
 * by its button; a click beside it closes it, and `confirm` and `ask` resolve to `undefined` then. `anchored: false`,
 * e.g. in `provideNbDialog`, shows it as any other dialog, and a `sheet` or `fullScreen` dialog shows as such all the
 * same, e.g. on a phone. Either way the focus returns to the anchor as the dialog closes, and the dialog grows from it
 * as it opens. The theme's `dialog-anchored-*` variables set the space between them, the arrow that points at the
 * anchor (none unless set) and the backdrop (see-through unless set). An `anchor` is an element or an `ElementRef` of
 * one: a dialog given anything else, e.g. a component a `viewChild` found, shows as one without an anchor, and in dev
 * mode the console says so; read the element from the query with `{ read: ElementRef }`.
 * ```ts
 * this.dialogService.confirm({ title: 'Empty the cart?', confirmText: 'Empty cart', destructive: true }, { anchor: button })
 * ```
 * @stacked-example(Anchored, dialog/dialog-anchored.component)
 * @playground
 * ```html
 * <ng-template #dialog let-ref="dialogRef">
 *   <nb-card>
 *     <nb-card-header>Discard the draft?</nb-card-header>
 *     <nb-card-body>The message you started will be deleted.</nb-card-body>
 *     <nb-card-footer>
 *       <button nbButton ghost (click)="ref.close()">Cancel</button>
 *       <button nbButton status="danger" (click)="ref.close()">Discard</button>
 *     </nb-card-footer>
 *   </nb-card>
 * </ng-template>
 * <button nbButton (click)="dialogService.open(dialog, options())">Open dialog</button>
 * ```
 * @providers provideNbDialog()
 * @styles
 *
 * overlay-backdrop-background-color:
 * dialog-sheet-backdrop-background-color:
 * dialog-sheet-handle-color:
 * dialog-sheet-handle-width:
 * dialog-sheet-handle-height:
 * dialog-sheet-handle-border-radius:
 * dialog-sheet-handle-margin:
 * dialog-sheet-top-margin:
 * dialog-anchored-backdrop-background-color:
 * dialog-anchored-offset:
 * dialog-anchored-arrow-size:
 * overlay-backdrop-transition-duration:
 * dialog-enter-animation-duration:
 * dialog-enter-animation-timing-function:
 * dialog-leave-animation-duration:
 * dialog-leave-animation-timing-function:
 * dialog-hidden-transform:
 * dialog-sheet-enter-animation-duration:
 * dialog-sheet-enter-animation-timing-function:
 * dialog-sheet-leave-animation-duration:
 * dialog-sheet-leave-animation-timing-function:
 */
@Service({ autoProvided: false })
export class NbDialogService {
    protected readonly document = inject(NB_DOCUMENT)
    protected readonly globalConfig = inject(NB_DIALOG_CONFIG)
    protected readonly baseConfig = inject(NB_BASE_DIALOG_CONFIG, { optional: true })
    protected readonly positionBuilder = inject(NbPositionBuilderService)
    protected readonly overlay = inject(NbOverlayService)
    protected readonly injector = inject(Injector)
    protected readonly router = inject(Router, { optional: true })
    protected readonly positionHelper = inject(NbPositionHelper)
    protected readonly escapeStack = inject(NbEscapeStack)
    protected readonly directionService = inject(NbLayoutDirectionService)
    protected readonly confirmTexts = injectNbTexts('confirmDialog', () => ({
        confirm: $localize`:@@nb.confirmDialog.confirm:Confirm`,
        cancel: $localize`:@@nb.confirmDialog.cancel:Cancel`
    }))
    // Started with the service, so that a dialog knows whether a click, a tap or a key opened it.
    protected readonly inputModality = inject(InputModalityDetector)

    /**
     * Opens a dialog with the component or template. `R` is the type of the result the dialog closes with, which
     * `onClose` emits, e.g. `open<EditComponent, Customer>(EditComponent)`.
     *
     * @param content the component or template the dialog shows
     * @param userConfig an `NbDialogConfig`'s options over `provideNbDialog()`'s, e.g. its `context`, `position`
     * or `dialogClass`
     */
    open<T, R = unknown>(content: Type<T> | TemplateRef<T>,
        userConfig: Partial<NbDialogConfig<Partial<T> | string>> = {}): NbDialogRef<T, R> {
        const config = this.resolveConfig(userConfig)
        nbWarnDialogAnchor(config)
        const overlayRef = this.createOverlay(config)
        const dialogRef = new NbDialogRef<T, R>(overlayRef, !!config.sheet)
        // The dialog takes Escape while it's on top, before its content adds what it opens, e.g. a popover, above it. One
        // that doesn't close on Escape still keeps it from what's under it.
        const escape = this.escapeStack.add(() => {
            if (config.closeOnEsc) {
                dialogRef.close()
            }
        })
        dialogRef.onClose.subscribe(() => escape.remove())
        const container = this.createContainer(config, overlayRef)
        const strategy = overlayRef.getConfig().positionStrategy
        const anchored = strategy instanceof NbAdjustableConnectedPositionStrategy
        if (anchored) {
            container.followAnchor(strategy.positionChange)
        }
        this.createContent(config, content, container, dialogRef)
        // Rendered before the browser paints, rather than with the next change detection, which can come a frame later.
        container.detectChanges()
        container.closeSheet = () => dialogRef.close()
        const detents = this.createSheetDetents(config, overlayRef, dialogRef, container)
        if (anchored) {
            // Once it's placed by its anchor, hidden until then, so the overlay measures it at its size, not as it grows.
            afterNextRender({ read: () => void animateDialog(overlayRef.overlayElement, true) }, { injector: this.injector })
        } else {
            void animateDialog(overlayRef.overlayElement, true, !!config.sheet)
        }

        this.registerCloseListeners(config, overlayRef, dialogRef, !!detents)

        return dialogRef
    }

    /** A sheet's detents, once its content is rendered and can be measured: sized to its first before it slides up. */
    protected createSheetDetents<T, R>(config: NbDialogConfig,
        overlayRef: NbOverlayRef,
        dialogRef: NbDialogRef<T, R>,
        container: NbDialogContainerComponent): NbSheetDetents | undefined {
        const element = overlayRef.overlayElement.querySelector<HTMLElement>('nb-dialog-container')
        if (!config.sheet || !config.sheetDetents?.length || !element) {
            return undefined
        }
        const detents = new NbSheetDetents({
            pane: overlayRef.overlayElement,
            container: element,
            backdrop: overlayRef.backdropElement,
            detents: config.sheetDetents,
            initial: config.sheetInitialDetent,
            backdropFrom: config.hasBackdrop ? config.sheetBackdropFrom : undefined,
            expandsOnScroll: config.sheetExpandsOnScroll,
            dismissible: config.closeOnBackdropClick,
            close: () => dialogRef.close(),
            modal: (modal) => container.setModal(modal)
        })
        container.attachDetents(detents)
        dialogRef.attachSheetDetents(detents)
        return detents
    }

    /**
     * Asks the user to confirm an action; resolves to `true` once they confirm and `action`, if given, completes,
     * `false` when they press the cancel button, which may be a choice of its own, e.g. "Join the waitlist", or
     * `undefined` when they close it otherwise, e.g. with Escape: either is falsy where only confirming counts.
     *
     * ```ts
     * const deleted = await this.dialogService.confirm({
     *   title: 'Delete the invoice?',
     *   message: "It can't be restored.",
     *   confirmText: 'Delete',
     *   destructive: true,
     *   action: () => this.invoices.delete(id),
     * });
     * ```
     *
     * @param options what it asks, and its buttons: an `NbConfirmDialogOptions`
     * @param userConfig the dialog's config, as `open()` takes it, e.g. `{ position: 'top', positionOffset: '6rem' }`,
     * or `{ anchor: button }` to show it by the button that asks
     */
    confirm(options: NbConfirmDialogOptions, userConfig: Partial<NbDialogConfig> = {}): Promise<boolean | undefined> {
        const defaults = nbConfirmDialogDefaults(this.contentInjector(userConfig))
        const texts = this.confirmTexts()
        return this.ask<boolean>({
            title: options.title,
            message: options.message,
            icon: options.icon,
            buttonOrder: options.buttonOrder,
            buttonLayout: options.buttonLayout,
            stackFrom: options.stackFrom,
            focusedButton: options.focusedButton,
            responses: [
                {
                    value: false,
                    text: options.cancelText ?? defaults.cancelText ?? texts.cancel,
                    role: 'cancel',
                    status: options.cancelStatus,
                    appearance: options.cancelAppearance,
                    icon: options.cancelIcon
                },
                {
                    value: true,
                    text: options.confirmText ?? defaults.confirmText ?? texts.confirm,
                    role: options.destructive ? 'destructive' : 'confirm',
                    status: options.status,
                    appearance: options.confirmAppearance,
                    icon: options.confirmIcon,
                    action: options.action
                }
            ]
        }, userConfig)
    }

    /**
     * Asks a question with any number of responses, e.g. "Save", "Don't save" and "Cancel"; resolves to the `value` of
     * the one chosen, once its `action`, if it has one, completes, or to `undefined` when the dialog closes otherwise,
     * e.g. with Escape, as `confirm` does. Each response's `role` places its button and styles it, following the
     * `provideNbConfirmDialog` options, as `confirm`'s buttons do.
     *
     * ```ts
     * const answer = await this.dialogService.ask({
     *   title: 'Save the changes to the report?',
     *   message: "Your changes will be lost if you don't save them.",
     *   responses: [
     *     { value: 'save', text: 'Save', role: 'confirm', action: () => this.reports.save() },
     *     { value: 'discard', text: "Don't save", role: 'destructive' },
     *     { value: 'cancel', text: 'Cancel', role: 'cancel' },
     *   ],
     * });
     * ```
     *
     * @param options what it asks, and its responses: an `NbAskDialogOptions`
     * @param userConfig the dialog's config, as `open()` takes it, e.g. `{ anchor: button }`
     */
    ask<T>(options: NbAskDialogOptions<T>, userConfig: Partial<NbDialogConfig> = {}): Promise<T | undefined> {
        const ids = NbConfirmDialogComponent.nextIds()
        const defaults = nbConfirmDialogDefaults(this.contentInjector(userConfig))
        // The confirm defaults' `sheet` over the dialogs', under the call's own.
        const askConfig: Partial<NbDialogConfig> = defaults.sheet === undefined ? userConfig : { sheet: defaults.sheet, ...userConfig }
        const config = this.resolveConfig(askConfig)
        const anchored = nbDialogShowsAnchored(config)
        const focusedButton = options.focusedButton ?? defaults.focusedButton
        const dialogRef = this.open<NbConfirmDialogComponent, NbDialogResponse<T>>(NbConfirmDialogComponent, {
            // The dialog handles Escape and backdrop clicks itself, so it can ignore them while an action runs.
            closeOnEsc: false,
            closeOnBackdropClick: false,
            role: 'alertdialog',
            ariaLabelledBy: ids.titleId,
            ariaDescribedBy: options.message ? ids.messageId : undefined,
            // With the focus on none of its buttons, the dialog takes it itself.
            ...focusedButton === 'none' ? { autoFocus: false } : {},
            ...askConfig,
            context: {
                options: options as NbAskDialogOptions<unknown>,
                ...ids,
                // A popover closes on a click beside it, as an anchored confirmation does on each platform.
                dismissOnBackdropClick: userConfig.closeOnBackdropClick ?? anchored
            }
        })
        return new Promise((resolve) => dialogRef.onClose.subscribe((response) => resolve(response?.value)))
    }

    /** The config a dialog opens with: `userConfig` over the app's `provideNbDialog` options, over the base ones. */
    protected resolveConfig<D>(userConfig: Partial<NbDialogConfig<D>>): NbDialogConfig<D> {
        return new NbDialogConfig<D>({ ...this.baseConfig?.(), ...this.globalConfig, ...userConfig } as Partial<NbDialogConfig<D>>)
    }

    /** The injector a dialog's component gets its services from, as `createInjector` gives it. */
    protected contentInjector(userConfig: Partial<NbDialogConfig>): Injector {
        return userConfig.viewContainerRef?.injector ?? this.injector
    }

    protected createOverlay(config: NbDialogConfig): NbOverlayRef {
        const anchor = nbDialogShowsAnchored(config) ? nbDialogAnchor(config) : undefined
        const positionStrategy = anchor ? this.createAnchoredPositionStrategy(config, anchor) : this.createPositionStrategy(config)
        const scrollStrategy = this.createScrollStrategy(config.hasScroll)

        return this.overlay.create({
            positionStrategy,
            scrollStrategy,
            hasBackdrop: config.hasBackdrop,
            // A sheet's backdrop takes the sheet's colour, where it has the default backdrop's class, and an anchored
            // dialog's the anchored one's.
            backdropClass: config.sheet
                ? [config.backdropClass, 'nb-sheet-backdrop']
                : anchor ? [config.backdropClass, 'nb-anchored-backdrop'] : config.backdropClass,
            panelClass: anchor ? [config.dialogClass, 'nb-anchored-pane'].filter(Boolean) : config.dialogClass
        })
    }

    /**
     * Places an anchored dialog by its anchor, at `anchorPlacement`, or another side where that doesn't fit. The space
     * between them is the container's margin, the theme's `dialog-anchored-offset`.
     */
    protected createAnchoredPositionStrategy(config: NbDialogConfig, anchor: Element): NbAdjustableConnectedPositionStrategy {
        return this.positionBuilder
            .connectedTo(new ElementRef(anchor))
            .position(config.anchorPlacement as NbPosition)
            .adjustment(NbAdjustment.CLOCKWISE)
            .offset(0)
            .direction(this.directionService.getDirection())
            .withPush(true)
    }

    protected createPositionStrategy(config?: NbDialogConfig): NbGlobalPositionStrategy {
        const strategy = this.positionBuilder.global()
        const position = config?.sheet ? 'bottom' : config?.fullScreen ? 'center' : config?.position ?? 'center'
        const offset = config?.sheet || config?.fullScreen ? '' : config?.positionOffset ?? ''
        switch (position) {
            case 'center':
                return strategy.centerVertically().centerHorizontally()
            case 'top':
                return strategy.top(offset).centerHorizontally()
            case 'bottom':
                return strategy.bottom(offset).centerHorizontally()
        }
        // A physical corner, with start and end resolved for the layout direction.
        const [vertical, horizontal] = this.positionHelper.toPhysicalPosition(position as NbGlobalPosition).split('-')
        const placed = vertical === 'top' ? strategy.top(offset) : strategy.bottom(offset)
        return horizontal === 'left' ? placed.left(offset) : placed.right(offset)
    }

    protected createScrollStrategy(hasScroll: boolean): NbScrollStrategy {
        if (hasScroll) {
            return this.overlay.scrollStrategies.noop()
        } else {
            return this.overlay.scrollStrategies.block()
        }
    }

    protected createContainer(config: NbDialogConfig, overlayRef: NbOverlayRef): NbDialogContainerComponent {
        const injector = Injector.create({
            parent: this.createInjector(config),
            providers: [{ provide: NbDialogConfig, useValue: config }]
        })
        const containerPortal = new NbComponentPortal(NbDialogContainerComponent, null, injector)
        const containerRef = overlayRef.attach(containerPortal)
        return containerRef.instance
    }

    protected createContent<T, R>(config: NbDialogConfig,
        content: Type<T> | TemplateRef<T>,
        container: NbDialogContainerComponent,
        dialogRef: NbDialogRef<T, R>) {
        if (content instanceof TemplateRef) {
            const portal = this.createTemplatePortal(config, content, dialogRef)
            container.attachTemplatePortal(portal)
        } else {
            const portal = this.createComponentPortal(config, content, dialogRef)
            const componentRef = container.attachComponentPortal(portal)
            dialogRef.componentRef = componentRef

            if (config.context) {
                setComponentContext(componentRef, config.context)
            }
        }
    }

    protected createTemplatePortal<T, R>(config: NbDialogConfig,
        content: TemplateRef<unknown>,
        dialogRef: NbDialogRef<T, R>): NbTemplatePortal {
        return new NbTemplatePortal(content, undefined, { $implicit: config.context, dialogRef })
    }

    /**
     * The portal's injector, under the `viewContainerRef`'s or the service's, provides the `NbDialogRef` the dialog's
     * component injects.
     */
    protected createComponentPortal<T, R>(config: NbDialogConfig,
        content: Type<T>,
        dialogRef: NbDialogRef<T, R>): NbComponentPortal<T> {
        const injector = this.createInjector(config)
        const portalInjector = Injector.create({
            parent: injector,
            providers: [{ provide: NbDialogRef, useValue: dialogRef }]
        })
        return new NbComponentPortal(content, config.viewContainerRef, portalInjector)
    }

    protected createInjector(config: NbDialogConfig): Injector {
        return config.viewContainerRef && config.viewContainerRef.injector || this.injector
    }

    protected registerCloseListeners<T, R>(config: NbDialogConfig,
        overlayRef: NbOverlayRef,
        dialogRef: NbDialogRef<T, R>,
        detents = false) {
        if (config.closeOnBackdropClick) {
            overlayRef.backdropClick().subscribe(() => dialogRef.close())

            // A sheet that its backdrop closes is swiped down to close too, its backdrop fading as it goes; one with
            // detents is swiped below its smallest.
            if (config.sheet && !detents) {
                const stop = nbSwipeToDismiss(overlayRef.overlayElement, {
                    edge: 'bottom',
                    progress: (fraction) => overlayRef.backdropElement?.style.setProperty('opacity', fraction ? String(1 - fraction) : ''),
                    dismiss: () => dialogRef.close()
                })
                dialogRef.onClose.subscribe(() => stop())
            }
        }

        const router = this.router
        if (config.closeOnNavigation && router) {
            // The page a URL shows, without the query and fragment that apps change to keep state in the URL.
            const page = (url: string) => router.serializeUrl(new UrlTree(router.parseUrl(url).root))
            router.events
                .pipe(
                    filter((event) => event instanceof NavigationStart && page(event.url) !== page(router.url)),
                    takeUntil(dialogRef.onClose)
                )
                .subscribe(() => dialogRef.close())
        }
    }
}
