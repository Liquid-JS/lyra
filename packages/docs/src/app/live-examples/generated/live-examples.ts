// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, computed, input } from '@angular/core'
import { NgdAccordionExamplesComponent } from './accordion.examples'
import { NgdActionExamplesComponent } from './action.examples'
import { NgdAlertExamplesComponent } from './alert.examples'
import { NgdAutocompleteExamplesComponent } from './autocomplete.examples'
import { NgdBadgeExamplesComponent } from './badge.examples'
import { NgdBreadcrumbsExamplesComponent } from './breadcrumbs.examples'
import { NgdButtonExamplesComponent } from './button.examples'
import { NgdButtonGroupExamplesComponent } from './button-group.examples'
import { NgdCalendarExamplesComponent } from './calendar.examples'
import { NgdCalendarKitExamplesComponent } from './calendar-kit.examples'
import { NgdCardExamplesComponent } from './card.examples'
import { NgdChartExamplesComponent } from './chart.examples'
import { NgdChatExamplesComponent } from './chat.examples'
import { NgdCheckboxExamplesComponent } from './checkbox.examples'
import { NgdColorPickerExamplesComponent } from './color-picker.examples'
import { NgdDatepickerExamplesComponent } from './datepicker.examples'
import { NgdDatepickerWithFormatExamplesComponent } from './datepicker-with-format.examples'
import { NgdDialogExamplesComponent } from './dialog.examples'
import { NgdDividerExamplesComponent } from './divider.examples'
import { NgdFileDropExamplesComponent } from './file-drop.examples'
import { NgdFlipCardExamplesComponent } from './flip-card.examples'
import { NgdFormFieldExamplesComponent } from './form-field.examples'
import { NgdIconExamplesComponent } from './icon.examples'
import { NgdInputExamplesComponent } from './input.examples'
import { NgdInputGroupExamplesComponent } from './input-group.examples'
import { NgdListExamplesComponent } from './list.examples'
import { NgdMarkdownExamplesComponent } from './markdown.examples'
import { NgdMaskExamplesComponent } from './mask.examples'
import { NgdMediaExamplesComponent } from './media.examples'
import { NgdMenuExamplesComponent } from './menu.examples'
import { NgdOverlayExamplesComponent } from './overlay.examples'
import { NgdPageIndicatorExamplesComponent } from './page-indicator.examples'
import { NgdPaginationExamplesComponent } from './pagination.examples'
import { NgdPhoneInputExamplesComponent } from './phone-input.examples'
import { NgdPopoverExamplesComponent } from './popover.examples'
import { NgdProgressBarExamplesComponent } from './progress-bar.examples'
import { NgdQrCodeExamplesComponent } from './qr-code.examples'
import { NgdRadioExamplesComponent } from './radio.examples'
import { NgdRevealCardExamplesComponent } from './reveal-card.examples'
import { NgdSelectExamplesComponent } from './select.examples'
import { NgdSkeletonExamplesComponent } from './skeleton.examples'
import { NgdSliderExamplesComponent } from './slider.examples'
import { NgdSpinnerExamplesComponent } from './spinner.examples'
import { NgdStepperExamplesComponent } from './stepper.examples'
import { NgdSwatchExamplesComponent } from './swatch.examples'
import { NgdTableExamplesComponent } from './table.examples'
import { NgdTabsetExamplesComponent } from './tabset.examples'
import { NgdTagExamplesComponent } from './tag.examples'
import { NgdTimepickerExamplesComponent } from './timepicker.examples'
import { NgdToastrExamplesComponent } from './toastr.examples'
import { NgdTocExamplesComponent } from './toc.examples'
import { NgdToggleExamplesComponent } from './toggle.examples'
import { NgdTooltipExamplesComponent } from './tooltip.examples'
import { NgdTreeGridExamplesComponent } from './tree-grid.examples'
import { NgdUserExamplesComponent } from './user.examples'
import { NgdValidationExamplesComponent } from './validation.examples'
import { NgdWindowExamplesComponent } from './window.examples'

/** The examples a docs page shows in itself rather than in a frame, by id, e.g. `button/button-showcase.component`. */
export const LIVE_EXAMPLES: ReadonlySet<string> = new Set([
    'accordion/accordion-multi.component',
    'accordion/accordion-showcase.component',
    'accordion/accordion-test.component',
    'accordion/accordion-toggle.component',
    'action/action-badge.component',
    'action/action-showcase.component',
    'action/action-sizes.component',
    'action/action-test.component',
    'action/action-width.component',
    'action/action-dot-mode.component',
    'alert/alert-accents.component',
    'alert/alert-colors.component',
    'alert/alert-outline.component',
    'alert/alert-showcase.component',
    'alert/alert-sizes.component',
    'alert/alert-test.component',
    'autocomplete/autocomplete-showcase.component',
    'autocomplete/autocomplete-form.component',
    'autocomplete/autocomplete-group.component',
    'autocomplete/autocomplete-custom-display.component',
    'autocomplete/autocomplete-active-first.component',
    'autocomplete/autocomplete-disabled.component',
    'badge/badge-showcase.component',
    'badge/badge-inline.component',
    'breadcrumbs/breadcrumbs-showcase.component',
    'breadcrumbs/breadcrumbs-separator.component',
    'button/button-colors.component',
    'button/button-full-width.component',
    'button/button-hero.component',
    'button/button-outline.component',
    'button/button-shapes.component',
    'button/button-showcase.component',
    'button/button-sizes.component',
    'button/button-types.component',
    'button/button-icon.component',
    'button/button-interactive.component',
    'button/button-loading.component',
    'button-group/button-group-showcase.component',
    'button-group/button-group-multiple.component',
    'button-group/button-group-sizes.component',
    'button-group/button-group-appearances.component',
    'button-group/button-group-shapes.component',
    'button-group/button-and-button-toggle-groups.component',
    'button-group/button-group-interactive.component',
    'button-group/button-group-disabled.component',
    'button-group/button-group-statuses.component',
    'button-group/button-group-value-change.component',
    'button-group/button-group-links.component',
    'calendar/calendar-bounding-month.component',
    'calendar/calendar-custom-day-cell-showcase.component',
    'calendar/calendar-filter.component',
    'calendar/calendar-min-max.component',
    'calendar/calendar-range-showcase.component',
    'calendar/calendar-showcase.component',
    'calendar/calendar-size.component',
    'calendar/calendar-start-view.component',
    'calendar/calendar-without-navigation.component',
    'calendar/calendar-week-number.component',
    'calendar/calendar-form.component',
    'calendar/calendar-marked.component',
    'calendar/calendar-weeks.component',
    'calendar-kit/calendar-kit-full-calendar.component',
    'card/card-media.component',
    'card/card-accents.component',
    'card/card-colors.component',
    'card/card-full.component',
    'card/card-showcase.component',
    'card/card-sizes.component',
    'card/card-test.component',
    'card/card-without-body.component',
    'card/card-sizes-combinations.component',
    'card/card-actions.component',
    'card/card-appearances.component',
    'card/card-interactive.component',
    'chart/chart-showcase.component',
    'chart/chart-chartjs.component',
    'chart/chart-styled.component',
    'chat/chat-colors.component',
    'chat/chat-conversation-showcase.component',
    'chat/chat-floating.component',
    'chat/chat-drop.component',
    'chat/chat-message-types-showcase.component',
    'chat/chat-showcase.component',
    'chat/chat-sizes.component',
    'chat/chat-test.component',
    'chat/chat-custom-message.component',
    'chat/chat-template-title.component',
    'checkbox/checkbox-disabled.component',
    'checkbox/checkbox-showcase.component',
    'checkbox/checkbox-status.component',
    'checkbox/checkbox-test.component',
    'checkbox/checkbox-indeterminate.component',
    'checkbox/checkbox-sizes.component',
    'color-picker/color-picker-showcase.component',
    'color-picker/color-picker-sizes.component',
    'color-picker/color-picker-validation.component',
    'datepicker/datepicker-forms.component',
    'datepicker/datepicker-showcase.component',
    'datepicker/date-timepicker-showcase.component',
    'datepicker/date-timepicker-single-column.component',
    'datepicker/datepicker-validation.component',
    'datepicker/rangepicker-showcase.component',
    'datepicker/datepicker-filter.component',
    'datepicker/datepicker-picker-mode.component',
    'datepicker-with-format/date-timepicker-dynamic-inputs-showcase.component',
    'datepicker-with-format/datepicker-dynamic-inputs-showcase.component',
    'datepicker-with-format/rangepicker-dynamic-inputs-showcase.component',
    'dialog/dialog-auto-focus.component',
    'dialog/dialog-backdrop-click.component',
    'dialog/dialog-esc.component',
    'dialog/dialog-has-backdrop.component',
    'dialog/dialog-result.component',
    'dialog/dialog-scroll.component',
    'dialog/dialog-showcase.component',
    'dialog/dialog-template.component',
    'dialog/dialog-confirm.component',
    'dialog/dialog-position.component',
    'divider/divider-showcase.component',
    'file-drop/file-drop-multiple.component',
    'file-drop/file-drop-preview.component',
    'file-drop/file-drop-showcase.component',
    'file-drop/file-drop-sizes.component',
    'flip-card/flip-card-accents.component',
    'flip-card/flip-card-colors.component',
    'flip-card/flip-card-full.component',
    'flip-card/flip-card-showcase.component',
    'flip-card/flip-card-sizes.component',
    'form-field/form-field-showcase.component',
    'form-field/form-field-password.component',
    'form-field/form-field-input.component',
    'form-field/form-field-text.component',
    'icon/icon-showcase.component',
    'icon/icon-colors.component',
    'input/input-colors.component',
    'input/input-full-width.component',
    'input/input-shapes.component',
    'input/input-showcase.component',
    'input/input-sizes.component',
    'input/input-types.component',
    'input/input-form.component',
    'input/input-ghost.component',
    'input/input-number.component',
    'input/input-autosize.component',
    'input-group/input-group-showcase.component',
    'input-group/input-group-full-width.component',
    'list/simple-list-showcase.component',
    'list/users-list-showcase.component',
    'list/list-item-layout.component',
    'markdown/markdown-editor-showcase.component',
    'markdown/markdown-editor-status.component',
    'markdown/markdown-viewer-showcase.component',
    'markdown/markdown-renderer.component',
    'mask/mask-showcase.component',
    'mask/mask-validation.component',
    'media/video-showcase.component',
    'media/video-stream.component',
    'media/audio-showcase.component',
    'menu/menu-horizontal.component',
    'menu/menu-children.component',
    'menu/menu-showcase.component',
    'menu/menu-autocollapse.component',
    'menu/menu-link-params.component',
    'menu/menu-badge.component',
    'menu/menu-service.component',
    'overlay/overlay-showcase.component',
    'overlay/overlay-host.component',
    'page-indicator/page-indicator-showcase.component',
    'pagination/pagination-showcase.component',
    'pagination/pagination-tree-grid.component',
    'phone-input/phone-input-showcase.component',
    'phone-input/phone-input-sizes.component',
    'phone-input/phone-input-validation.component',
    'popover/popover-custom-component.component',
    'popover/popover-modes.component',
    'popover/popover-placements.component',
    'popover/popover-showcase.component',
    'popover/popover-template-ref.component',
    'popover/popover-noop.component',
    'popover/popover-dynamic.component',
    'popover/popover-dynamic-code.component',
    'progress-bar/progress-bar-interactive.component',
    'progress-bar/progress-bar-ring.component',
    'progress-bar/progress-bar-showcase.component',
    'progress-bar/progress-bar-size.component',
    'progress-bar/progress-bar-status.component',
    'progress-bar/progress-bar-value.component',
    'qr-code/qr-code-showcase.component',
    'qr-code/qr-code-download.component',
    'radio/radio-disabled.component',
    'radio/radio-showcase.component',
    'radio/radio-statuses.component',
    'radio/radio-disabled-group.component',
    'radio/radio-form.component',
    'radio/radio-sizes.component',
    'reveal-card/reveal-card-accents.component',
    'reveal-card/reveal-card-colors.component',
    'reveal-card/reveal-card-full.component',
    'reveal-card/reveal-card-showcase.component',
    'reveal-card/reveal-card-sizes.component',
    'select/select-clean.component',
    'select/select-disabled.component',
    'select/select-form.component',
    'select/select-groups.component',
    'select/select-hero.component',
    'select/select-label.component',
    'select/select-multiple.component',
    'select/select-filled.component',
    'select/select-placeholder.component',
    'select/select-shapes.component',
    'select/select-showcase.component',
    'select/select-sizes.component',
    'select/select-status.component',
    'select/select-interactive.component',
    'select/select-test.component',
    'select/select-compare-with.component',
    'select/select-icon.component',
    'select/select-nullable.component',
    'select/select-chips.component',
    'select/select-search.component',
    'select/select-all.component',
    'select/select-nested.component',
    'skeleton/skeleton-showcase.component',
    'slider/slider-showcase.component',
    'slider/slider-sizes.component',
    'slider/slider-open.component',
    'slider/slider-transform.component',
    'spinner/spinner-button.component',
    'spinner/spinner-card.component',
    'spinner/spinner-colors.component',
    'spinner/spinner-sizes.component',
    'spinner/spinner-tabs.component',
    'stepper/stepper-showcase.component',
    'stepper/stepper-test.component',
    'stepper/stepper-validation.component',
    'stepper/stepper-vertical.component',
    'stepper/stepper-disabled-step-nav.component',
    'stepper/stepper-linear.component',
    'stepper/stepper-step-change-event.component',
    'swatch/swatch-filter.component',
    'swatch/swatch-showcase.component',
    'swatch/swatch-sizes.component',
    'swatch/swatch-form.component',
    'table/table-showcase.component',
    'table/table-infinite.component',
    'table/table-server.component',
    'table/table-selection.component',
    'tabset/route-tabset-showcase.component',
    'tabset/tabset-badge.component',
    'tabset/tabset-icon.component',
    'tabset/tabset-showcase.component',
    'tabset/tabset-test.component/:tab',
    'tabset/tabset-width.component',
    'tabset/tabset-disabled.component',
    'tabset/tabset-template-title.component',
    'tag/tag-showcase.component',
    'tag/tag-appearance.component',
    'tag/tag-input.component',
    'tag/tag-list-sizes.component',
    'tag/tag-input-with-autocomplete.component',
    'tag/tag-status.component',
    'tag/tag-removable.component',
    'tag/tag-form.component',
    'timepicker/timepicker-showcase.component',
    'timepicker/timepicker-twelve-hours-format.component',
    'timepicker/timepicker-single-column.component',
    'timepicker/timepicker-with-seconds.component',
    'timepicker/timepicker-dynamic-inputs-showcase.component',
    'timepicker/timepicker-form-control.component',
    'timepicker/timepicker-ng-model.component',
    'timepicker/timepicker-validation.component',
    'toastr/toastr-destroy-by-click.component',
    'toastr/toastr-duration.component',
    'toastr/toastr-icon.component',
    'toastr/toastr-positions.component',
    'toastr/toastr-prevent-duplicates.component',
    'toastr/toastr-prevent-duplicates-behaviour.component',
    'toastr/toastr-showcase.component',
    'toastr/toastr-statuses.component',
    'toastr/toastr-limit.component',
    'toastr/toastr-actions.component',
    'toc/toc-showcase.component',
    'toggle/toggle-disabled.component',
    'toggle/toggle-showcase.component',
    'toggle/toggle-status.component',
    'toggle/toggle-test.component',
    'toggle/toggle-label-position.component',
    'toggle/toggle-form.component',
    'toggle/toggle-sizes.component',
    'tooltip/tooltip-colors.component',
    'tooltip/tooltip-placements.component',
    'tooltip/tooltip-showcase.component',
    'tooltip/tooltip-with-icon.component',
    'tooltip/tooltip-template.component',
    'tree-grid/tree-grid-showcase.component',
    'tree-grid/tree-grid-sortable.component',
    'tree-grid/tree-grid-filterable.component',
    'tree-grid/tree-grid-basic.component',
    'tree-grid/tree-grid-custom-icons.component',
    'tree-grid/tree-grid-disable-click-toggle.component',
    'tree-grid/tree-grid-custom-node-structure.component',
    'tree-grid/tree-grid-no-data.component',
    'tree-grid/tree-grid-variants.component',
    'user/user-showcase.component',
    'user/user-sizes.component',
    'user/user-avatar-settings.component',
    'user/user-hide-captions.component',
    'user/user-shape.component',
    'validation/validation-showcase.component',
    'validation/validation-messages.component',
    'validation/validation-template-driven.component',
    'validation/validation-signal-forms.component',
    'validation/validation-group.component',
    'window/template-window.component',
    'window/window-showcase.component',
    'window/windows-backdrop.component',
    'window/window-controls.component',
    'window/window-template-title.component',
    'window/window-result.component'
])

/**
 * One of them, by id. A prerendered page has its markup; the code of its folder's examples loads, and the markup is
 * hydrated, once it scrolls into view.
 */
@Component({
    selector: 'ngd-live-examples',
    host: { class: 'ngd-examples' },
    template: `
    @switch (folder()) {
      @case ('accordion') {
        @defer (hydrate on viewport) {
          <ngd-accordion-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('action') {
        @defer (hydrate on viewport) {
          <ngd-action-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('alert') {
        @defer (hydrate on viewport) {
          <ngd-alert-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('autocomplete') {
        @defer (hydrate on viewport) {
          <ngd-autocomplete-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('badge') {
        @defer (hydrate on viewport) {
          <ngd-badge-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('breadcrumbs') {
        @defer (hydrate on viewport) {
          <ngd-breadcrumbs-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('button') {
        @defer (hydrate on viewport) {
          <ngd-button-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('button-group') {
        @defer (hydrate on viewport) {
          <ngd-button-group-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('calendar') {
        @defer (hydrate on viewport) {
          <ngd-calendar-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('calendar-kit') {
        @defer (hydrate on viewport) {
          <ngd-calendar-kit-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('card') {
        @defer (hydrate on viewport) {
          <ngd-card-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('chart') {
        @defer (hydrate on viewport) {
          <ngd-chart-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('chat') {
        @defer (hydrate on viewport) {
          <ngd-chat-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('checkbox') {
        @defer (hydrate on viewport) {
          <ngd-checkbox-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('color-picker') {
        @defer (hydrate on viewport) {
          <ngd-color-picker-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('datepicker') {
        @defer (hydrate on viewport) {
          <ngd-datepicker-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('datepicker-with-format') {
        @defer (hydrate on viewport) {
          <ngd-datepicker-with-format-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('dialog') {
        @defer (hydrate on viewport) {
          <ngd-dialog-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('divider') {
        @defer (hydrate on viewport) {
          <ngd-divider-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('file-drop') {
        @defer (hydrate on viewport) {
          <ngd-file-drop-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('flip-card') {
        @defer (hydrate on viewport) {
          <ngd-flip-card-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('form-field') {
        @defer (hydrate on viewport) {
          <ngd-form-field-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('icon') {
        @defer (hydrate on viewport) {
          <ngd-icon-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('input') {
        @defer (hydrate on viewport) {
          <ngd-input-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('input-group') {
        @defer (hydrate on viewport) {
          <ngd-input-group-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('list') {
        @defer (hydrate on viewport) {
          <ngd-list-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('markdown') {
        @defer (hydrate on viewport) {
          <ngd-markdown-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('mask') {
        @defer (hydrate on viewport) {
          <ngd-mask-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('media') {
        @defer (hydrate on viewport) {
          <ngd-media-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('menu') {
        @defer (hydrate on viewport) {
          <ngd-menu-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('overlay') {
        @defer (hydrate on viewport) {
          <ngd-overlay-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('page-indicator') {
        @defer (hydrate on viewport) {
          <ngd-page-indicator-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('pagination') {
        @defer (hydrate on viewport) {
          <ngd-pagination-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('phone-input') {
        @defer (hydrate on viewport) {
          <ngd-phone-input-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('popover') {
        @defer (hydrate on viewport) {
          <ngd-popover-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('progress-bar') {
        @defer (hydrate on viewport) {
          <ngd-progress-bar-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('qr-code') {
        @defer (hydrate on viewport) {
          <ngd-qr-code-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('radio') {
        @defer (hydrate on viewport) {
          <ngd-radio-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('reveal-card') {
        @defer (hydrate on viewport) {
          <ngd-reveal-card-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('select') {
        @defer (hydrate on viewport) {
          <ngd-select-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('skeleton') {
        @defer (hydrate on viewport) {
          <ngd-skeleton-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('slider') {
        @defer (hydrate on viewport) {
          <ngd-slider-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('spinner') {
        @defer (hydrate on viewport) {
          <ngd-spinner-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('stepper') {
        @defer (hydrate on viewport) {
          <ngd-stepper-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('swatch') {
        @defer (hydrate on viewport) {
          <ngd-swatch-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('table') {
        @defer (hydrate on viewport) {
          <ngd-table-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('tabset') {
        @defer (hydrate on viewport) {
          <ngd-tabset-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('tag') {
        @defer (hydrate on viewport) {
          <ngd-tag-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('timepicker') {
        @defer (hydrate on viewport) {
          <ngd-timepicker-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('toastr') {
        @defer (hydrate on viewport) {
          <ngd-toastr-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('toc') {
        @defer (hydrate on viewport) {
          <ngd-toc-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('toggle') {
        @defer (hydrate on viewport) {
          <ngd-toggle-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('tooltip') {
        @defer (hydrate on viewport) {
          <ngd-tooltip-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('tree-grid') {
        @defer (hydrate on viewport) {
          <ngd-tree-grid-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('user') {
        @defer (hydrate on viewport) {
          <ngd-user-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('validation') {
        @defer (hydrate on viewport) {
          <ngd-validation-examples [id]="id()" [host]="host()" />
        }
      }
      @case ('window') {
        @defer (hydrate on viewport) {
          <ngd-window-examples [id]="id()" [host]="host()" />
        }
      }
    }
  `,
    imports: [
        NgdAccordionExamplesComponent,
        NgdActionExamplesComponent,
        NgdAlertExamplesComponent,
        NgdAutocompleteExamplesComponent,
        NgdBadgeExamplesComponent,
        NgdBreadcrumbsExamplesComponent,
        NgdButtonExamplesComponent,
        NgdButtonGroupExamplesComponent,
        NgdCalendarExamplesComponent,
        NgdCalendarKitExamplesComponent,
        NgdCardExamplesComponent,
        NgdChartExamplesComponent,
        NgdChatExamplesComponent,
        NgdCheckboxExamplesComponent,
        NgdColorPickerExamplesComponent,
        NgdDatepickerExamplesComponent,
        NgdDatepickerWithFormatExamplesComponent,
        NgdDialogExamplesComponent,
        NgdDividerExamplesComponent,
        NgdFileDropExamplesComponent,
        NgdFlipCardExamplesComponent,
        NgdFormFieldExamplesComponent,
        NgdIconExamplesComponent,
        NgdInputExamplesComponent,
        NgdInputGroupExamplesComponent,
        NgdListExamplesComponent,
        NgdMarkdownExamplesComponent,
        NgdMaskExamplesComponent,
        NgdMediaExamplesComponent,
        NgdMenuExamplesComponent,
        NgdOverlayExamplesComponent,
        NgdPageIndicatorExamplesComponent,
        NgdPaginationExamplesComponent,
        NgdPhoneInputExamplesComponent,
        NgdPopoverExamplesComponent,
        NgdProgressBarExamplesComponent,
        NgdQrCodeExamplesComponent,
        NgdRadioExamplesComponent,
        NgdRevealCardExamplesComponent,
        NgdSelectExamplesComponent,
        NgdSkeletonExamplesComponent,
        NgdSliderExamplesComponent,
        NgdSpinnerExamplesComponent,
        NgdStepperExamplesComponent,
        NgdSwatchExamplesComponent,
        NgdTableExamplesComponent,
        NgdTabsetExamplesComponent,
        NgdTagExamplesComponent,
        NgdTimepickerExamplesComponent,
        NgdToastrExamplesComponent,
        NgdTocExamplesComponent,
        NgdToggleExamplesComponent,
        NgdTooltipExamplesComponent,
        NgdTreeGridExamplesComponent,
        NgdUserExamplesComponent,
        NgdValidationExamplesComponent,
        NgdWindowExamplesComponent
    ]
})
export class NgdLiveExamplesComponent {
    readonly id = input.required<string>()
    /** Where the example's overlays, dialogs, windows and toasts show, so they take its theme. */
    readonly host = input.required<HTMLElement>()
    protected readonly folder = computed(() => this.id().split('/')[0])
}
