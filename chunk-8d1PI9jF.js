import{t as h}from"./chunk-Ddzt-ewi.js";import{t as k}from"./chunk-D15wvecF.js";import{t as N}from"./chunk-DxieAer7.js";import{t as v}from"./chunk-B6HMXHR9.js";import"./chunk-BZedsnp8.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-5z5W_KWi.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-DMwAFraF.js";import"./chunk-D-49YDX-.js";function j(e,t){e&1&&bv(0,`nb-file-drop-multiple`)}function B(e,t){e&1&&bv(0,`nb-file-drop-preview`)}function I(e,t){e&1&&bv(0,`nb-file-drop-showcase`)}function W(e,t){e&1&&bv(0,`nb-file-drop-sizes`)}function V(e,t){if(e&1&&(Fd(0),hS(1,j,1,0,`nb-file-drop-multiple`)(2,B,1,0,`nb-file-drop-preview`)(3,I,1,0,`nb-file-drop-showcase`)(4,W,1,0,`nb-file-drop-sizes`),Ia()),e&2){let o,n=SS();iC(),mS((o=n.id())===`file-drop/file-drop-multiple.component`?1:o===`file-drop/file-drop-preview.component`?2:o===`file-drop/file-drop-showcase.component`?3:o===`file-drop/file-drop-sizes.component`?4:-1)}}var c=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-file-drop-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,n){o&1&&av(0,V,5,1,`ng-container`,0),o&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,h,k,N,v],encapsulation:2})}};var P={type:`tabs`,name:`File Drop`,slag:`forms_file-drop`,description:`## NbFileDropComponent

A form control for choosing files by dropping them, pasting them, or picking them in the browser's file dialog.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var E=[{kind:`component`,name:`NbFileDropComponent`,selector:`nb-file-drop`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`file-drop-border-style`,description:``,value:`dashed`},{name:`file-drop-border-width`,description:``,value:`1px`,parent:`input-border-width`},{name:`file-drop-max-border-radius`,description:``,value:`1rem`,parent:`input-textarea-max-border-radius`},{name:`file-drop-tiny-padding`,description:``,value:`0.1875rem`},{name:`file-drop-tiny-min-height`,description:``,value:`5rem`},{name:`file-drop-tiny-gap`,description:``,value:`0.5rem`},{name:`file-drop-tiny-icon-size`,description:``,value:`1.25rem`},{name:`file-drop-small-padding`,description:``,value:`0.1875rem`},{name:`file-drop-small-min-height`,description:``,value:`6.5rem`},{name:`file-drop-small-gap`,description:``,value:`0.75rem`},{name:`file-drop-small-icon-size`,description:``,value:`1.5rem`},{name:`file-drop-medium-padding`,description:``,value:`0.4375rem`},{name:`file-drop-medium-min-height`,description:``,value:`8rem`},{name:`file-drop-medium-gap`,description:``,value:`1rem`},{name:`file-drop-medium-icon-size`,description:``,value:`2rem`},{name:`file-drop-large-padding`,description:``,value:`0.6875rem`},{name:`file-drop-large-min-height`,description:``,value:`9rem`},{name:`file-drop-large-gap`,description:``,value:`1rem`},{name:`file-drop-large-icon-size`,description:``,value:`2.25rem`},{name:`file-drop-giant-padding`,description:``,value:`0.9375rem`},{name:`file-drop-giant-min-height`,description:``,value:`10rem`},{name:`file-drop-giant-gap`,description:``,value:`1.25rem`},{name:`file-drop-giant-icon-size`,description:``,value:`2.5rem`},{name:`file-drop-drag-background-color`,description:``,value:`rgba(52, 105, 209, 0.08)`,parent:`color-primary-transparent-default`},{name:`file-drop-drag-border-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`file-drop-drag-text-color`,description:``,value:`#3469d1`,parent:`text-primary-color`},{name:`file-drop-remove-highlight-color`,description:``,value:`#ff3d71`,parent:`button-ghost-danger-hover-text-color`},{name:`file-drop-remove-hover-background-color`,description:``,value:`rgba(143, 155, 179, 0.08)`,parent:`button-ghost-danger-hover-background-color`},{name:`file-drop-remove-focus-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`button-ghost-danger-focus-background-color`},{name:`file-drop-remove-active-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`button-ghost-danger-active-background-color`},{name:`file-drop-remove-outline-width`,description:``,value:`0.375rem`,parent:`button-outline-width`},{name:`file-drop-remove-outline-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`button-outline-color`},{name:`file-drop-remove-border-radius`,description:``,value:`0.25rem`,parent:`button-rectangle-border-radius`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`file-drop/file-drop-showcase.component`,files:[`file-drop/file-drop-showcase.component.ts`,`file-drop/file-drop-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Sizes`,id:`file-drop/file-drop-sizes.component`,files:[`file-drop/file-drop-sizes.component.ts`,`file-drop/file-drop-sizes.component.html`]}},{type:`stacked-example`,content:{name:`Multiple files and limits`,id:`file-drop/file-drop-multiple.component`,files:[`file-drop/file-drop-multiple.component.ts`,`file-drop/file-drop-multiple.component.html`]}},{type:`stacked-example`,content:{name:`Image preview`,id:`file-drop/file-drop-preview.component`,files:[`file-drop/file-drop-preview.component.ts`,`file-drop/file-drop-preview.component.html`,`file-drop/file-drop-preview.component.scss`]}}],props:[{name:`accept`,shortDescription:"File types to accept, as for a native file input: MIME types (`image/png`), wildcards (`image/*`) and\nextensions (`.pdf`), separated by commas. Accepts every file when empty.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:``},{name:`disabled`,shortDescription:`Disables the drop zone; a form control's disabled state does too.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`files`,shortDescription:`The files in the value.`,kind:`property`,type:`WritableSignal<unknown[]>`,isStatic:!1,required:null},{name:`fullWidth`,shortDescription:"If set, the drop zone fills its container, as other fields do with `fullWidth`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`icon`,shortDescription:"The icon over the prompt, e.g. `image-outline` for pictures: its name in the default pack, or an `NbIconConfig`.",kind:`input`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`}},{name:`id`,shortDescription:"Id of the native file input, for a `<label for>`.",kind:`input`,type:`string`,isStatic:!1,required:null},{name:`isDisabled`,shortDescription:"Whether it's disabled: the `disabled` input, or the form's disabled state, whichever changed last.",kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null},{name:`maxFiles`,shortDescription:"With `multiple`, the most files the value can hold.",kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`}},{name:`maxSize`,shortDescription:`The largest file to accept, in bytes.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`}},{name:`multiple`,shortDescription:`Whether the value is a list of files the user adds to, instead of one file the user replaces.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`prompt`,shortDescription:'What to drop, e.g. "Drop your logo here". Defaults to the `fileDrop` texts of `NbTextsService`.',kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`rejected`,shortDescription:`Files the user tried to add that weren't added, and why.`,kind:`output`,type:`NbFileRejection[]`,isStatic:!1,required:null},{name:`shape`,shortDescription:`The shape in use: the input's, the app's default, or 'rectangle'.`,kind:`property`,type:`WritableSignal<NbComponentShape>`,isStatic:!1,required:null},{name:`shape`,shortDescription:"Shape of the drop zone: `rectangle`, `semi-round` or `round`. Unset, it follows the app's default, or\n`rectangle`.",kind:`input`,type:`NbComponentShape | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`rectangle`,`semi-round`,`round`]},property:`shapeInput`},{name:`size`,shortDescription:`The size in use: the input's, the app's default, or 'medium'.`,kind:`property`,type:`WritableSignal<NbComponentSize>`,isStatic:!1,required:null},{name:`size`,shortDescription:"Scales the drop zone as other fields: `tiny`, `small`, `medium` (default), `large`, `giant`.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`sizeInput`},{name:`status`,shortDescription:"Status of the drop zone: `basic` (default), `primary`, `success`, `info`, `warning`, `danger`, `control` or a\ncustom one. With `nbValidation`, its error or success status takes over.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbFileDropComponent`],isStatic:!1,params:[]},{name:`addFiles`,isDocsPrivate:!1,shortDescription:`Adds files as if the user dropped them: only the accepted ones, replacing the file of a single-file drop.`,description:``,type:[`void`],isStatic:!1,params:[{name:`candidates`,type:`File[]`,shortDescription:``,description:``}]},{name:`open`,isDocsPrivate:!1,shortDescription:`Opens the browser's file dialog.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`registerOnChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`(value: unknown) => void`,shortDescription:``,description:``}]},{name:`registerOnTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`remove`,isDocsPrivate:!1,shortDescription:`Removes a file from the value, unless the drop zone is disabled.`,description:``,type:[`void`],isStatic:!1,params:[{name:`file`,type:`unknown`,shortDescription:``,description:``}]},{name:`setDisabledState`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`isDisabled`,type:`boolean`,shortDescription:``,description:``}]},{name:`writeValue`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`value`,type:`unknown`,shortDescription:``,description:``}]}],slag:`nbfiledropcomponent`,overview:[{type:`text`,content:[{source:`## NbFileDropComponent

A form control for choosing files by dropping them, pasting them, or picking them in the browser's file dialog.`,title:`NbFileDropComponent`,fragment:`nbfiledropcomponent`}]},{type:`text`,content:[{source:'```html\n<nb-file-drop formControlName="attachment" accept="image/*,.pdf" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`file-drop/file-drop-showcase.component`,files:[`file-drop/file-drop-showcase.component.ts`,`file-drop/file-drop-showcase.component.html`]}},{type:`text`,content:[{source:`Drop zones come in the same sizes as other fields, which scale their width, spacing, text and buttons:`,title:`Drop zones`,fragment:`drop-zones`}]},{type:`stacked-example`,content:{name:`Sizes`,id:`file-drop/file-drop-sizes.component`,files:[`file-drop/file-drop-sizes.component.ts`,`file-drop/file-drop-sizes.component.html`]}},{type:`text`,content:[{source:"The value is a `File` (or `null`), or with `multiple` an array of them. Files that don't match `accept`, are larger\nthan `maxSize`, or are over `maxFiles` aren't added; `rejected` tells which and why.",title:`The value`,fragment:`the-value`}]},{type:`stacked-example`,content:{name:`Multiple files and limits`,id:`file-drop/file-drop-multiple.component`,files:[`file-drop/file-drop-multiple.component.ts`,`file-drop/file-drop-multiple.component.html`]}},{type:`text`,content:[{source:"Show the files your way with a `nbFileDropPreview` template; its `url` gives a URL to show a file at. The value\ncan also hold items that aren't `File`s, such as the URL of an image already uploaded, which the template shows too.",title:`Show the`,fragment:`show-the`}]},{type:`stacked-example`,content:{name:`Image preview`,id:`file-drop/file-drop-preview.component`,files:[`file-drop/file-drop-preview.component.ts`,`file-drop/file-drop-preview.component.html`,`file-drop/file-drop-preview.component.scss`]}},{type:`text`,content:[{source:"The drop zone is operated with the keyboard through a native file input, which also takes the `id` for a label.\nAdd `nbValidation` to show its validation state.",title:`The drop`,fragment:`the-drop`}]}]},{kind:`directive`,name:`NbFileDropPreviewDirective`,selector:`ng-template[nbFileDropPreview]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`ngTemplateContextGuard`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`_ctx is NbFileDropPreviewContext`],isStatic:!0,params:[{name:`_dir`,type:`NbFileDropPreviewDirective`,shortDescription:``,description:``},{name:`_ctx`,type:`unknown`,shortDescription:``,description:``}]}],slag:`nbfiledroppreviewdirective`,overview:[{type:`text`,content:[{source:`## NbFileDropPreviewDirective

Shows the files of a \`nb-file-drop\` in place of its default list, e.g. as image previews.`,title:`NbFileDropPreviewDirective`,fragment:`nbfiledroppreviewdirective`}]},{type:`text`,content:[{source:`\`\`\`html
<ng-template nbFileDropPreview let-files let-remove="remove" let-url="url">
  @for (file of files; track file) {
    <img [src]="url(file)" alt="" />
  }
</ng-template>
\`\`\``,title:`html @for`,fragment:`html-for`}]}]}];var T={"file-drop/file-drop-showcase.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFileDropComponent,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-file-drop-showcase',
    templateUrl: './file-drop-showcase.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbFileDropComponent, NbValidationDirective, NbValidationErrorsComponent]
})
export class FileDropShowcaseComponent {
    readonly attachment = new FormControl<File | null>(null, Validators.required)
}
`,"file-drop/file-drop-showcase.component.html":`<nb-card>
    <nb-card-body>
        <label class="label"
            for="file-drop-attachment">Attachment</label>
        <nb-file-drop fullWidth
            id="file-drop-attachment"
            accept="image/*,.pdf"
            [formControl]="attachment"
            nbValidation
            #validation="nbValidation" />
        <nb-validation-errors [for]="validation" />
    </nb-card-body>
</nb-card>
`,"file-drop/file-drop-sizes.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbFileDropComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-file-drop-sizes',
    templateUrl: './file-drop-sizes.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbFileDropComponent]
})
export class FileDropSizesComponent {
    readonly sizes = ['tiny', 'small', 'medium', 'large', 'giant'] as const
    // A file in the second row, to show how the list and its buttons scale too.
    readonly file = new FormControl<File | null>(new File(['x'.repeat(2048)], 'report.pdf', { type: 'application/pdf' }))
}
`,"file-drop/file-drop-sizes.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        @for (size of sizes; track size) {
        <nb-file-drop [size]="size"
            [prompt]="size" />
        }
    </nb-card-body>
    <nb-card-body class="example-items-rows">
        @for (size of sizes; track size) {
        <nb-file-drop [size]="size"
            [formControl]="file" />
        }
    </nb-card-body>
</nb-card>
`,"file-drop/file-drop-multiple.component.ts":`import { Component, signal } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbFileRejection, NbFileDropComponent } from '@liquid-js/lyr-core'

const reasons = {
    type: 'is not a PDF',
    size: 'is larger than 1 MB',
    count: 'is over the limit of 3 files'
}

@Component({
    selector: 'nb-file-drop-multiple',
    templateUrl: './file-drop-multiple.component.html',
    imports: [ReactiveFormsModule, NbCardComponent, NbCardBodyComponent, NbFileDropComponent]
})
export class FileDropMultipleComponent {
    readonly documents = new FormControl(new Array<File>(), { nonNullable: true })
    readonly messages = signal(new Array<string>())

    showRejected(rejections: NbFileRejection[]) {
        this.messages.set(rejections.map(({ file, reason }) => \`\${file.name} \${reasons[reason]}\`))
    }
}
`,"file-drop/file-drop-multiple.component.html":`<nb-card>
    <nb-card-body>
        <label class="label"
            for="file-drop-documents">Documents</label>
        <nb-file-drop fullWidth
            id="file-drop-documents"
            multiple
            accept=".pdf"
            [maxSize]="1024 * 1024"
            [maxFiles]="3"
            prompt="Drop up to 3 PDFs, 1 MB each"
            [formControl]="documents"
            (rejected)="showRejected($event)" />
        @for (message of messages(); track $index) {
        <p class="caption status-danger">{{ message }}</p>
        }
    </nb-card-body>
</nb-card>
`,"file-drop/file-drop-preview.component.ts":`import { Component } from '@angular/core'
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbFileDropComponent,
    NbFileDropPreviewDirective
} from '@liquid-js/lyr-core'

const uploadedLogo =
    'data:image/svg+xml,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="24" fill="#3366ff"/>' +
        '<path d="M28 64V32h8v24h16v8z" fill="#fff"/></svg>'
    )

@Component({
    selector: 'nb-file-drop-preview',
    templateUrl: './file-drop-preview.component.html',
    styleUrls: ['./file-drop-preview.component.scss'],
    imports: [
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbFileDropComponent,
        NbFileDropPreviewDirective,
        NbButtonComponent,
        NbIconComponent
    ]
})
export class FileDropPreviewComponent {
    // The value starts as the URL of the logo already uploaded (inline here); a dropped image replaces it.
    readonly logo = new FormControl<File | string | null>(uploadedLogo)
}
`,"file-drop/file-drop-preview.component.html":`<nb-card>
    <nb-card-body>
        <label class="label"
            for="file-drop-logo">Logo</label>
        <nb-file-drop fullWidth
            id="file-drop-logo"
            accept="image/*"
            prompt="Drop an image here or click to choose one"
            [formControl]="logo">
            <ng-template nbFileDropPreview
                let-files
                let-remove="remove"
                let-url="url">
                <div class="logo">
                    <img [src]="url(files[0])"
                        alt="The selected logo" />
                    <button nbButton
                        ghost
                        type="button"
                        aria-label="Remove the logo"
                        (click)="remove(files[0])">
                        <nb-icon icon="close-outline"
                            pack="essentials" />
                    </button>
                </div>
            </ng-template>
        </nb-file-drop>
    </nb-card-body>
</nb-card>
`,"file-drop/file-drop-preview.component.scss":`.logo {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;

    img {
        max-height: 6rem;
        max-width: 100%;
    }
}
`};function A(e,t){if(e&1&&bv(0,`ngd-file-drop-examples`,3),e&2){let o=SS(),n=o.$implicit,q=o.host;wv(`id`,n)(`host`,q)}}function U(e,t){if(e&1&&hS(0,A,1,2,`ngd-file-drop-examples`,3),e&2){let n=t.$implicit;mS(n.split(`/`)[0]===`file-drop`?0:-1)}}var u=class e{constructor(){this.frame=P;this.components=E;this.tab=kt()}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-forms-file-drop-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(T)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,n){o&1&&(av(0,U,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),o&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G,c],encapsulation:2})}};export{u as default};