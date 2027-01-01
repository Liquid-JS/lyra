import{t as m}from"./chunk-CeZh7NJr.js";import{t as r}from"./chunk-Dcp_KcrE.js";import{a as _e,n as Be}from"./chunk-BY7pfAXp.js";import"./chunk-DBgoAeUm.js";import"./chunk-CGF25znS.js";import{a as ce,t as K}from"./chunk-Crrl4z6c.js";import"./chunk-CMW-r7Gq.js";import"./chunk-BG7Yues7.js";import"./chunk-gK_E7W90.js";import"./chunk-Kbzpo6q8.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{n as kt,t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import"./chunk-CCl9gNau.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";import"./chunk-BTpqtd04.js";import"./chunk-3EKFpS0w.js";import"./chunk-C1taJ54X.js";import"./chunk-D5CxVmFj.js";function j(n,t){n&1&&Ov(0,`nb-icon-showcase`)}function M(n,t){n&1&&Ov(0,`nb-icon-colors`)}function G(n,t){if(n&1&&(jd(0),MS(1,j,1,0,`nb-icon-showcase`)(2,M,1,0,`nb-icon-colors`),Ea()),n&2){let e,o=BS();gC(),NS((e=o.id())===`icon/icon-showcase.component`?1:e===`icon/icon-colors.component`?2:-1)}}var d=class n{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-icon-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,o){e&1&&mv(0,G,3,1,`ng-container`,0),e&2&&Rv(`ngdExampleEnvironment`,o.providers)(`ngdExampleEnvironmentHost`,o.host())},dependencies:[Be,r,m],encapsulation:2})}};var P={type:`tabs`,name:`Icon`,slag:`more_icon`,description:`## NbIconComponent

Renders an SVG or font icon from a registered icon pack.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var _=[{kind:`component`,name:`NbIconComponent`,selector:`nb-icon`,module:`@liquid-js/lyr-core`,projects:!1,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`icon-font-size`,description:``,value:`1.25rem`},{name:`icon-line-height`,description:``,value:`1`},{name:`icon-width`,description:``,value:`1em`},{name:`icon-height`,description:``,value:`1em`},{name:`icon-svg-vertical-align`,description:``,value:`top`},{name:`icon-basic-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`icon-primary-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`icon-info-color`,description:``,value:`#0095ff`,parent:`color-info-default`},{name:`icon-success-color`,description:``,value:`#03ce86`,parent:`color-success-default`},{name:`icon-warning-color`,description:``,value:`#ffaa00`,parent:`color-warning-default`},{name:`icon-danger-color`,description:``,value:`#ff3d71`,parent:`color-danger-default`},{name:`icon-control-color`,description:``,value:`#ffffff`,parent:`color-basic-100`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`icon/icon-showcase.component`,files:[`icon/icon-showcase.component.ts`,`icon/icon-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Colored Icons`,id:`icon/icon-colors.component`,files:[`icon/icon-colors.component.ts`,`icon/icon-colors.component.html`,`icon/icon-colors.component.scss`]}}],props:[{name:`config`,isDocsPrivate:!0,shortDescription:`All the icon's inputs as one object, or just the icon's name as a string; an object replaces the separate inputs
entirely.`,kind:`input`,type:`string | NbIconConfig`,isStatic:!1,required:null,control:{kind:`text`}},{name:`icon`,isDocsPrivate:!1,shortDescription:`The icon's name in its pack.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},sample:`star-outline`},{name:`iconStyle`,shortDescription:"Draws the icon in a style, `outline` or `filled`, where its pack has the icon in both, e.g. `star-outline` as\n`star` with `filled`. A pack names its styles as Lyra's does, or by its own `styledName` (see `NbIconPackParams`).\nUnset, the icon takes its config's `iconStyle`, then the app's `iconStyle` (`NbComponentDefaults`); `null` draws\nit as named whatever those are. Menus and tabs draw a selected item's icon in the `selectedIconStyle` default\nthis way, and its own `selectedIcon` with `null`.",kind:`input`,type:`NbIconStyle | null`,isStatic:!1,required:null,control:{kind:`select`,options:[`outline`,`filled`]}},{name:`options`,shortDescription:`Settings the icon pack supports, e.g. an animation.`,kind:`input`,type:`NbIconOptions`,isStatic:!1,required:null},{name:`pack`,shortDescription:`The pack to take the icon from; the default pack when unset. Throws when no pack is registered as the default.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`status`,shortDescription:`Colours the icon with a status colour.`,kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0}}],methods:[],slag:`nbiconcomponent`,overview:[{type:`text`,content:[{source:`## NbIconComponent

Renders an SVG or font icon from a registered icon pack.`,title:`NbIconComponent`,fragment:`nbiconcomponent`}]},{type:`text`,content:[{source:"Uses the icons of `@liquid-js/lyr-icons` by default, once they're registered.",title:`Uses the`,fragment:`uses-the`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`icon/icon-showcase.component`,files:[`icon/icon-showcase.component.ts`,`icon/icon-showcase.component.html`]}},{type:`text`,content:[{source:`\`\`\`html
<nb-icon icon="star"></nb-icon>
\`\`\`
### Installation

Import \`NbIconComponent\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbIconComponent],
})
export class PageComponent { }
\`\`\`

By default Lyra comes only with the icons its components use. The rest of its icons ship as a separate package,
\`@liquid-js/lyr-icons\`:
\`\`\`sh
npm i @liquid-js/lyr-icons
\`\`\`
Register it in the application's providers, which makes it the default pack:
\`\`\`ts
import { provideNbIcons } from '@liquid-js/lyr-icons/all';

bootstrapApplication(AppComponent, { providers: [provideNbTheme(), provideNbIcons()] });
\`\`\`
All the icons are in the [icon browser](icons/browse-icons); an app's own icons can join the pack, see
[Register Icon Packs](icons/register-icon-packs).

### Usage

\`status\` colours the icon:
\`\`\`html
<nb-icon icon="star" status="warning"></nb-icon>
\`\`\``,title:`html Installation`,fragment:`html-installation`}]},{type:`stacked-example`,content:{name:`Colored Icons`,id:`icon/icon-colors.component`,files:[`icon/icon-colors.component.ts`,`icon/icon-colors.component.html`,`icon/icon-colors.component.scss`]}},{type:`text`,content:[{source:'`pack` takes the icon from a pack other than the default one:\n```html\n<nb-icon icon="star" pack="font-awesome"></nb-icon>\n```\nAn SVG pack\'s icon that isn\'t there shows nothing; in dev mode the console names it, once, with its pack and any\nother pack that has it.\n\n`iconStyle` draws the icon in another style where its pack has it, e.g. filled for a selected item; `null` draws it\nas named, whatever the app\'s `iconStyle` default:\n```html\n<nb-icon icon="star-outline" iconStyle="filled"></nb-icon>\n```\n\n`options` passes settings the icon pack supports, if any:\n\n```html\n<nb-icon icon="star" [options]="{ animation: { type: \'zoom\' } }"></nb-icon>\n```\n\nThe icons animate with `zoom`, `pulse`, `shake` or `flip`; `infinite: true` repeats it, and `hover: false` plays it\nright away instead of on hover:\n\n```html\n<nb-icon icon="heart-outline" [options]="{ animation: { type: \'pulse\', infinite: true, hover: false } }"></nb-icon>\n```\n\nA font icon\'s name or character, e.g. a ligature font\'s `edit`, is hidden from screen readers, so it doesn\'t join the\nname of the button or item the icon is in. An icon that means something on its own takes a label, e.g.\n`role="img" aria-label="Overdue"`.',title:`pack takes`,fragment:`pack-takes`}]}]},{kind:`service`,name:`NbIconLibraries`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbIconLibraries`],isStatic:!1,params:[]},{name:`getFontIcon`,isDocsPrivate:!1,shortDescription:"An icon of a font pack (the default one when `pack` is unset). A font pack holds no icons, so any name gives one.\nThrows when the pack isn't registered or isn't a font pack.",description:``,type:[`NbIconDefinition`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`pack`,type:`string`,shortDescription:``,description:``}]},{name:`getIcon`,isDocsPrivate:!1,shortDescription:"An icon of a pack of either type, as `getSvgIcon` and `getFontIcon` give it.",description:``,type:[`NbIconDefinition | undefined`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`pack`,type:`string`,shortDescription:``,description:``},{name:`style`,type:`NbIconStyle`,shortDescription:``,description:"the style to use where the pack has the icon in both, see `NbComponentDefaults.iconStyle`"}]},{name:`getPack`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbIconPack | undefined`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``}]},{name:`getSvgIcon`,isDocsPrivate:!1,shortDescription:"An icon of an SVG pack (the default one when `pack` is unset), or `undefined` when the pack doesn't have it. Throws\nwhen the pack isn't registered or isn't an SVG pack.",description:``,type:[`NbIconDefinition | undefined`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`pack`,type:`string`,shortDescription:``,description:``}]},{name:`registerFontPack`,isDocsPrivate:!1,shortDescription:"Registers a font pack, or replaces the one of that name. A font icon is drawn by its classes (`packClass` and the\nname, with `iconClassPrefix`), with the name as its content when the font uses ligatures.",description:``,type:[`void`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`params`,type:`NbFontIconPackParams`,shortDescription:``,description:``}]},{name:`registerSvgIconDefaults`,isDocsPrivate:!1,shortDescription:"Adds icons to a registered SVG pack where it has none of the name, keeping those it has, e.g. an app's own for a\nlibrary's components, which add their icons to the `essentials` pack this way.",description:``,type:[`void`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`icons`,type:`NbIcons`,shortDescription:``,description:``}]},{name:`registerSvgIcons`,isDocsPrivate:!1,shortDescription:"Adds icons to an SVG pack, or replaces ones of the same name: `NbIcon`s, or markup the pack makes icons of (whole\nSVG files, unless the pack says otherwise with `createIcon`). An SVG file can be imported as text with\n`import vegan from './vegan.svg' with { loader: 'text' };`.",description:"A pack that isn't registered yet is made, with `params` or none; when `registerSvgPack` registers it later, it\nkeeps these icons. `params` go over the pack's own, e.g. a `styledName` for a pack that names its styles otherwise.\n\n```ts\niconLibraries.registerSvgIcons('icons', { vegan, 'gluten-free': glutenFree });\n```",type:[`void`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`icons`,type:`NbIcons`,shortDescription:``,description:``},{name:`params`,type:`NbIconPackParams`,shortDescription:``,description:``}]},{name:`registerSvgPack`,isDocsPrivate:!1,shortDescription:"Registers an SVG pack, or replaces the one of that name; `icons` maps names to `NbIcon`s or markup. Icons that\n`registerSvgIcons` (or `provideNbSvgIcons`) gave the name before the pack was registered stay in it, over the\npack's own of the same name.",description:``,type:[`void`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``},{name:`icons`,type:`NbIcons`,shortDescription:``,description:``},{name:`params`,type:`NbIconPackParams`,shortDescription:``,description:``}]},{name:`setDefaultPack`,isDocsPrivate:!1,shortDescription:`Makes a registered pack the one icons are taken from when no pack is named; throws when it isn't registered.`,description:``,type:[`void`],isStatic:!1,params:[{name:`name`,type:`string`,shortDescription:``,description:``}]}],slag:`nbiconlibraries`,overview:[{type:`text`,content:[{source:`## NbIconLibraries

Registers icon packs for \`nb-icon\`, and looks icons up in them.`,title:`NbIconLibraries`,fragment:`nbiconlibraries`}]},{type:`text`,content:[{source:"The `essentials` pack, with the icons Lyra's components use, is registered from the start; an app's own packs need\nregistering, and `setDefaultPack` names the one `nb-icon` uses when `pack` is unset.\n\nAn SVG pack's icon may be a loader (`() => import('./icons/vegan')`), which loads it the first time it's looked up:\nuntil then the look-up finds nothing, and `nb-icon` shows it once it arrives. A server-rendered page waits for the\nicons it shows, and hands them to the browser with the page, so they show there without loading again.",title:`The essentials`,fragment:`the-essentials`}]}]}];var E={"icon/icon-showcase.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbIconComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-icon-showcase',
    templateUrl: './icon-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbIconComponent]
})
export class IconShowcaseComponent {

    constructor() { }
}
`,"icon/icon-showcase.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-icon icon="heart-outline" />
        <nb-icon icon="star" />
    </nb-card-body>
</nb-card>
`,"icon/icon-colors.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbIconComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-icon-colors',
    templateUrl: './icon-colors.component.html',
    styleUrls: ['./icon-colors.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbIconComponent]
})
export class IconColorsComponent {
}
`,"icon/icon-colors.component.html":`<nb-card>
    <nb-card-body class="example-items-rows">
        <nb-icon icon="heart-outline" />
        <nb-icon icon="heart-outline"
            status="basic" />
        <nb-icon icon="heart-outline"
            status="primary" />
        <nb-icon icon="heart-outline"
            status="info" />
        <nb-icon icon="heart-outline"
            status="success" />
        <nb-icon icon="heart-outline"
            status="warning" />
        <nb-icon icon="heart-outline"
            status="danger" />
        <div class="control-status-example">
            <nb-icon icon="heart-outline"
                status="control" />
        </div>
    </nb-card-body>
</nb-card>
`,"icon/icon-colors.component.scss":`.control-status-example {
    padding: 0.25rem;
    margin: 0.25rem;
}
`};function V(n,t){if(n&1&&Ov(0,`ngd-icon-examples`,3),n&2){let e=BS(),o=e.$implicit,A=e.host;Rv(`id`,o)(`host`,A)}}function F(n,t){if(n&1&&MS(0,V,1,2,`ngd-icon-examples`,3),n&2){let o=t.$implicit;NS(o.split(`/`)[0]===`icon`?0:-1)}}var f=class n{constructor(){this.frame=P;this.components=_;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=iM({type:n,selectors:[[`ngd-components-more-icon-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(E)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,o){e&1&&(mv(0,F,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),e&2&&(gC(),Rv(`frame`,o.frame)(`tab`,o.tab),gC(),Rv(`source`,o.components)(`tabs`,o.frame.tabs)(`tab`,o.tab))},dependencies:[Q,_e,K,d],encapsulation:2})}};export{f as default};