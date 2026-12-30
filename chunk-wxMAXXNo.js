import{t as R}from"./chunk-BoyFzV_6.js";import{t as A$1}from"./chunk-CeJubdZw.js";import"./chunk-C-i2js3T.js";import{t as v}from"./chunk-X2nuL-dD.js";import"./chunk-C9i_HsWI.js";import"./chunk-BxxmlNYX.js";import"./chunk-vuCGkTT0.js";import"./chunk-uH-sVVrN.js";import{a as _e,n as Be}from"./chunk-DJ2KeoXr.js";import"./chunk-s4MoFM6i.js";import"./chunk-CuiFZ-3f.js";import{a as ce,t as K}from"./chunk-D1IAL9Pm.js";import"./chunk-JSjy1Fuk.js";import"./chunk-ix1Uv5ZL.js";import"./chunk-DUAWe7CV.js";import"./chunk-CzujFv1r.js";import"./chunk-BSXGn2o7.js";import"./chunk-DiQZTVkb.js";import"./chunk-42UFCTkg.js";import"./chunk-C8YKr_wo.js";import"./chunk-C1B9jZSE.js";import{n as kt,t as Q}from"./chunk-BCtOm1sT.js";import"./chunk-D5Z7u1FY.js";import"./chunk-CkSN19Zf.js";import"./chunk-BjvBTwKr.js";import"./chunk-DHzq5nBK.js";import"./chunk-dYjIDfvH.js";import"./chunk-BTwDEwmF.js";import"./chunk-BKIN4j3f.js";import"./chunk-BpqIsauD.js";import"./chunk-p1zP9vD5.js";import"./chunk-5ICKeoLD.js";import"./chunk-BuCGc2vD.js";import"./chunk-cDGykiR1.js";import"./chunk-C9UCiCNY.js";import"./chunk-Ft0ZifOg.js";import{Fr as Bs,Ga as gC,Gi as Rv,Ti as NS,_i as LN,do as jd,ji as Ov,jr as BS,po as kd,qr as Ea,so as iM,xi as MS,xo as mv,zo as u2}from"./main-LJERPCEA.js";import"./chunk-D6eI8M_M.js";import"./chunk-2Y6v3Ojg.js";import"./chunk-BkwZvdzf.js";import"./chunk-CCm5jljS.js";import"./chunk-DqBXWry9.js";function P(n,e){n&1&&Ov(0,`nb-form-layout-showcase`)}function B(n,e){n&1&&Ov(0,`nb-form-layout-start`)}function M(n,e){n&1&&Ov(0,`nb-form-layout-list`)}function A(n,e){if(n&1&&(jd(0),MS(1,P,1,0,`nb-form-layout-showcase`)(2,B,1,0,`nb-form-layout-start`)(3,M,1,0,`nb-form-layout-list`),Ea()),n&2){let o,t=BS();gC(),NS((o=t.id())===`form-layout/form-layout-showcase.component`?1:o===`form-layout/form-layout-start.component`?2:o===`form-layout/form-layout-list.component`?3:-1)}}var d=class n{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(o){return new(o||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-form-layout-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,t){o&1&&mv(0,A,4,1,`ng-container`,0),o&2&&Rv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,R,A$1,v],encapsulation:2})}};var V={type:`tabs`,name:`Form Layout`,slag:`forms_form-layout`,description:`## NbFormLayoutComponent

Lays out a form's rows: each a label, its control and the control's errors, written as outside a layout, with
\`nbLabel\` and \`nb-validation-errors\`. Its theme puts labels above their controls, as they are outside it, or beside
them in a column of their own, and sets the gaps between rows and the form's width.`,tabs:{overview:!0,api:!1,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var S=[{kind:`component`,name:`NbFormLayoutComponent`,selector:`nb-form-layout`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-form-layout>
  <label class="label" for="name">Name</label>
  <input nbInput id="name" />
  <label class="label" for="email">Email</label>
  <input nbInput id="email" type="email" />
  <nb-checkbox>Keep me signed in</nb-checkbox>
</nb-form-layout>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`form-layout-label-position`,description:``,value:`top`},{name:`form-layout-label-text-align`,description:``,value:`start`},{name:`form-layout-label-width`,description:``,value:`auto`},{name:`form-layout-max-width`,description:``,value:`none`},{name:`form-layout-margin-inline`,description:``,value:`0`},{name:`form-layout-row-gap`,description:``,value:`1rem`},{name:`form-layout-column-gap`,description:``,value:`1rem`},{name:`form-layout-stack-width`,description:``,value:`30rem`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`form-layout/form-layout-showcase.component`,files:[`form-layout/form-layout-showcase.component.ts`,`form-layout/form-layout-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Labels beside controls`,id:`form-layout/form-layout-start.component`,files:[`form-layout/form-layout-start.component.ts`,`form-layout/form-layout-start.component.html`,`form-layout/form-layout-start.component.scss`]}},{type:`stacked-example`,content:{name:`Rows of a list`,id:`form-layout/form-layout-list.component`,files:[`form-layout/form-layout-list.component.ts`,`form-layout/form-layout-list.component.html`]}}],props:[],methods:[],slag:`nbformlayoutcomponent`,overview:[{type:`text`,content:[{source:`## NbFormLayoutComponent

Lays out a form's rows: each a label, its control and the control's errors, written as outside a layout, with
\`nbLabel\` and \`nb-validation-errors\`. Its theme puts labels above their controls, as they are outside it, or beside
them in a column of their own, and sets the gaps between rows and the form's width.`,title:`NbFormLayoutComponent`,fragment:`nbformlayoutcomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-form-layout>
  <label nbLabel [for]="email">Email</label>
  <input nbInput formControlName="email" nbValidation #email="nbValidation" />
  <nb-validation-errors [for]="email" />

  <nb-checkbox formControlName="terms">I accept the terms</nb-checkbox>
</nb-form-layout>
\`\`\``,title:`html Email`,fragment:`html-email`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`form-layout/form-layout-showcase.component`,files:[`form-layout/form-layout-showcase.component.ts`,`form-layout/form-layout-showcase.component.html`]}},{type:`text`,content:[{source:"A row starts with a `label.label` (`nbLabel`'s class, or a plain label's) or with a control that has no label,\nsuch as a checkbox with its own text. A control and its errors go in the controls' column; a heading (`h1`–`h6`), an\n`hr` or an `nb-divider` takes the whole row. A `div`, `form` or `section` around a row or around rows, as forms\noften have, is left out of the layout, two deep: its children lay out as the layout's own. It's told by a label or\n`nb-validation-errors` in it or in its children; another `div`, e.g. of buttons, is a control. Controls keep their\nwidth unless they're full-width or blocks, such as a radio group, which fill the column.\n\nWith `form-layout-label-position: start`, labels are beside their controls, `form-layout-label-width` wide, by\ndefault as wide as the longest, and aligned to `form-layout-label-text-align`, `start` or `end`. A label lines up\nwith its control's first line of text. Where the layout is narrower than `form-layout-stack-width`, labels go back\nabove their controls, e.g. on a phone:",title:`A row`,fragment:`a-row`}]},{type:`stacked-example`,content:{name:`Labels beside controls`,id:`form-layout/form-layout-start.component`,files:[`form-layout/form-layout-start.component.ts`,`form-layout/form-layout-start.component.html`,`form-layout/form-layout-start.component.scss`]}},{type:`text`,content:[{source:"`form-layout-max-width` limits the form's width, and `form-layout-margin-inline: auto` centres it. The layout takes\nits width from where it's placed, so its rows can lay out by it: in a dialog or a popover, which take their\ncontent's width, give it a `width`.\n\nLabels still name their controls, and the order of a row's parts, which keyboard focus and screen readers follow,\nis the markup's. In a right-to-left page the labels' column is on the right.\n\nRows of a list, such as a settings group with a toggle or a select at each row's end, are an `nb-list` with the\nlabel in an `nb-list-item-title` and the control after it, rather than a form layout.",title:`form-layout-max-width limits`,fragment:`form-layout-max-width-limits`}]},{type:`stacked-example`,content:{name:`Rows of a list`,id:`form-layout/form-layout-list.component`,files:[`form-layout/form-layout-list.component.ts`,`form-layout/form-layout-list.component.html`]}}]}];var D={"form-layout/form-layout-showcase.component.ts":`import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbOptionComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-showcase',
    templateUrl: './form-layout-showcase.component.html',
    imports: [
        ReactiveFormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCheckboxComponent,
        NbFormLayoutComponent,
        NbInputDirective,
        NbLabelComponent,
        NbOptionComponent,
        NbRadioComponent,
        NbRadioGroupComponent,
        NbSelectComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class FormLayoutShowcaseComponent {
    readonly form = new FormGroup({
        name: new FormControl('', Validators.required),
        email: new FormControl('', [Validators.required, Validators.email]),
        country: new FormControl('us'),
        contact: new FormControl('email'),
        terms: new FormControl(false, Validators.requiredTrue)
    })
}
`,"form-layout/form-layout-showcase.component.html":`<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="form.markAllAsTouched()">
            <nb-form-layout>
                <label nbLabel
                    [for]="name">Full name</label>
                <input nbInput
                    fullWidth
                    formControlName="name"
                    autocomplete="name"
                    nbValidation
                    #name="nbValidation" />
                <nb-validation-errors [for]="name" />

                <label nbLabel
                    [for]="email">Email</label>
                <input nbInput
                    fullWidth
                    type="email"
                    formControlName="email"
                    autocomplete="email"
                    nbValidation
                    #email="nbValidation" />
                <nb-validation-errors [for]="email">We'll send the receipt to this address.</nb-validation-errors>

                <label nbLabel
                    [for]="country">Country</label>
                <nb-select formControlName="country"
                    nbValidation
                    #country="nbValidation">
                    <nb-option value="us">United States</nb-option>
                    <nb-option value="uk">United Kingdom</nb-option>
                </nb-select>

                <label nbLabel
                    [for]="contact">Contact me by</label>
                <nb-radio-group formControlName="contact"
                    nbValidation
                    #contact="nbValidation">
                    <nb-radio value="email">Email</nb-radio>
                    <nb-radio value="phone">Phone</nb-radio>
                </nb-radio-group>

                <nb-checkbox formControlName="terms"
                    nbValidation
                    #terms="nbValidation">I accept the terms</nb-checkbox>
                <nb-validation-errors [for]="terms" />

                <div class="buttons">
                    <button nbButton
                        status="primary"
                        type="submit">Sign up</button>
                </div>
            </nb-form-layout>
        </form>
    </nb-card-body>
</nb-card>
`,"form-layout/form-layout-start.component.ts":`import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbFormLayoutComponent,
    NbInputDirective,
    NbLabelComponent,
    NbOptionComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbToggleComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-start',
    templateUrl: './form-layout-start.component.html',
    styleUrls: ['./form-layout-start.component.scss'],
    imports: [
        ReactiveFormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCheckboxComponent,
        NbFormLayoutComponent,
        NbInputDirective,
        NbLabelComponent,
        NbOptionComponent,
        NbRadioComponent,
        NbRadioGroupComponent,
        NbSelectComponent,
        NbToggleComponent,
        NbValidationDirective,
        NbValidationErrorsComponent
    ]
})
export class FormLayoutStartComponent {
    readonly form = new FormGroup({
        name: new FormControl('Jane Cooper', Validators.required),
        language: new FormControl('en-US'),
        updates: new FormControl('weekly'),
        sync: new FormControl(true),
        reports: new FormControl(false)
    })
}
`,"form-layout/form-layout-start.component.html":`<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="form.markAllAsTouched()">
            <nb-form-layout>
                <label nbLabel
                    [for]="name">Display name</label>
                <input nbInput
                    fullWidth
                    formControlName="name"
                    nbValidation
                    #name="nbValidation" />
                <nb-validation-errors [for]="name">Shown to people you share projects with.</nb-validation-errors>

                <label nbLabel
                    [for]="language">Language</label>
                <nb-select formControlName="language"
                    nbValidation
                    #language="nbValidation">
                    <nb-option value="en-US">English (US)</nb-option>
                    <nb-option value="en-GB">English (UK)</nb-option>
                </nb-select>

                <label nbLabel
                    [for]="updates">Check for updates</label>
                <nb-radio-group formControlName="updates"
                    nbValidation
                    #updates="nbValidation">
                    <nb-radio value="daily">Daily</nb-radio>
                    <nb-radio value="weekly">Weekly</nb-radio>
                    <nb-radio value="never">Never</nb-radio>
                </nb-radio-group>

                <label nbLabel
                    [for]="sync">Sync</label>
                <nb-toggle formControlName="sync"
                    nbValidation
                    #sync="nbValidation">Keep files in sync</nb-toggle>

                <nb-checkbox formControlName="reports">Send crash reports</nb-checkbox>

                <div class="buttons">
                    <button nbButton
                        type="button"
                        (click)="form.reset()">Revert</button>
                    <button nbButton
                        status="primary"
                        type="submit">Save</button>
                </div>
            </nb-form-layout>
        </form>
    </nb-card-body>
</nb-card>
`,"form-layout/form-layout-start.component.scss":`// Labels beside their controls, aligned to their end, in a form centred in the card; on a narrow card, labels go
// back above their controls.
nb-form-layout {
    --form-layout-label-position: start;
    --form-layout-label-text-align: end;
    --form-layout-max-width: 32rem;
    --form-layout-margin-inline: auto;
    --form-layout-row-gap: 1.25rem;
    --form-layout-stack-width: 26rem;
}

.buttons {
    display: flex;
    gap: 0.5rem;
}
`,"form-layout/form-layout-list.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbOptionComponent,
    NbSelectComponent,
    NbToggleComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-form-layout-list',
    templateUrl: './form-layout-list.component.html',
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbListItemComponent,
        NbListItemTitleComponent,
        NbOptionComponent,
        NbSelectComponent,
        NbToggleComponent
    ]
})
export class FormLayoutListComponent {
    readonly reminders = signal(true)
    readonly digest = signal('morning')
}
`,"form-layout/form-layout-list.component.html":`<nb-card>
    <nb-card-header>Notifications</nb-card-header>
    <nb-list>
        <nb-list-item>
            <nb-list-item-title id="reminders-label">Task reminders</nb-list-item-title>
            <nb-toggle aria-labelledby="reminders-label"
                [(checked)]="reminders" />
        </nb-list-item>
        <nb-list-item>
            <nb-list-item-title id="digest-label">Daily digest</nb-list-item-title>
            <nb-select aria-labelledby="digest-label"
                [selected]="digest()"
                (selectedChange)="digest.set($event ?? digest())">
                <nb-option value="morning">Morning</nb-option>
                <nb-option value="evening">Evening</nb-option>
                <nb-option value="off">Off</nb-option>
            </nb-select>
        </nb-list-item>
    </nb-list>
</nb-card>
`};function G(n,e){if(n&1&&Ov(0,`ngd-form-layout-examples`,3),n&2){let o=BS(),t=o.$implicit,I=o.host;Rv(`id`,t)(`host`,I)}}function q(n,e){if(n&1&&MS(0,G,1,2,`ngd-form-layout-examples`,3),n&2){let t=e.$implicit;NS(t.split(`/`)[0]===`form-layout`?0:-1)}}var c=class n{constructor(){this.frame=V;this.components=S;this.tab=kt()}static{this.ɵfac=function(o){return new(o||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-components-forms-form-layout-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(D)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,t){o&1&&(mv(0,q,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),o&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,d],encapsulation:2})}};export{c as default};