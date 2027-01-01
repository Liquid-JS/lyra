import{t as $}from"./chunk-Dpp67wX7.js";import{t as f}from"./chunk-D4KOlxqO.js";import"./chunk-DfO1xCeU.js";import{t as o}from"./chunk-KiJ33rq6.js";import{a as _e,i as Ye,n as Be,r as Ee}from"./chunk-ZrYJMKdR.js";import"./chunk-KS-nXC4r.js";import"./chunk-CCnsZBR7.js";import"./chunk-CNaT7N0T.js";import"./chunk-BN33hWMu.js";import"./chunk-BwARwfYn.js";import{a as ce,t as K}from"./chunk-C8SDqRt-.js";import"./chunk-DGu7X8l8.js";import"./chunk-BWi7_7_t.js";import"./chunk-CgRHj74O.js";import"./chunk-Decqfp1R.js";import"./chunk-Bxv8DYAf.js";import"./chunk-08KWvCs0.js";import"./chunk-2cEp527k.js";import"./chunk-B719syoS.js";import"./chunk-Ce80mnc6.js";import{n as kt,t as Q}from"./chunk-Ds2d1v0A.js";import"./chunk-Gannlx1g.js";import"./chunk-D5MI1JuB.js";import"./chunk-Bp_mX1al.js";import"./chunk-DudlWmzb.js";import"./chunk-B0CvoBEg.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ft as hr,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-XFVKVA54.js";import"./chunk-DylDBtUf.js";import"./chunk-CUa1i6Lc.js";import"./chunk-CtkrcXcD.js";import"./chunk-D2N1oWE4.js";function M(e,t){e&1&&(jd(0),Ov(1,`router-outlet`),Ea())}function H(e,t){if(e&1&&mv(0,M,2,0,`ng-container`,1),e&2){let r=BS(2);Rv(`ngdExampleRouter`,r.routes)(`ngdExampleRouterUrl`,`/breadcrumbs/breadcrumbs-showcase.component`)}}function O(e,t){e&1&&Ov(0,`nb-breadcrumbs-separator`)}function U(e,t){if(e&1&&(jd(0),MS(1,H,1,2,`ng-container`)(2,O,1,0,`nb-breadcrumbs-separator`),Ea()),e&2){let r,n=BS();gC(),NS((r=n.id())===`breadcrumbs/breadcrumbs-showcase.component`?1:r===`breadcrumbs/breadcrumbs-separator.component`?2:-1)}}var p=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[];this.routes=[{path:`breadcrumbs`,children:Ye(o,{"breadcrumbs-showcase.component":$})}]}static{this.ɵfac=function(r){return new(r||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-breadcrumbs-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`],[4,`ngdExampleRouter`,`ngdExampleRouterUrl`]],template:function(r,n){r&1&&mv(0,U,3,1,`ng-container`,0),r&2&&Rv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,Ee,hr,f],encapsulation:2})}};var q={type:`tabs`,name:`Breadcrumbs`,slag:`navigation_breadcrumbs`,description:`## NbBreadcrumbsComponent

Shows the pages leading to the current one, e.g. above its title. Each \`nb-breadcrumb\` holds a link to a page, and
the last one the current page:`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var L=[{kind:`component`,name:`NbBreadcrumbsComponent`,selector:`nb-breadcrumbs`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-breadcrumbs>
  <nb-breadcrumb><a href="#">Home</a></nb-breadcrumb>
  <nb-breadcrumb><a href="#">Orders</a></nb-breadcrumb>
  <nb-breadcrumb>Order #1042</nb-breadcrumb>
</nb-breadcrumbs>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`breadcrumbs-gap`,description:``,value:`0.5rem`},{name:`breadcrumbs-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`breadcrumbs-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-2-font-family`},{name:`breadcrumbs-text-font-size`,description:``,value:`0.8125rem`,parent:`text-paragraph-2-font-size`},{name:`breadcrumbs-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-2-font-weight`},{name:`breadcrumbs-text-line-height`,description:``,value:`1.125rem`,parent:`text-paragraph-2-line-height`},{name:`breadcrumbs-link-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`breadcrumbs-link-hover-text-color`,description:``,value:`#5c89e4`,parent:`link-text-hover-color`},{name:`breadcrumbs-link-focus-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`breadcrumbs-link-outline-width`,description:``,value:`0.375rem`,parent:`outline-width`},{name:`breadcrumbs-link-outline-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`outline-color`},{name:`breadcrumbs-link-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`breadcrumbs-current-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`breadcrumbs-separator-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`breadcrumbs-separator-icon-size`,description:``,value:`1em`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`breadcrumbs/breadcrumbs-showcase.component`,files:[`breadcrumbs/breadcrumbs-showcase.component.ts`,`breadcrumbs/breadcrumbs-showcase.component.html`,`breadcrumbs/breadcrumbs-showcase.component.scss`]}},{type:`stacked-example`,content:{name:`Custom separator`,id:`breadcrumbs/breadcrumbs-separator.component`,files:[`breadcrumbs/breadcrumbs-separator.component.ts`,`breadcrumbs/breadcrumbs-separator.component.html`,`breadcrumbs/breadcrumbs-separator.component.scss`]}}],props:[{name:`aria-label`,shortDescription:`Names the navigation landmark; "Breadcrumb" by default.`,kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`breadcrumbs`,isDocsPrivate:!1,kind:`property`,type:`Signal<readonly NbBreadcrumbComponent[]>`,isStatic:!1,required:null},{name:`last`,isDocsPrivate:!1,kind:`property`,type:`Signal<NbBreadcrumbComponent | undefined>`,isStatic:!1,required:null},{name:`separatorIcon`,isDocsPrivate:!1,kind:`property`,type:`Signal<string | NbIconConfig | undefined>`,isStatic:!1,required:null},{name:`separatorTemplate`,isDocsPrivate:!1,kind:`property`,type:`Signal<TemplateRef<any> | undefined>`,isStatic:!1,required:null}],methods:[],slag:`nbbreadcrumbscomponent`,overview:[{type:`text`,content:[{source:`## NbBreadcrumbsComponent

Shows the pages leading to the current one, e.g. above its title. Each \`nb-breadcrumb\` holds a link to a page, and
the last one the current page:`,title:`NbBreadcrumbsComponent`,fragment:`nbbreadcrumbscomponent`}]},{type:`text`,content:[{source:`\`\`\`html
<nb-breadcrumbs>
  <nb-breadcrumb><a routerLink="/">Home</a></nb-breadcrumb>
  <nb-breadcrumb><a routerLink="/orders">Orders</a></nb-breadcrumb>
  <nb-breadcrumb>Order #1042</nb-breadcrumb>
</nb-breadcrumbs>
\`\`\``,title:`html Home`,fragment:`html-home`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`breadcrumbs/breadcrumbs-showcase.component`,files:[`breadcrumbs/breadcrumbs-showcase.component.ts`,`breadcrumbs/breadcrumbs-showcase.component.html`,`breadcrumbs/breadcrumbs-showcase.component.scss`]}},{type:`text`,content:[{source:"It's a navigation landmark named \"Breadcrumb\", which `aria-label` changes, with a list of the breadcrumbs. The last one\nis marked as the current page, and the separators are hidden from screen readers. Long trails wrap onto more\nlines.\n\nThe separator is a `/`, or the icon of the app's `breadcrumbs.separatorIcon` default (`provideNbComponentDefaults`),\ne.g. a chevron, as the Windows look gives: `breadcrumbs-separator-icon-size` tall, and mirrored in right-to-left\ntext. An `ng-template` with `nbBreadcrumbSeparator` replaces either, e.g. with an icon of the trail's own; mirror an\narrow in it for right-to-left text yourself, as icons aren't mirrored:",title:`It's a`,fragment:`it-s-a`}]},{type:`stacked-example`,content:{name:`Custom separator`,id:`breadcrumbs/breadcrumbs-separator.component`,files:[`breadcrumbs/breadcrumbs-separator.component.ts`,`breadcrumbs/breadcrumbs-separator.component.html`,`breadcrumbs/breadcrumbs-separator.component.scss`]}}]},{kind:`component`,name:`NbBreadcrumbComponent`,selector:`nb-breadcrumb`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbBreadcrumbComponent`],isStatic:!1,params:[]}],slag:`nbbreadcrumbcomponent`,overview:[{type:`text`,content:[{source:`## NbBreadcrumbComponent

A breadcrumb in \`nb-breadcrumbs\`: a link to a page, or the current page as text.`,title:`NbBreadcrumbComponent`,fragment:`nbbreadcrumbcomponent`}]}]},{kind:`directive`,name:`NbBreadcrumbSeparatorDirective`,selector:`ng-template[nbBreadcrumbSeparator]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[],slag:`nbbreadcrumbseparatordirective`,overview:[{type:`text`,content:[{source:`## NbBreadcrumbSeparatorDirective

Replaces the \`/\` between breadcrumbs, e.g. with an icon.`,title:`NbBreadcrumbSeparatorDirective`,fragment:`nbbreadcrumbseparatordirective`}]},{type:`text`,content:[{source:'```html\n<ng-template nbBreadcrumbSeparator><nb-icon icon="chevron-right-outline" /></ng-template>\n```',title:`html`,fragment:`html`}]}]}];var T={"breadcrumbs/breadcrumbs-showcase.component.ts":`import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbBreadcrumbsComponent,
    NbBreadcrumbComponent
} from '@liquid-js/lyr-core'
import { map } from 'rxjs'

interface Folder {
    [name: string]: Folder
}

const files: Folder = {
    Documents: {
        2026: { Invoices: {}, Contracts: {} },
        2025: { Invoices: {} }
    },
    Photos: { Holidays: {} }
}

@Component({
    selector: 'nb-breadcrumbs-showcase',
    templateUrl: './breadcrumbs-showcase.component.html',
    styleUrls: ['./breadcrumbs-showcase.component.scss'],
    imports: [
        NbBreadcrumbsComponent,
        NbBreadcrumbComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbListItemComponent,
        RouterLink
    ]
})
export class BreadcrumbsShowcaseComponent {
    protected readonly route = inject(ActivatedRoute)

    readonly path = toSignal(this.route.queryParamMap.pipe(map((params) => params.get('path') ?? '')), {
        initialValue: ''
    })

    readonly trail = computed(() => {
        const names = this.path().split('/').filter(Boolean)
        return [
            { name: 'Files', path: '' },
            ...names.map((name, i) => ({ name, path: names.slice(0, i + 1).join('/') }))
        ]
    })

    readonly folders = computed(() => {
        let folder: Folder | undefined = files
        for (const name of this.path().split('/').filter(Boolean)) {
            folder = folder?.[name]
        }
        return Object.keys(folder ?? {})
    })
}
`,"breadcrumbs/breadcrumbs-showcase.component.html":`<nb-card>
    <nb-card-header>
        <nb-breadcrumbs>
            @for (folder of trail(); track folder.path; let last = $last) {
            <nb-breadcrumb>
                @if (last) {
                {{ folder.name }}
                } @else {
                <a routerLink="."
                    [queryParams]="{ path: folder.path || null }">{{ folder.name }}</a>
                }
            </nb-breadcrumb>
            }
        </nb-breadcrumbs>
        <h6>{{ trail().at(-1)?.name }}</h6>
    </nb-card-header>
    <nb-list>
        @for (name of folders(); track name) {
        <nb-list-item>
            <a routerLink="."
                [queryParams]="{ path: path() ? path() + '/' + name : name }">{{ name }}</a>
        </nb-list-item>
        } @empty {
        <nb-list-item class="empty">No folders</nb-list-item>
        }
    </nb-list>
</nb-card>
`,"breadcrumbs/breadcrumbs-showcase.component.scss":`@use "@liquid-js/lyr-core/styles/theming" as *;

h6 {
    margin: 0;
}

.empty {
    color: nb-theme(text-hint-color);
}
`,"breadcrumbs/breadcrumbs-separator.component.ts":`import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbBreadcrumbsComponent,
    NbBreadcrumbComponent,
    NbBreadcrumbSeparatorDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-breadcrumbs-separator',
    templateUrl: './breadcrumbs-separator.component.html',
    styleUrls: ['./breadcrumbs-separator.component.scss'],
    imports: [NbBreadcrumbsComponent, NbBreadcrumbComponent, NbBreadcrumbSeparatorDirective, NbCardComponent, NbCardBodyComponent, NbIconComponent, RouterLink]
})
export class BreadcrumbsSeparatorComponent {}
`,"breadcrumbs/breadcrumbs-separator.component.html":`<nb-card>
    <nb-card-body>
        <nb-breadcrumbs>
            <ng-template nbBreadcrumbSeparator>
                <nb-icon icon="chevron-right-outline" />
            </ng-template>
            <nb-breadcrumb><a routerLink=".">Settings</a></nb-breadcrumb>
            <nb-breadcrumb><a routerLink=".">Team</a></nb-breadcrumb>
            <nb-breadcrumb>Members</nb-breadcrumb>
        </nb-breadcrumbs>
    </nb-card-body>
</nb-card>
`,"breadcrumbs/breadcrumbs-separator.component.scss":`@use "@liquid-js/lyr-core/styles/theming" as *;

// Icons aren't mirrored, so point the arrow the way the text reads.
:host nb-icon {
    @include nb-rtl(transform, scaleX(-1));
}
`};function A(e,t){if(e&1&&Ov(0,`ngd-breadcrumbs-examples`,3),e&2){let r=BS(),n=r.$implicit,j=r.host;Rv(`id`,n)(`host`,j)}}function z(e,t){if(e&1&&MS(0,A,1,2,`ngd-breadcrumbs-examples`,3),e&2){let n=t.$implicit;NS(n.split(`/`)[0]===`breadcrumbs`?0:-1)}}var h=class e{constructor(){this.frame=q;this.components=L;this.tab=kt()}static{this.ɵfac=function(r){return new(r||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-navigation-breadcrumbs-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(T)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(r,n){r&1&&(mv(0,z,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),r&2&&(gC(),Rv(`frame`,n.frame)(`tab`,n.tab),gC(),Rv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,K,p],encapsulation:2})}};export{h as default};