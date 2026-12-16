import{t as v}from"./chunk-DrLdV54M.js";import{t as T}from"./chunk-xUraLnK1.js";import{t as j$1}from"./chunk-CJdpHZnj.js";import"./chunk-CQ3vlJV_.js";import"./chunk-B4VZzHbE.js";import"./chunk-CsyLQqFM.js";import{a as _e,n as Be}from"./chunk-QJaaUgne.js";import"./chunk-r1raC0UU.js";import"./chunk-CfsDYP1G.js";import{o as re,t as G}from"./chunk-B2iAfbEn.js";import"./chunk-C5kZ43AA.js";import"./chunk-nLjI9ei9.js";import"./chunk-BACtSvo8.js";import"./chunk-C588jLVt.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import"./chunk-DiMRRFHZ.js";import"./chunk-CCCSEETt.js";import"./chunk-BQN215Ns.js";import"./chunk-Cr6e0S_e.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-KN54QSWY.js";import"./chunk-BwDOA3gI.js";import"./chunk-Bn-f-Fho.js";import"./chunk-Cl26Ktk2.js";function M(e,t){e&1&&bv(0,`nb-color-picker-showcase`)}function I(e,t){e&1&&bv(0,`nb-color-picker-sizes`)}function A(e,t){e&1&&bv(0,`nb-color-picker-validation`)}function B(e,t){if(e&1&&(Fd(0),hS(1,M,1,0,`nb-color-picker-showcase`)(2,I,1,0,`nb-color-picker-sizes`)(3,A,1,0,`nb-color-picker-validation`),Ia()),e&2){let o,n=SS();iC(),mS((o=n.id())===`color-picker/color-picker-showcase.component`?1:o===`color-picker/color-picker-sizes.component`?2:o===`color-picker/color-picker-validation.component`?3:-1)}}var m=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-color-picker-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,n){o&1&&av(0,B,4,1,`ng-container`,0),o&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,v,T,j$1],encapsulation:2})}};var _={type:`tabs`,name:`Color Picker`,slag:`components_color-picker`,description:`## NbColorPickerComponent

A field for a colour, with a swatch and a picker dialog:`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var z=[{kind:`component`,name:`NbColorPickerComponent`,selector:`nb-color-picker`,module:`@liquid-js/lyr-extras/color-picker`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`color-picker-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`color-picker-border-color`,description:``,value:`#e4e9f2`,parent:`border-basic-color-4`},{name:`color-picker-border-style`,description:``,value:`solid`},{name:`color-picker-border-width`,description:``,value:`0.0625rem`},{name:`color-picker-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`color-picker-shadow`,description:``,value:`none`},{name:`color-picker-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`color-picker-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-2-font-family`},{name:`color-picker-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-font-size`},{name:`color-picker-divider-color`,description:``,value:`#edf1f7`,parent:`divider-color`},{name:`color-picker-format-arrow-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`color-picker/color-picker-showcase.component`,files:[`color-picker/color-picker-showcase.component.ts`,`color-picker/color-picker-showcase.component.html`,`color-picker/color-picker-showcase.component.scss`]}},{type:`stacked-example`,content:{name:`Sizes and statuses`,id:`color-picker/color-picker-sizes.component`,files:[`color-picker/color-picker-sizes.component.ts`,`color-picker/color-picker-sizes.component.html`,`color-picker/color-picker-sizes.component.scss`]}},{type:`stacked-example`,content:{name:`Validation`,id:`color-picker/color-picker-validation.component`,files:[`color-picker/color-picker-validation.component.ts`,`color-picker/color-picker-validation.component.html`,`color-picker/color-picker-validation.component.scss`]}}],props:[{name:`alphaChannel`,shortDescription:`Whether the colour can be transparent.`,kind:`input`,type:`AlphaChannel`,isStatic:!1,required:null,control:{kind:`select`,options:[`disabled`,`enabled`,`always`,`forced`]},default:`enabled`},{name:`aria-label`,shortDescription:'Names the field when there\'s no `aria-labelledby`; "Color" by default.',kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`aria-labelledby`,shortDescription:"The id of the element that names the field, e.g. a `label`.",kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabelledBy`},{name:`clearable`,shortDescription:`Shows a button that clears the colour, and lets emptying the text clear it.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`cmyk`,shortDescription:"Adds a CMYK input to the dialog and makes the value a `cmyk()` colour.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`disabled`,shortDescription:`Disables the field, as a form control that is disabled does.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`fullWidth`,shortDescription:`Makes the field as wide as its container.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`ghost`,shortDescription:"Shows the field without its background and border, as `nbInput`'s `ghost` does.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`outputFormat`,shortDescription:"The text of the value: `hex`, `rgba`, `hsla` or `auto`, which keeps the format a colour is typed in.",kind:`input`,type:`OutputFormat`,isStatic:!1,required:null,control:{kind:`select`,options:[`hex`,`auto`,`rgba`,`hsla`]},default:`auto`},{name:`overlayOffset`,shortDescription:`The dialog's distance from the field, in pixels.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:8},{name:`placeholder`,shortDescription:`The text field's placeholder, shown while there's no colour.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``},{name:`presets`,shortDescription:`Colours to pick from in the dialog.`,kind:`input`,type:`string[]`,isStatic:!1,required:null},{name:`readonly`,shortDescription:`Lets the user read and select the colour, but not change it, as a read-only field; its dialog doesn't open.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`shape`,shortDescription:`The shape in use: the input's, the app's default, or 'rectangle'.`,kind:`property`,type:`WritableSignal<NbComponentShape>`,isStatic:!1,required:null},{name:`shape`,shortDescription:"Field shape: `rectangle` (default), `semi-round` or `round`.",kind:`input`,type:`NbComponentShape | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`rectangle`,`semi-round`,`round`]},property:`shapeInput`},{name:`size`,shortDescription:`The size in use: the input's, the app's default, or 'medium'.`,kind:`property`,type:`WritableSignal<NbComponentSize>`,isStatic:!1,required:null},{name:`size`,shortDescription:"Field size: `tiny`, `small`, `medium` (default), `large` or `giant`.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`sizeInput`},{name:`status`,shortDescription:"Field status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbColorPickerComponent`],isStatic:!1,params:[]},{name:`clear`,isDocsPrivate:!1,shortDescription:`Clears the colour. The button goes away with it, so focus goes from the button to the field when it was there by
keyboard.`,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`Event`,shortDescription:``,description:``}]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onBlur`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onCmykChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`color`,type:`string`,shortDescription:``,description:``}]},{name:`onColorChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`color`,type:`string`,shortDescription:``,description:``}]},{name:`onDialogKeydown`,isDocsPrivate:!1,shortDescription:`Enter and Escape close the dialog, keeping the colour, and return to the field.`,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`KeyboardEvent`,shortDescription:``,description:``}]},{name:`onDialogKeyup`,isDocsPrivate:!1,shortDescription:`Enter closes the dialog when it comes up, once the dialog's inputs have taken what was typed in them.`,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`KeyboardEvent`,shortDescription:``,description:``}]},{name:`onFieldKeydown`,isDocsPrivate:!1,shortDescription:`Arrow Down moves into the dialog, opening it if needed, and Escape closes it.`,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`KeyboardEvent`,shortDescription:``,description:``}]},{name:`onInput`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`Event`,shortDescription:``,description:``}]},{name:`registerOnChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`(value: string | null) => void`,shortDescription:``,description:``}]},{name:`registerOnTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`registerOnValidatorChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`setDisabledState`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`disabled`,type:`boolean`,shortDescription:``,description:``}]},{name:`validate`,isDocsPrivate:!1,shortDescription:`The parse error of text that isn't a colour.`,description:``,type:[`ValidationErrors | null`],isStatic:!1,params:[]},{name:`writeValue`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`value`,type:`string | null`,shortDescription:``,description:``}]}],slag:`nbcolorpickercomponent`,overview:[{type:`text`,content:[{source:`## NbColorPickerComponent

A field for a colour, with a swatch and a picker dialog:`,title:`NbColorPickerComponent`,fragment:`nbcolorpickercomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-color-picker [formControl]="color" [presets]="['#3366ff', '#00d68f']" clearable />
\`\`\``,title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`color-picker/color-picker-showcase.component`,files:[`color-picker/color-picker-showcase.component.ts`,`color-picker/color-picker-showcase.component.html`,`color-picker/color-picker-showcase.component.scss`]}},{type:`text`,content:[{source:"### Installation\n\nInstall [`nxt-color-picker`](https://www.npmjs.com/package/nxt-color-picker), which draws the dialog, and import\n`NbColorPickerComponent` from `@liquid-js/lyr-extras/color-picker`:\n\n```bash\nnpm install nxt-color-picker\n```\n\n### Usage\n\nIt's a form control whose value is the colour as text, e.g. `#3366ff`, or `null` without one. The user picks it in\nthe dialog or types it, and with `clearable` the field has a button that clears it, as does emptying the text. It\nhas the sizes, statuses, shapes and `ghost` look of `nbInput`, and its `readonly`, without the dialog; its swatch\nshows the colour over a checkerboard, so transparency shows:",title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Sizes and statuses`,id:`color-picker/color-picker-sizes.component`,files:[`color-picker/color-picker-sizes.component.ts`,`color-picker/color-picker-sizes.component.html`,`color-picker/color-picker-sizes.component.scss`]}},{type:`text`,content:[{source:"The dialog opens below the field when it has focus, as the date picker's does, and closes when focus or a click\ngoes elsewhere. Arrow Down moves focus into it, where the sliders move with the arrow keys, Page Up and Down, Home\nand End; Enter and Escape close it, keeping the colour, and return to the field.\n\n`outputFormat` picks the text the value has, `hex`, `rgba`, `hsla` or `auto`, `alphaChannel` whether it can be\ntransparent, and `cmyk` adds a CMYK input and makes the value a `cmyk()` colour. The dialog has the theme's\ncolours, with its own `color-picker-*` variables, which follow the date picker's values.\n\n### Validation\n\nWhile the text isn't a colour, e.g. `#12345`, the value stays the last colour, and the field has the\n`nbColorPicker` parse error, `{ kind, message }`, as Angular's controls report text they can't parse; so does\nempty text in a field that isn't `clearable`. It works with `formControl`, `formControlName`, `ngModel` and signal\nforms' `[formField]`, and with `nbValidation`:",title:`The dialog`,fragment:`the-dialog`}]},{type:`stacked-example`,content:{name:`Validation`,id:`color-picker/color-picker-validation.component`,files:[`color-picker/color-picker-validation.component.ts`,`color-picker/color-picker-validation.component.html`,`color-picker/color-picker-validation.component.scss`]}},{type:`text`,content:[{source:"### Texts\n\nIts texts, and the dialog's, are in the `colorPicker` section of Lyra's texts:\n\n```ts\nprovideNbTexts({ colorPicker: { clear: 'Remove the color', ok: 'Apply' } })\n```",title:`Texts`,fragment:`texts`}]}]}];var q={"color-picker/color-picker-showcase.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbColorPickerComponent } from '@liquid-js/lyr-extras/color-picker'

@Component({
    selector: 'nb-color-picker-showcase',
    templateUrl: './color-picker-showcase.component.html',
    styleUrls: ['./color-picker-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbColorPickerComponent, ReactiveFormsModule]
})
export class ColorPickerShowcaseComponent {
    readonly color = new FormControl<string | null>('#3366ff')
    readonly presets = ['#3366ff', '#00d68f', '#0095ff', '#ffaa00', '#ff3d71', '#8f9bb3']
}
`,"color-picker/color-picker-showcase.component.html":`<nb-card>
    <nb-card-body class="form">
        <label id="brand-color-label"
            class="label">Brand color</label>
        <nb-color-picker aria-labelledby="brand-color-label"
            [formControl]="color"
            [presets]="presets"
            outputFormat="hex"
            clearable />
        <p class="value">Value: {{ color.value ?? 'none' }}</p>
    </nb-card-body>
</nb-card>
`,"color-picker/color-picker-showcase.component.scss":`.form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;

    // Room for the dialog in the example.
    min-height: 24rem;
}

.value {
    margin: 0;
}
`,"color-picker/color-picker-sizes.component.ts":`import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbComponentSize, NbComponentStatus } from '@liquid-js/lyr-core'
import { NbColorPickerComponent } from '@liquid-js/lyr-extras/color-picker'

@Component({
    selector: 'nb-color-picker-sizes',
    templateUrl: './color-picker-sizes.component.html',
    styleUrls: ['./color-picker-sizes.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbColorPickerComponent, FormsModule]
})
export class ColorPickerSizesComponent {
    color = '#00d68f'
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly statuses: NbComponentStatus[] = ['primary', 'success', 'warning', 'danger']
}
`,"color-picker/color-picker-sizes.component.html":`<nb-card>
    <nb-card-body class="fields">
        @for (size of sizes; track size) {
        <nb-color-picker [size]="size"
            [aria-label]="size + ' color'"
            [(ngModel)]="color" />
        }
        @for (status of statuses; track status) {
        <nb-color-picker [status]="status"
            [aria-label]="status + ' color'"
            [(ngModel)]="color" />
        }
        <nb-color-picker aria-label="Disabled color"
            disabled
            [(ngModel)]="color" />
    </nb-card-body>
</nb-card>
`,"color-picker/color-picker-sizes.component.scss":`.fields {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
}
`,"color-picker/color-picker-validation.component.ts":`import { JsonPipe } from '@angular/common'
import { Component, signal } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'
import { NbColorPickerComponent } from '@liquid-js/lyr-extras/color-picker'

@Component({
    selector: 'nb-color-picker-validation',
    templateUrl: './color-picker-validation.component.html',
    styleUrls: ['./color-picker-validation.component.scss'],
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbColorPickerComponent
    ]
})
export class ColorPickerValidationComponent {
    readonly form = new FormGroup({
        brand: new FormControl<string | null>('#3366ff', Validators.required),
        accent: new FormControl<string | null>(null)
    })

    /** The values, once the form is sent without errors. */
    readonly saved = signal<object | undefined>(undefined)

    save() {
        this.form.markAllAsTouched()
        this.saved.set(this.form.valid ? this.form.getRawValue() : undefined)
    }
}
`,"color-picker/color-picker-validation.component.html":`<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="save()">
            <div class="field">
                <label class="label"
                    id="color-brand-label">Brand color</label>
                <nb-color-picker formControlName="brand"
                    aria-labelledby="color-brand-label"
                    outputFormat="hex"
                    alphaChannel="disabled"
                    nbValidation
                    #brand="nbValidation" />
                <nb-validation-errors [for]="brand" />
            </div>

            <div class="field">
                <label class="label"
                    id="color-accent-label">Accent color (optional)</label>
                <nb-color-picker formControlName="accent"
                    aria-labelledby="color-accent-label"
                    outputFormat="rgba"
                    clearable
                    nbValidation
                    #accent="nbValidation" />
                <nb-validation-errors [for]="accent" />
            </div>

            <button nbButton
                status="primary"
                type="submit">Save</button>
        </form>

        @if (saved(); as values) {
        <p class="paragraph saved">Saved: <code>{{ values | json }}</code></p>
        }
    </nb-card-body>
</nb-card>
`,"color-picker/color-picker-validation.component.scss":`.field {
    margin-bottom: 1rem;
}

.label {
    display: block;
    margin-bottom: 0.25rem;
}

.saved {
    margin: 1rem 0 0;
}
`};function j(e,t){if(e&1&&bv(0,`ngd-color-picker-examples`,3),e&2){let o=SS(),n=o.$implicit,F=o.host;wv(`id`,n)(`host`,F)}}function R(e,t){if(e&1&&hS(0,j,1,2,`ngd-color-picker-examples`,3),e&2){let n=t.$implicit;mS(n.split(`/`)[0]===`color-picker`?0:-1)}}var f=class e{constructor(){this.frame=_;this.components=z;this.tab=kt()}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-extras-components-color-picker-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(q)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,n){o&1&&(av(0,R,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),o&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G,m],encapsulation:2})}};export{f as default};