import{t as d}from"./chunk-B-niZ7n2.js";import{t as g$1}from"./chunk-BBDdGgum.js";import"./chunk-gjh-QJ4P.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function I(e,t){e&1&&bv(0,`nb-qr-code-showcase`)}function B(e,t){e&1&&bv(0,`nb-qr-code-download`)}function O(e,t){if(e&1&&(Fd(0),hS(1,I,1,0,`nb-qr-code-showcase`)(2,B,1,0,`nb-qr-code-download`),Ia()),e&2){let o,n=SS();iC(),mS((o=n.id())===`qr-code/qr-code-showcase.component`?1:o===`qr-code/qr-code-download.component`?2:-1)}}var l=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-qr-code-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(o,n){o&1&&av(0,O,3,1,`ng-container`,0),o&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,d,g$1],encapsulation:2})}};var E={type:`tabs`,name:`QR Code`,slag:`components_qr-code`,description:`## NbQrCodeComponent

Shows \`data\` as a QR code, e.g. a link to open on a phone:`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var D=[{kind:`component`,name:`NbQrCodeComponent`,selector:`nb-qr-code`,module:`@liquid-js/lyr-extras/qr-code`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`qr-code/qr-code-showcase.component`,files:[`qr-code/qr-code-showcase.component.ts`,`qr-code/qr-code-showcase.component.html`,`qr-code/qr-code-showcase.component.scss`]}},{type:`stacked-example`,content:{name:`Styles and download`,id:`qr-code/qr-code-download.component`,files:[`qr-code/qr-code-download.component.ts`,`qr-code/qr-code-download.component.html`,`qr-code/qr-code-download.component.scss`]}}],props:[{name:`aria-label`,shortDescription:`Names the image for screen readers; the data by default.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`data`,isDocsPrivate:!1,shortDescription:`The text the code holds, e.g. a URL.`,kind:`input`,type:`string`,isStatic:!1,required:!0,control:{kind:`text`},sample:`https://example.com`},{name:`options`,shortDescription:"Options of `@liquid-js/qr-code-styling`, over the defaults.",kind:`input`,type:`NbQrCodeOptions`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbQrCodeComponent`],isStatic:!1,params:[]},{name:`download`,isDocsPrivate:!1,shortDescription:`Saves the code as a file, in the colours it shows with.`,description:``,type:[`Promise<void>`],isStatic:!1,params:[{name:`{ name = 'qr-code', extension = 'svg' }`,type:`NbQrCodeDownload`,shortDescription:``,description:``}]}],slag:`nbqrcodecomponent`,overview:[{type:`text`,content:[{source:`## NbQrCodeComponent

Shows \`data\` as a QR code, e.g. a link to open on a phone:`,title:`NbQrCodeComponent`,fragment:`nbqrcodecomponent`}]},{type:`text`,content:[{source:'```html\n<nb-qr-code data="https://liquid-js.github.io/lyra/" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`qr-code/qr-code-showcase.component`,files:[`qr-code/qr-code-showcase.component.ts`,`qr-code/qr-code-showcase.component.html`,`qr-code/qr-code-showcase.component.scss`]}},{type:`text`,content:[{source:`### Installation

Install [\`@liquid-js/qr-code-styling\`](https://www.npmjs.com/package/@liquid-js/qr-code-styling), which draws the
code, at 5.7 or later, still a prerelease, which a plain install doesn't pick, and import \`NbQrCodeComponent\` from
\`@liquid-js/lyr-extras/qr-code\`:

\`\`\`bash
npm install '@liquid-js/qr-code-styling@^5.7.0-4' @liquid-js/qrcode-generator
\`\`\`

The library loads when the first code shows. The code also renders on the server, e.g. when a page is
prerendered, so it's in the page as an SVG before scripts run; the library's Node build draws it there and needs:

\`\`\`bash
npm install @xmldom/xmldom
\`\`\`

The server leaves out a logo set by \`options.image\`, which the browser then adds.

### Usage

The code is 10rem wide and scales with its width. It's dark on white, which phones read most reliably, also in
dark themes: set \`color\` and \`background-color\` to change that, keeping a strong contrast.

Its width includes a blank border two modules wide, which scanners need to find the code: on a page that leaves
room around it, e.g. a ticket's white panel, drop it with \`[options]="{ backgroundOptions: { margin: 0 } }"\`.

\`options\` takes the [library's options](https://www.npmjs.com/package/@liquid-js/qr-code-styling), e.g. the dot
shapes, a logo in the middle or a gradient, over the defaults. \`download()\` saves the code as an SVG or an
image in the colours it shows with:`,title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Styles and download`,id:`qr-code/qr-code-download.component`,files:[`qr-code/qr-code-download.component.ts`,`qr-code/qr-code-download.component.html`,`qr-code/qr-code-download.component.scss`]}},{type:`text`,content:[{source:`It's an image named by \`aria-label\`, or by its data without one. In the browser it's drawn on a canvas by the
library, aligned to the screen's pixels and scaled down from a larger drawing, so the modules don't show seams
where their edges fall between pixels; it's drawn again when its size or the theme changes.`,title:`It's an`,fragment:`it-s-an`}]}]}];var S={"qr-code/qr-code-showcase.component.ts":`import { Component } from '@angular/core'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbQrCodeComponent } from '@liquid-js/lyr-extras/qr-code'

@Component({
    selector: 'nb-qr-code-showcase',
    templateUrl: './qr-code-showcase.component.html',
    styleUrls: ['./qr-code-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbQrCodeComponent]
})
export class QrCodeShowcaseComponent {}
`,"qr-code/qr-code-showcase.component.html":`<nb-card>
    <nb-card-body class="scan">
        <nb-qr-code data="https://liquid-js.github.io/lyra/"
            aria-label="Lyra documentation" />
        <p>Scan the code to open the documentation on your phone.</p>
    </nb-card-body>
</nb-card>
`,"qr-code/qr-code-showcase.component.scss":`.scan {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

p {
    margin: 0;
}
`,"qr-code/qr-code-download.component.ts":`import { Component } from '@angular/core'
import {
    NbButtonComponent,
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbCardActionsComponent
} from '@liquid-js/lyr-core'
import { NbQrCodeComponent, NbQrCodeOptions } from '@liquid-js/lyr-extras/qr-code'

@Component({
    selector: 'nb-qr-code-download',
    templateUrl: './qr-code-download.component.html',
    styleUrls: ['./qr-code-download.component.scss'],
    imports: [NbButtonComponent, NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbCardActionsComponent, NbQrCodeComponent]
})
export class QrCodeDownloadComponent {
    readonly options: NbQrCodeOptions = {
        dotsOptions: { type: 'rounded' },
        cornersSquareOptions: { type: 'extra-rounded' },
        cornersDotOptions: { type: 'dot' }
    }
}
`,"qr-code/qr-code-download.component.html":`<nb-card>
    <nb-card-body>
        <nb-qr-code #code
            data="https://github.com/Liquid-JS/lyra"
            aria-label="Lyra on GitHub"
            [options]="options" />
    </nb-card-body>
    <nb-card-footer>
        <nb-card-actions>
            <button nbButton
                size="small"
                (click)="code.download({ name: 'lyra', extension: 'svg' })">Download SVG</button>
            <button nbButton
                size="small"
                (click)="code.download({ name: 'lyra', extension: 'png' })">Download PNG</button>
        </nb-card-actions>
    </nb-card-footer>
</nb-card>
`,"qr-code/qr-code-download.component.scss":`@use "@liquid-js/lyr-core/styles/theming" as *;

// A dark shade keeps the contrast phones need.
nb-qr-code {
    color: nb-theme(color-primary-700);
}
`};function F(e,t){if(e&1&&bv(0,`ngd-qr-code-examples`,3),e&2){let o=SS(),n=o.$implicit,P=o.host;wv(`id`,n)(`host`,P)}}function M(e,t){if(e&1&&hS(0,F,1,2,`ngd-qr-code-examples`,3),e&2){let n=t.$implicit;mS(n.split(`/`)[0]===`qr-code`?0:-1)}}var g=class e{constructor(){this.frame=E;this.components=D;this.tab=kt()}static{this.ɵfac=function(o){return new(o||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-extras-components-qr-code-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(S)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(o,n){o&1&&(av(0,M,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),o&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G,l],encapsulation:2})}};export{g as default};