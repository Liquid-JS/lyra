import{t as v}from"./chunk-Cx6e9i7i.js";import"./chunk-DM7xxpd6.js";import{a as _e,n as Be}from"./chunk-BY7pfAXp.js";import"./chunk-DBgoAeUm.js";import"./chunk-CGF25znS.js";import{a as ce,t as K}from"./chunk-Crrl4z6c.js";import"./chunk-CMW-r7Gq.js";import"./chunk-BG7Yues7.js";import"./chunk-gK_E7W90.js";import"./chunk-Kbzpo6q8.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{n as kt,t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import"./chunk-CCl9gNau.js";import{Co as jd,Li as NS,Ni as MS,No as mv,To as kd,Ui as Ov,Ur as BS,Zo as u2,ai as Ea,ki as LN,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";import"./chunk-BTpqtd04.js";import"./chunk-3EKFpS0w.js";import"./chunk-C1taJ54X.js";import"./chunk-D5CxVmFj.js";function F(e,o){e&1&&Ov(0,`nb-skeleton-showcase`)}function A(e,o){if(e&1&&(jd(0),MS(1,F,1,0,`nb-skeleton-showcase`),Ea()),e&2){let t=BS();gC(),NS(t.id()===`skeleton/skeleton-showcase.component`?1:-1)}}var c=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-skeleton-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&mv(0,A,2,1,`ng-container`,0),n&2&&Rv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,v],encapsulation:2})}};var D={type:`tabs`,name:`Skeleton`,slag:`more_skeleton`,description:`## NbSkeletonDirective

Shows an element as a placeholder while its content loads: the content is hidden and the element's own box is
painted, with a shimmer whose waves move across the page at a steady pace, over all placeholders as one.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var E=[{kind:`directive`,name:`NbSkeletonDirective`,selector:`[nbSkeleton]`,module:`@liquid-js/lyr-core`,playground:[{markup:`<p><span nbSkeleton>Alex Smith leads the design team, and joined in March after six years at a studio in Leeds.</span></p>`}],description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`skeleton-background-color`,description:``,value:`rgba(143, 155, 179, 0.24)`,parent:`color-basic-transparent-300`},{name:`skeleton-highlight-color`,description:``,value:`rgba(255, 255, 255, 0.75)`},{name:`skeleton-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`skeleton/skeleton-showcase.component`,files:[`skeleton/skeleton-showcase.component.ts`,`skeleton/skeleton-showcase.component.html`]}}],props:[{name:`nbSkeleton`,shortDescription:"Whether the element shows as a placeholder; on its own, `nbSkeleton` always does.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0,property:`loading`},{name:`nbSkeletonShape`,shortDescription:"The placeholder's shape: `text` (default) follows the element, `circle` rounds it.",kind:`input`,type:`'text' | 'circle'`,isStatic:!1,required:null,control:{kind:`select`,options:[`text`,`circle`]},default:`text`,property:`shape`},{name:`nbSkeletonWidth`,shortDescription:"The width of an element with no content yet, e.g. `8rem` or `60%`.",kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`width`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbSkeletonDirective`],isStatic:!1,params:[]}],slag:`nbskeletondirective`,overview:[{type:`text`,content:[{source:`## NbSkeletonDirective

Shows an element as a placeholder while its content loads: the content is hidden and the element's own box is
painted, with a shimmer whose waves move across the page at a steady pace, over all placeholders as one.`,title:`NbSkeletonDirective`,fragment:`nbskeletondirective`}]},{type:`text`,content:[{source:"```html\n<h3 [nbSkeleton]=\"!user\">{{ user?.name ?? 'Jane Doe' }}</h3>\n```",title:`html {{`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`skeleton/skeleton-showcase.component`,files:[`skeleton/skeleton-showcase.component.ts`,`skeleton/skeleton-showcase.component.html`]}},{type:`text`,content:[{source:'The placeholder takes the shape of the content, so give it sample content while loading, e.g. a typical name. On an\ninline element, such as a `span` in a paragraph, each line of text is its own bar. `nbSkeletonShape="circle"`\nrounds it, e.g. for an avatar, and `nbSkeletonWidth` sizes an element with no content yet.\n\nWhile loading, the element is `inert`: its sample content can\'t be focused or clicked, and assistive technologies\nskip it. Tell them the region is loading on the region itself, e.g. with `aria-busy="true"`. The shimmer stands\nstill when the user prefers reduced motion.',title:`The placeholder`,fragment:`the-placeholder`}]}]}];var P={"skeleton/skeleton-showcase.component.ts":`import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent,
    NbSkeletonDirective
} from '@liquid-js/lyr-core'

interface Profile {
    name: string
    initials: string
    role: string
    bio: string
}

@Component({
    selector: 'nb-skeleton-showcase',
    templateUrl: './skeleton-showcase.component.html',
    styles: \`
    .profile {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
    }

    .avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: none;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      background: var(--color-primary-default);
      color: var(--text-control-color);
    }

    h3 {
      margin: 0;
    }

    p {
      margin: 0.5rem 0 0;
    }
  \`,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbButtonComponent, NbSkeletonDirective]
})
export class SkeletonShowcaseComponent {
    readonly profile = signal<Profile | undefined>(undefined)

    /** What a profile looks like while it loads. */
    readonly sample: Profile = {
        name: 'Jane Doe',
        initials: 'JD',
        role: 'Product designer',
        bio: 'Designs the onboarding and billing pages, and looks after the design system and its documentation.'
    }

    constructor() {
        this.reload()
    }

    reload() {
        this.profile.set(undefined)
        setTimeout(
            () =>
                this.profile.set({
                    name: 'Alex Smith',
                    initials: 'AS',
                    role: 'Support engineer',
                    bio: 'Answers questions about accounts and invoices, and writes the help centre articles on billing.'
                }),
            2000
        )
    }
}
`,"skeleton/skeleton-showcase.component.html":`<nb-card>
    <nb-card-body [attr.aria-busy]="!profile()">
        @let shown = profile() ?? sample;
        <div class="profile">
            <div class="avatar"
                [nbSkeleton]="!profile()"
                nbSkeletonShape="circle">{{ shown.initials }}</div>
            <div>
                <h3 class="subtitle"><span [nbSkeleton]="!profile()">{{ shown.name }}</span></h3>
                <div class="caption"><span [nbSkeleton]="!profile()">{{ shown.role }}</span></div>
                <p class="paragraph"><span [nbSkeleton]="!profile()">{{ shown.bio }}</span></p>
            </div>
        </div>
    </nb-card-body>
    <nb-card-footer>
        <button nbButton
            size="small"
            [disabled]="!profile()"
            (click)="reload()">Reload</button>
    </nb-card-footer>
</nb-card>
`};function B(e,o){if(e&1&&Ov(0,`ngd-skeleton-examples`,3),e&2){let n=BS(),t=n.$implicit,T=n.host;Rv(`id`,t)(`host`,T)}}function W(e,o){if(e&1&&MS(0,B,1,2,`ngd-skeleton-examples`,3),e&2){let t=o.$implicit;NS(t.split(`/`)[0]===`skeleton`?0:-1)}}var g=class e{constructor(){this.frame=D;this.components=E;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-more-skeleton-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(P)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(mv(0,W,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),n&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,c],encapsulation:2})}};export{g as default};