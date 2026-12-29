import{t as P$1}from"./chunk-BozQGdGd.js";import{t as q}from"./chunk-CATKhMyB.js";import{t as O}from"./chunk-qUR8_9W9.js";import{t as M}from"./chunk-BMHHMO3E.js";import{t as M$1}from"./chunk-DbJ4w70S.js";import"./chunk-CfADhl03.js";import{a as _e,n as Be}from"./chunk-DYFIFGcM.js";import"./chunk-ENj5DqGY.js";import"./chunk-XZoOBwFT.js";import{a as ce,t as K}from"./chunk-CVY-nHRg.js";import"./chunk-bcUTmv68.js";import"./chunk-CEIHCeWb.js";import"./chunk-DCieT2k7.js";import"./chunk-QfSqs4vC.js";import"./chunk-B_-neZwf.js";import"./chunk-C_k_DqhE.js";import"./chunk-Bb_cr59a.js";import"./chunk-BVuTp-8N.js";import"./chunk-Cr9yl_r9.js";import{n as kt,t as Q}from"./chunk-3qkw5Z3l.js";import"./chunk-DCr8IEQj.js";import"./chunk-CB9iAwWT.js";import"./chunk-D6qyS8gh.js";import"./chunk-BGayqx7o.js";import"./chunk-CSAK3-Cz.js";import"./chunk-NAhmTI2m.js";import"./chunk-C1R9wNKc.js";import"./chunk-Q62Yn5R7.js";import"./chunk-BdGnys-J.js";import"./chunk-DE2pP26b.js";import"./chunk-BcEt0ATf.js";import"./chunk-1rJy9g5G.js";import{Fr as Bs,Ga as gC,Gi as Rv,Ti as NS,_i as LN,do as jd,ji as Ov,jr as BS,po as kd,qr as Ea,so as iM,xi as MS,xo as mv,zo as u2}from"./main-E4ET6HKP.js";import"./chunk-BLjEHRGe.js";import"./chunk-CyETRFSX.js";import"./chunk-opf__dSM.js";import"./chunk-BnfDQ9ge.js";import"./chunk-0CX07utt.js";function A(n,o){n&1&&Ov(0,`nb-validation-showcase`)}function B(n,o){n&1&&Ov(0,`nb-validation-messages`)}function j(n,o){n&1&&Ov(0,`nb-validation-template-driven`)}function R(n,o){n&1&&Ov(0,`nb-validation-signal-forms`)}function W(n,o){n&1&&Ov(0,`nb-validation-group`)}function G(n,o){if(n&1&&(jd(0),MS(1,A,1,0,`nb-validation-showcase`)(2,B,1,0,`nb-validation-messages`)(3,j,1,0,`nb-validation-template-driven`)(4,R,1,0,`nb-validation-signal-forms`)(5,W,1,0,`nb-validation-group`),Ea()),n&2){let e,t=BS();gC(),NS((e=t.id())===`validation/validation-showcase.component`?1:e===`validation/validation-messages.component`?2:e===`validation/validation-template-driven.component`?3:e===`validation/validation-signal-forms.component`?4:e===`validation/validation-group.component`?5:-1)}}var c=class n{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-validation-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,t){e&1&&mv(0,G,6,1,`ng-container`,0),e&2&&Rv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,P$1,q,O,M,M$1],encapsulation:2})}};var P={type:`tabs`,name:`Validation`,slag:`forms_validation`,description:"## NbValidationErrorsComponent\n\nShows the errors of a control with `nbValidation` once they should show, and describes the control with them\n(`aria-describedby`). New errors are announced to screen readers.",tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var T=[{kind:`component`,name:`NbValidationErrorsComponent`,selector:`nb-validation-errors`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`validation-errors-text-color`,description:``,value:`#ff3d71`,parent:`text-danger-color`},{name:`validation-errors-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-caption-font-family`},{name:`validation-errors-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`validation-errors-text-font-weight`,description:``,value:`400`,parent:`text-caption-font-weight`},{name:`validation-errors-text-line-height`,description:``,value:`1rem`,parent:`text-caption-line-height`},{name:`validation-errors-margin`,description:``,value:`0.25rem 0 0`},{name:`validation-helper-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`validation-helper-margin`,description:``,value:`0.25rem 0 0`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`validation/validation-showcase.component`,files:[`validation/validation-showcase.component.ts`,`validation/validation-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Messages`,id:`validation/validation-messages.component`,files:[`validation/validation-messages.component.ts`,`validation/validation-messages.component.html`]}},{type:`stacked-example`,content:{name:`Template-driven forms`,id:`validation/validation-template-driven.component`,files:[`validation/validation-template-driven.component.ts`,`validation/validation-template-driven.component.html`]}},{type:`stacked-example`,content:{name:`Signal forms`,id:`validation/validation-signal-forms.component`,files:[`validation/validation-signal-forms.component.ts`,`validation/validation-signal-forms.component.html`]}},{type:`stacked-example`,content:{name:`Group errors and triggers`,id:`validation/validation-group.component`,files:[`validation/validation-group.component.ts`,`validation/validation-group.component.html`]}}],props:[{name:`for`,shortDescription:"The control to show the errors of: the `nbValidation` directive on it.",kind:`input`,type:`NbValidationDirective`,isStatic:!1,required:!0}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbValidationErrorsComponent`],isStatic:!1,params:[]},{name:`closed`,isDocsPrivate:!1,shortDescription:`An error went: it closes, then it's removed.`,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`AnimationCallbackEvent`,shortDescription:``,description:``},{name:`kind`,type:`string`,shortDescription:``,description:``}]},{name:`opened`,isDocsPrivate:!1,shortDescription:`An error came in: it opens from nothing, or, when the error of its kind is still closing, from where that one is,
which it replaces, so a change back doesn't jump.`,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`AnimationCallbackEvent`,shortDescription:``,description:``},{name:`kind`,type:`string`,shortDescription:``,description:``}]}],slag:`nbvalidationerrorscomponent`,overview:[{type:`text`,content:[{source:"## NbValidationErrorsComponent\n\nShows the errors of a control with `nbValidation` once they should show, and describes the control with them\n(`aria-describedby`). New errors are announced to screen readers.",title:`NbValidationErrorsComponent`,fragment:`nbvalidationerrorscomponent`}]},{type:`text`,content:[{source:'```html\n<input nbInput formControlName="password" nbValidation #password="nbValidation" />\n<nb-validation-errors [for]="password" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`validation/validation-showcase.component`,files:[`validation/validation-showcase.component.ts`,`validation/validation-showcase.component.html`]}},{type:`text`,content:[{source:"`nbLabel` labels the field, and marks it while it's required, see `NbLabelComponent`:\n\n```html\n<label nbLabel [for]=\"password\">Password</label>\n```\n\nIts content is the field's helper text, which shows while the field shows no errors and gives way to them; it\ndescribes the field too, and can have markup such as links. Errors and the helper text open and close smoothly as\nthey change, whatever their content and length, unless the user prefers reduced motion:\n\n```html\n<nb-validation-errors [for]=\"password\">At least 8 characters.</nb-validation-errors>\n```\n\nIt shows one error of each kind. Each takes its message from, in order: a `nbValidationError` template for its\nkind, the message a signal forms rule gave, the messages set with `provideNbValidation`, the texts set with\n`provideNbTexts({ validation })`, and the message the error's value carries, e.g.\n`{ iban: { message: 'Enter a valid IBAN' } }`. Lyra has English messages for Angular's built-in validators and its\nown controls; provide your own to translate them or to add messages for custom validators. Lyra's controls put the\nsame message in their errors' values, `{ kind, message, …data }`.",title:`nbLabel labels`,fragment:`nblabel-labels`}]},{type:`stacked-example`,content:{name:`Messages`,id:`validation/validation-messages.component`,files:[`validation/validation-messages.component.ts`,`validation/validation-messages.component.html`]}},{type:`text`,content:[{source:"To show errors your own way, the `nbValidationErrors` pipe lists a control's errors the same for all forms, also\nthe ones signal forms wrap, and `nbValidationMessage` gives an error's message as above; in code,\n`toNbValidationErrors()` and `injectNbValidationMessage()` do the same:\n\n```html\n@for (error of field().errors() | nbValidationErrors; track error.kind) {\n  <mat-error>{{ error | nbValidationMessage }}</mat-error>\n}\n```\n\nThe same works with template-driven and signal forms:",title:`To show`,fragment:`to-show`}]},{type:`stacked-example`,content:{name:`Template-driven forms`,id:`validation/validation-template-driven.component`,files:[`validation/validation-template-driven.component.ts`,`validation/validation-template-driven.component.html`]}},{type:`stacked-example`,content:{name:`Signal forms`,id:`validation/validation-signal-forms.component`,files:[`validation/validation-signal-forms.component.ts`,`validation/validation-signal-forms.component.html`]}},{type:`text`,content:[{source:"Errors of the form group, such as a password confirmation mismatch, show on a control listed with\n`nbValidationGroupErrors`. `nbValidationTrigger` sets when errors show, and `nbValidationSuccess` marks valid\nchanged controls with the `success` status:",title:`Errors of`,fragment:`errors-of`}]},{type:`stacked-example`,content:{name:`Group errors and triggers`,id:`validation/validation-group.component`,files:[`validation/validation-group.component.ts`,`validation/validation-group.component.html`]}}]},{kind:`directive`,name:`NbValidationDirective`,selector:`[nbValidation]`,module:`@liquid-js/lyr-core`,playground:[{markup:`<div>
  <label nbLabel [for]="email">Email</label>
  <input nbInput type="email" placeholder="name@example.com" ngModel required email nbValidation #email="nbValidation" />
  <nb-validation-errors [for]="email" />
</div>`}],description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`describedBy`,shortDescription:"The control's own `aria-describedby` and the ids of its `nb-validation-errors`.",kind:`property`,type:`Signal<string | null>`,isStatic:!1,required:null},{name:`element`,shortDescription:"The control's element, which `nbLabel` labels.",kind:`property`,type:`HTMLElement`,isStatic:!1,required:null},{name:`errors`,shortDescription:`The control's current errors, shown or not.`,kind:`property`,type:`Signal<NbValidationError[]>`,isStatic:!1,required:null},{name:`nbValidationGroupErrors`,shortDescription:`Error kinds of the parent form group that belong to this control, e.g. a password confirmation mismatch.
The control shows them as its own errors.`,kind:`input`,type:`string[]`,isStatic:!1,required:null,property:`groupErrors`},{name:`labelledBy`,shortDescription:"The control's own `aria-labelledby` and the ids of the `nbLabel`s of a control that a `<label for>` can't label.",kind:`property`,type:`Signal<string | null>`,isStatic:!1,required:null},{name:`required`,shortDescription:"Whether the control is required: a signal forms field's `required`, or a control whose validators find an empty\nvalue missing, e.g. with `Validators.required` or the `required` attribute.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`showErrors`,shortDescription:`Whether the control has errors and its trigger has happened.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`status`,shortDescription:"The status the control shows: `danger` with errors shown, `success` when enabled and the control is valid and\nchanged, otherwise `undefined` so the control keeps its own.",kind:`property`,type:`Signal<NbComponentStatus | undefined>`,isStatic:!1,required:null},{name:`nbValidationSuccess`,shortDescription:"Whether a valid control the user changed gets the `success` status. Defaults to the `provideNbValidation` option,\n`false` unless set.",kind:`input`,type:`boolean | undefined`,isStatic:!1,required:null,control:{kind:`boolean`},property:`success`},{name:`nbValidationTrigger`,shortDescription:"When the control shows its errors: `dirty`, `touched` or `submitted`. Defaults to the `provideNbValidation`\noption, `touched` unless set, also when bound to `undefined`.",kind:`input`,type:`NbValidationTrigger`,isStatic:!1,required:null,control:{kind:`select`,options:[`dirty`,`touched`,`submitted`]},property:`trigger`}],methods:[{name:`addDescription`,isDocsPrivate:!1,shortDescription:"Adds an element describing the control, such as its `nb-validation-errors`, to `aria-describedby`.",description:``,type:[`void`],isStatic:!1,params:[{name:`id`,type:`string`,shortDescription:``,description:``}]},{name:`addLabel`,isDocsPrivate:!1,shortDescription:"Adds a label of the control, such as an `nbLabel`, to `aria-labelledby`.",description:``,type:[`void`],isStatic:!1,params:[{name:`id`,type:`string`,shortDescription:``,description:``}]},{name:`delegateAria`,isDocsPrivate:!1,shortDescription:"For controls whose focusable element is inside them: they bind `ariaInvalid()`, `describedBy()`, `labelledBy()`\nand `ariaRequired()` to that element, and the host element no longer gets them. `focus` focuses that element, for\none that isn't the first focusable element in the control, e.g. an editor's text after its toolbar.",description:``,type:[`void`],isStatic:!1,params:[{name:`focus`,type:`() => void`,shortDescription:``,description:``}]},{name:`focus`,isDocsPrivate:!1,shortDescription:`Focuses the control, or the field inside it, e.g. when its label is clicked.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngAfterContentInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`removeDescription`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`id`,type:`string`,shortDescription:``,description:``}]},{name:`removeLabel`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`id`,type:`string`,shortDescription:``,description:``}]}],slag:`nbvalidationdirective`,overview:[{type:`text`,content:[{source:"## NbValidationDirective\n\nShows the validation state of a form control: sets the control's status, `aria-invalid`, and `aria-describedby`\npointing at its `nb-validation-errors`.",title:`NbValidationDirective`,fragment:`nbvalidationdirective`}]},{type:`text`,content:[{source:'Add `nbValidation` next to `formControlName`, `formControl`, `ngModel` or a signal forms `formField`:\n\n```html\n<input nbInput formControlName="email" nbValidation #email="nbValidation" />\n<nb-validation-errors [for]="email" />\n```\n\nWhile the control shows errors its status is `danger`, and with `nbValidationSuccess` a valid control the user\nchanged is `success`; otherwise the control keeps its own `status`. Lyra\'s controls use it: `nbInput`, `nb-select`,\n`nb-checkbox`, `nb-toggle`, `nb-radio-group`, `nb-slider`, `nb-file-drop`, `nb-tag-list`, the pickers\' inputs and\nthe extras\' fields. Custom controls can inject `NbValidationDirective` from their host element and read\n`status()`.\n\nErrors show once the control is touched or its form submitted; set `nbValidationTrigger` or the app-wide\n`provideNbValidation({ trigger })` to show them sooner (`dirty`) or later (`submitted`).',title:`Add nbValidation`,fragment:`add-nbvalidation`}]}]},{kind:`component`,name:`NbLabelComponent`,selector:`label[nbLabel]`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`label-required-text-color`,description:``,value:`#ff3d71`,parent:`text-danger-color`},{name:`label-margin`,description:``,value:`0 0 0.25rem`}]}],liveExamples:[],props:[{name:`for`,shortDescription:"The control it labels: its `nbValidation` directive.",kind:`input`,type:`NbValidationDirective`,isStatic:!1,required:!0,property:`target`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbLabelComponent`],isStatic:!1,params:[]},{name:`onClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`MouseEvent`,shortDescription:``,description:``}]}],slag:`nblabelcomponent`,overview:[{type:`text`,content:[{source:`## NbLabelComponent

Labels a control with \`nbValidation\`, styled as Lyra's labels, and marks it when it's required:`,title:`NbLabelComponent`,fragment:`nblabelcomponent`}]},{type:`text`,content:[{source:'```html\n<label nbLabel [for]="email">Email</label>\n<input nbInput formControlName="email" nbValidation #email="nbValidation" />\n<nb-validation-errors [for]="email" />\n```\n\n`for` takes the control\'s `nbValidation`, not an id (`for="email"` is a type error): through it the label reaches a\nfield inside a control, such as `nb-select`\'s, and knows when the control is required. `nbValidation` needs no\nvalidators, and works outside a form too, e.g. on a select bound to a signal,\n`<nb-select nbValidation #teamField="nbValidation" [selected]="team()">`. A native field labelled by its id, without\n`nbValidation`, takes a plain label in the same text style, `<label class="label" for="email">`, laid out by the\nform\'s own CSS and with no required marker.\n\nIt labels a native field with `for`, giving the field an id when it has none, and a control whose field is inside\nit, such as `nb-select`, with `aria-labelledby`; clicking the label focuses the field either way. A required\ncontrol, in any kind of form, gets a `*` after the label, which assistive technologies skip, as the field is\n`aria-required`; `provideNbValidation({ requiredMarker: false })` leaves it out.\n\nIt sits above its control, `label-margin` from it, as the control\'s errors are `validation-errors-margin` below it.\n`nb-form-layout` can put labels beside their controls, in a column of their own; elsewhere, a label beside its\ncontrol is the form\'s own CSS, `display: inline` or a grid. Its text is the theme\'s label style, `text-label-*`, in\n`text-label-color`.',title:`html Email`,fragment:`html-email`}]}]},{kind:`directive`,name:`NbValidationErrorDirective`,selector:`ng-template[nbValidationError]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbValidationError`,shortDescription:`The error kind this message is for.`,kind:`input`,type:`string`,isStatic:!1,required:!0,control:{kind:`text`},property:`kind`}],methods:[{name:`ngTemplateContextGuard`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`_ctx is { $implicit: NbValidationError }`],isStatic:!0,params:[{name:`_dir`,type:`NbValidationErrorDirective`,shortDescription:``,description:``},{name:`_ctx`,type:`unknown`,shortDescription:``,description:``}]}],slag:`nbvalidationerrordirective`,overview:[{type:`text`,content:[{source:`## NbValidationErrorDirective

A message for one error kind of a \`nb-validation-errors\`, in place of the app-wide one.
The template gets the error as its context, and \`error | nbValidationMessage\` gives the message it replaces. Its
text lays out by the page's direction, unless you mark it with \`dir="auto"\`, as Lyra's own messages are.`,title:`NbValidationErrorDirective`,fragment:`nbvalidationerrordirective`}]},{type:`text`,content:[{source:"The kinds are the validators' names, e.g. Angular's `required` or `minlength`, and Lyra's controls': the datepicker's\n`nbDatepickerParse`, `nbDatepickerMin`, `nbDatepickerMax` and `nbDatepickerFilter`, the timepicker's\n`nbTimepickerParse`, `nbTimepickerMin` and `nbTimepickerMax`, the number input's `nbNumberInputParse` and a range\nslider's `nbSliderOrder`.\n\n```html\n<ng-template nbValidationError=\"minlength\" let-error>\n  At least {{ requiredLength(error) }} characters, please\n</ng-template>\n```\n\n```ts\nprotected readonly requiredLength = (error: NbValidationError) => nbValidationParam(error, 'requiredLength');\n```",title:`The kinds`,fragment:`the-kinds`}]}]},{kind:`class`,name:`NbValidationErrorsPipe`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`transform`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbValidationError[]`],isStatic:!1,params:[{name:`errors`,type:`ValidationErrors | ReadonlyArray<NbSignalError> | null`,shortDescription:``,description:``}]}],slag:`nbvalidationerrorspipe`,overview:[{type:`text`,content:[{source:"## NbValidationErrorsPipe\n\nLists a control's errors, the same for all forms: `control.errors | nbValidationErrors` or\n`field().errors() | nbValidationErrors`; see `toNbValidationErrors`.",title:`NbValidationErrorsPipe`,fragment:`nbvalidationerrorspipe`}]}]},{kind:`class`,name:`NbValidationMessagePipe`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`transform`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`string`],isStatic:!1,params:[{name:`error`,type:`NbValidationError | null`,shortDescription:``,description:``}]}],slag:`nbvalidationmessagepipe`,overview:[{type:`text`,content:[{source:"## NbValidationMessagePipe\n\nGives an error's message, as `nb-validation-errors` shows it: `error | nbValidationMessage`, for an error from\n`nbValidationErrors` or `nbValidation`'s `errors()`; see `injectNbValidationMessage`. It follows the texts when the\napp changes them.",title:`NbValidationMessagePipe`,fragment:`nbvalidationmessagepipe`}]}]}];var F={"validation/validation-showcase.component.ts":`import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbLabelComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-showcase',
    templateUrl: './validation-showcase.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbSelectComponent,
        NbOptionComponent,
        NbCheckboxComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbLabelComponent
    ]
})
export class ValidationShowcaseComponent {
    readonly form = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(8)]),
        plan: new FormControl('', Validators.required),
        terms: new FormControl(false, Validators.requiredTrue)
    })
}
`,"validation/validation-showcase.component.html":`<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="form.markAllAsTouched()">
            <div class="field">
                <label nbLabel
                    [for]="email">Email</label>
                <input nbInput
                    fullWidth
                    type="email"
                    formControlName="email"
                    nbValidation
                    #email="nbValidation" />
                <nb-validation-errors [for]="email">We'll send the receipt to this address.</nb-validation-errors>
            </div>

            <div class="field">
                <label nbLabel
                    [for]="password">Password</label>
                <input nbInput
                    fullWidth
                    type="password"
                    formControlName="password"
                    nbValidation
                    #password="nbValidation" />
                <nb-validation-errors [for]="password">At least 8 characters.</nb-validation-errors>
            </div>

            <div class="field">
                <label nbLabel
                    [for]="plan">Plan</label>
                <nb-select fullWidth
                    placeholder="Choose a plan"
                    formControlName="plan"
                    nbValidation
                    #plan="nbValidation">
                    <nb-option value="free">Free</nb-option>
                    <nb-option value="team">Team</nb-option>
                </nb-select>
                <nb-validation-errors [for]="plan" />
            </div>

            <div class="field">
                <nb-checkbox formControlName="terms"
                    nbValidation
                    #terms="nbValidation">I accept the terms</nb-checkbox>
                <nb-validation-errors [for]="terms" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Sign up</button>
        </form>
    </nb-card-body>
</nb-card>
`,"validation/validation-messages.component.ts":`import { Component } from '@angular/core'
import { AbstractControl, FormControl, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationError,
    nbValidationParam,
    provideNbValidation,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbValidationErrorDirective
} from '@liquid-js/lyr-core'

const reserved = ['admin', 'root']

function notReserved(control: AbstractControl): ValidationErrors | null {
    return reserved.includes(control.value) ? { reserved: { name: control.value } } : null
}

@Component({
    selector: 'nb-validation-messages',
    templateUrl: './validation-messages.component.html',
    styleUrls: ['./validation-example.scss'],
    // Usually provided once for the application; here only for this example.
    providers: [
        provideNbValidation({
            messages: {
                required: 'Please fill this in',
                reserved: (error) => \`"\${String(nbValidationParam(error, 'name'))}" is reserved\`
            }
        })
    ],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbValidationDirective, NbValidationErrorsComponent, NbValidationErrorDirective]
})
export class ValidationMessagesComponent {
    readonly username = new FormControl('admin', [Validators.required, Validators.minLength(3), notReserved])

    protected lengthMessage(error: NbValidationError) {
        const actual = String(nbValidationParam(error, 'actualLength'))
        const required = String(nbValidationParam(error, 'requiredLength'))
        return \`\${actual} of at least \${required} characters\`
    }

    constructor() {
        this.username.markAsTouched()
    }
}
`,"validation/validation-messages.component.html":`<nb-card>
    <nb-card-body>
        <div class="field">
            <label class="label"
                for="validation-username">Username</label>
            <input nbInput
                fullWidth
                id="validation-username"
                [formControl]="username"
                nbValidation
                #validation="nbValidation" />
            <nb-validation-errors [for]="validation">
                <ng-template nbValidationError="minlength"
                    let-error>
                    {{ lengthMessage(error) }}
                </ng-template>
            </nb-validation-errors>
        </div>
    </nb-card-body>
</nb-card>
`,"validation/validation-template-driven.component.ts":`import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-template-driven',
    templateUrl: './validation-template-driven.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [FormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbButtonComponent, NbValidationDirective, NbValidationErrorsComponent]
})
export class ValidationTemplateDrivenComponent {
    name = ''
    email = ''
}
`,"validation/validation-template-driven.component.html":`<nb-card>
    <nb-card-body>
        <form>
            <div class="field">
                <label class="label"
                    for="validation-td-name">Name</label>
                <input nbInput
                    fullWidth
                    id="validation-td-name"
                    name="name"
                    [(ngModel)]="name"
                    required
                    nbValidation
                    #nameValidation="nbValidation" />
                <nb-validation-errors [for]="nameValidation" />
            </div>

            <div class="field">
                <label class="label"
                    for="validation-td-email">Email</label>
                <input nbInput
                    fullWidth
                    id="validation-td-email"
                    name="email"
                    type="email"
                    [(ngModel)]="email"
                    required
                    email
                    nbValidation
                    #emailValidation="nbValidation" />
                <nb-validation-errors [for]="emailValidation" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Save</button>
        </form>
    </nb-card-body>
</nb-card>
`,"validation/validation-signal-forms.component.ts":`import { Component, signal } from '@angular/core'
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-validation-signal-forms',
    templateUrl: './validation-signal-forms.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [
        FormField,
        FormRoot,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class ValidationSignalFormsComponent {
    readonly model = signal({ name: '', email: '' })
    readonly form = form(this.model, (path) => {
        required(path.name, { message: 'Tell us what to call you' })
        required(path.email)
        email(path.email)
    }, {
    // Submitting marks every field touched, so their errors show.
        submission: { action: async () => undefined }
    })
}
`,"validation/validation-signal-forms.component.html":`<nb-card>
    <nb-card-body>
        <form [formRoot]="form">
            <div class="field">
                <label class="label"
                    for="validation-sf-name">Name</label>
                <input nbInput
                    fullWidth
                    id="validation-sf-name"
                    [formField]="form.name"
                    nbValidation
                    #nameValidation="nbValidation" />
                <nb-validation-errors [for]="nameValidation" />
            </div>

            <div class="field">
                <label class="label"
                    for="validation-sf-email">Email</label>
                <input nbInput
                    fullWidth
                    id="validation-sf-email"
                    type="email"
                    [formField]="form.email"
                    nbValidation
                    #emailValidation="nbValidation" />
                <nb-validation-errors [for]="emailValidation" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Save</button>
        </form>
    </nb-card-body>
</nb-card>
`,"validation/validation-group.component.ts":`import { Component } from '@angular/core'
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent,
    NbValidationErrorDirective
} from '@liquid-js/lyr-core'

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
    const { password, confirm } = group.value
    return password && confirm && password !== confirm ? { mismatch: true } : null
}

@Component({
    selector: 'nb-validation-group',
    templateUrl: './validation-group.component.html',
    styleUrls: ['./validation-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbValidationDirective, NbValidationErrorsComponent, NbValidationErrorDirective]
})
export class ValidationGroupComponent {
    readonly form = new FormGroup(
        {
            password: new FormControl('', [Validators.required, Validators.minLength(8)]),
            confirm: new FormControl('', Validators.required)
        },
        { validators: passwordsMatch }
    )
}
`,"validation/validation-group.component.html":`<nb-card>
    <nb-card-body [formGroup]="form">
        <div class="field">
            <label class="label"
                for="validation-new-password">New password</label>
            <input nbInput
                fullWidth
                id="validation-new-password"
                type="password"
                formControlName="password"
                nbValidation
                nbValidationTrigger="dirty"
                nbValidationSuccess
                #password="nbValidation" />
            <nb-validation-errors [for]="password" />
        </div>

        <div class="field">
            <label class="label"
                for="validation-confirm-password">Repeat the password</label>
            <input nbInput
                fullWidth
                id="validation-confirm-password"
                type="password"
                formControlName="confirm"
                nbValidation
                nbValidationSuccess
                [nbValidationGroupErrors]="['mismatch']"
                #confirm="nbValidation" />
            <nb-validation-errors [for]="confirm">
                <ng-template nbValidationError="mismatch">The passwords don't match</ng-template>
            </nb-validation-errors>
        </div>
    </nb-card-body>
</nb-card>
`};function U(n,o){if(n&1&&Ov(0,`ngd-validation-examples`,3),n&2){let e=BS(),t=e.$implicit,M=e.host;Rv(`id`,t)(`host`,M)}}function $(n,o){if(n&1&&MS(0,U,1,2,`ngd-validation-examples`,3),n&2){let t=o.$implicit;NS(t.split(`/`)[0]===`validation`?0:-1)}}var h=class n{constructor(){this.frame=P;this.components=T;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-components-forms-validation-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(F)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(mv(0,$,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),e&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,c],encapsulation:2})}};export{h as default};