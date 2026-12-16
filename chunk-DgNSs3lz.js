import{t as g}from"./chunk-CLDy-h-l.js";import{t as A}from"./chunk-GMHL7Ksq.js";import"./chunk-cThNNGDH.js";import"./chunk-DIT8Xtfj.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-Cu6roAEd.js";import"./chunk-XgZ26Oxp.js";import"./chunk-D0ogMWiU.js";import"./chunk-CcsaaL_b.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function T(e,a){e&1&&bv(0,`nb-mask-showcase`)}function q(e,a){e&1&&bv(0,`nb-mask-validation`)}function O(e,a){if(e&1&&(Fd(0),hS(1,T,1,0,`nb-mask-showcase`)(2,q,1,0,`nb-mask-validation`),Ia()),e&2){let n,t=SS();iC(),mS((n=t.id())===`mask/mask-showcase.component`?1:n===`mask/mask-validation.component`?2:-1)}}var c=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-mask-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,O,3,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,g,A],encapsulation:2})}};var V={type:`tabs`,name:`Input Mask`,slag:`components_input-mask`,description:`## NbMaskDirective

Formats what the user types in a field with a mask, e.g. a phone number or a card number:`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var E=[{kind:`directive`,name:`NbMaskDirective`,selector:`input[nbMask]`,module:`@liquid-js/lyr-extras/mask`,playground:[{markup:`<input nbInput nbMask />`}],description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`mask/mask-showcase.component`,files:[`mask/mask-showcase.component.ts`,`mask/mask-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Validation`,id:`mask/mask-validation.component`,files:[`mask/mask-validation.component.ts`,`mask/mask-validation.component.html`]}}],props:[{name:`completed`,shortDescription:`Whether the text fills the mask.`,kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null},{name:`nbMask`,isDocsPrivate:!1,shortDescription:"The mask, e.g. `(###) ###-####`, a list of masks, or a function that gives the mask for what's typed.",kind:`input`,type:`MaskType`,isStatic:!1,required:!0,control:{kind:`text`},property:`mask`,sample:`(###) ###-####`},{name:`nbMaskOptions`,shortDescription:"maska's other options, e.g. `{ eager: true }`.",kind:`input`,type:`NbMaskOptions`,isStatic:!1,required:null,property:`options`},{name:`nbMaskValue`,shortDescription:"The form value: `unmasked` (default), what was typed, or `masked`, the text as shown.",kind:`input`,type:`NbMaskValue`,isStatic:!1,required:null,control:{kind:`select`,options:[`unmasked`,`masked`]},default:`unmasked`,property:`valueType`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbMaskDirective`],isStatic:!1,params:[]},{name:`onTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`registerOnChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`(value: string) => void`,shortDescription:``,description:``}]},{name:`registerOnTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`registerOnValidatorChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`setDisabledState`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`disabled`,type:`boolean`,shortDescription:``,description:``}]},{name:`validate`,isDocsPrivate:!1,shortDescription:`The parse error of text that doesn't fill the mask.`,description:``,type:[`ValidationErrors | null`],isStatic:!1,params:[]},{name:`writeValue`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`value`,type:`string | number | null`,shortDescription:``,description:``}]}],slag:`nbmaskdirective`,overview:[{type:`text`,content:[{source:`## NbMaskDirective

Formats what the user types in a field with a mask, e.g. a phone number or a card number:`,title:`NbMaskDirective`,fragment:`nbmaskdirective`}]},{type:`text`,content:[{source:'```html\n<input nbInput type="tel" [nbMask]="\'(###) ###-####\'" formControlName="phone" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`mask/mask-showcase.component`,files:[`mask/mask-showcase.component.ts`,`mask/mask-showcase.component.html`]}},{type:`text`,content:[{source:"### Installation\n\nIt formats with [`maska`](https://www.npmjs.com/package/maska); install it and import `NbMaskDirective` from\n`@liquid-js/lyr-extras/mask`.\n\n```sh\nnpm install maska\n```\n\n### Usage\n\nIn the mask, `#` is a digit, `@` a letter and `*` either; other characters are shown as they are. A list of masks\npicks the one that fits the length of what's typed, e.g. `['#### ####', '#### #### ####']`, and a function gives\nthe mask for what's typed. `nbMaskOptions` takes maska's other options, e.g. `eager` to show the mask's next\ncharacters before they're typed, `tokens` of your own, or `number` for numbers in the app's format.\n\nThe form value is what the user typed, without the mask's characters, e.g. `2015550123`, or with\n`nbMaskValue=\"masked\"`, the text as shown, `(201) 555-0123`. While the text doesn't fill the mask, the value stays\nthe last complete one, or empty, and the field has the `nbMask` parse error, `{ kind, message }`, as Angular's\ncontrols report text they can't parse; an empty field passes. It works with `formControl`, `formControlName`,\n`ngModel` and signal forms' `[formField]`.",title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Validation`,id:`mask/mask-validation.component`,files:[`mask/mask-validation.component.ts`,`mask/mask-validation.component.html`]}},{type:`text`,content:[{source:`It works on text, search, URL, phone and password inputs.`,title:`It works`,fragment:`it-works`}]}]}];var I={"mask/mask-showcase.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbInputDirective } from '@liquid-js/lyr-core'
import { NbMaskDirective, NbMaskOptions } from '@liquid-js/lyr-extras/mask'

@Component({
    selector: 'nb-mask-showcase',
    templateUrl: './mask-showcase.component.html',
    styleUrls: ['./mask-example.scss'],
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbInputDirective, NbMaskDirective]
})
export class MaskShowcaseComponent {
    readonly phone = new FormControl('2015550123')
    readonly date = new FormControl('')
    readonly zip = new FormControl('')
    readonly amount = new FormControl('')

    // The next characters of the mask show before they're typed.
    readonly eager: NbMaskOptions = { eager: true }
    // Numbers with two decimals, grouped in thousands.
    readonly money: NbMaskOptions = { number: { locale: 'en-US', fraction: 2 } }
}
`,"mask/mask-showcase.component.html":`<nb-card>
    <nb-card-body>
        <div class="field">
            <label class="label"
                for="mask-phone">Phone</label>
            <input nbInput
                fullWidth
                id="mask-phone"
                type="tel"
                nbMask="(###) ###-####"
                [formControl]="phone" />
            <p class="value">Value: <code>{{ phone.value }}</code></p>
        </div>

        <div class="field">
            <label class="label"
                for="mask-date">Date (MM/DD/YYYY)</label>
            <input nbInput
                fullWidth
                id="mask-date"
                nbMask="##/##/####"
                nbMaskValue="masked"
                [nbMaskOptions]="eager"
                [formControl]="date" />
            <p class="value">Value: <code>{{ date.value }}</code></p>
        </div>

        <div class="field">
            <label class="label"
                for="mask-zip">ZIP code</label>
            <input nbInput
                fullWidth
                id="mask-zip"
                [nbMask]="['#####', '#####-####']"
                [formControl]="zip" />
            <p class="value">Value: <code>{{ zip.value }}</code></p>
        </div>

        <div class="field">
            <label class="label"
                for="mask-amount">Amount</label>
            <input nbInput
                fullWidth
                id="mask-amount"
                [nbMask]="null"
                [nbMaskOptions]="money"
                [formControl]="amount" />
            <p class="value">Value: <code>{{ amount.value }}</code></p>
        </div>
    </nb-card-body>
</nb-card>
`,"mask/mask-validation.component.ts":`import { JsonPipe } from '@angular/common'
import { Component, signal } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'
import { NbMaskDirective } from '@liquid-js/lyr-extras/mask'

@Component({
    selector: 'nb-mask-validation',
    templateUrl: './mask-validation.component.html',
    styleUrls: ['./mask-example.scss'],
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbMaskDirective
    ]
})
export class MaskValidationComponent {
    readonly form = new FormGroup({
        name: new FormControl('', Validators.required),
        card: new FormControl('', Validators.required),
        expiry: new FormControl('', Validators.required),
        code: new FormControl('', Validators.required)
    })

    /** The values, once the form is sent without errors. */
    readonly saved = signal<object | undefined>(undefined)

    save() {
        this.form.markAllAsTouched()
        this.saved.set(this.form.valid ? this.form.getRawValue() : undefined)
    }
}
`,"mask/mask-validation.component.html":`<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="save()">
            <div class="field">
                <label class="label"
                    for="mask-name">Name on the card</label>
                <input nbInput
                    fullWidth
                    id="mask-name"
                    autocomplete="cc-name"
                    formControlName="name"
                    nbValidation
                    #name="nbValidation" />
                <nb-validation-errors [for]="name" />
            </div>

            <div class="field">
                <label class="label"
                    for="mask-card">Card number</label>
                <input nbInput
                    fullWidth
                    id="mask-card"
                    inputmode="numeric"
                    autocomplete="cc-number"
                    nbMask="#### #### #### ####"
                    formControlName="card"
                    nbValidation
                    #card="nbValidation" />
                <nb-validation-errors [for]="card" />
            </div>

            <div class="field">
                <label class="label"
                    for="mask-expiry">Expiry date (MM/YY)</label>
                <input nbInput
                    fullWidth
                    id="mask-expiry"
                    inputmode="numeric"
                    autocomplete="cc-exp"
                    nbMask="##/##"
                    nbMaskValue="masked"
                    formControlName="expiry"
                    nbValidation
                    #expiry="nbValidation" />
                <nb-validation-errors [for]="expiry" />
            </div>

            <div class="field">
                <label class="label"
                    for="mask-code">Security code</label>
                <input nbInput
                    fullWidth
                    id="mask-code"
                    inputmode="numeric"
                    autocomplete="cc-csc"
                    nbMask="###"
                    formControlName="code"
                    nbValidation
                    #code="nbValidation" />
                <nb-validation-errors [for]="code" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Pay</button>
        </form>

        @if (saved(); as values) {
        <p class="paragraph saved">Sent: <code>{{ values | json }}</code></p>
        }
    </nb-card-body>
</nb-card>
`};function W(e,a){if(e&1&&bv(0,`ngd-mask-examples`,3),e&2){let n=SS(),t=n.$implicit,P=n.host;wv(`id`,t)(`host`,P)}}function j(e,a){if(e&1&&hS(0,W,1,2,`ngd-mask-examples`,3),e&2){let t=a.$implicit;mS(t.split(`/`)[0]===`mask`?0:-1)}}var k=class e{constructor(){this.frame=V;this.components=E;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-extras-components-input-mask-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(I)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,j,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,c],encapsulation:2})}};export{k as default};