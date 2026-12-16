import{t as f}from"./chunk-5lqRAXil.js";import{t as I}from"./chunk-C-GoF0Va.js";import{t as d$1}from"./chunk-ZkntDQMB.js";import{t as f$1}from"./chunk-B4FfQG0b.js";import{t as P}from"./chunk-tUtAkvGP.js";import{t as w}from"./chunk-DupagTmF.js";import"./chunk-DM07MOw4.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G$1}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-XgZ26Oxp.js";import"./chunk-D0ogMWiU.js";import"./chunk-CcsaaL_b.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function A(e,o){e&1&&bv(0,`nb-stepper-showcase`)}function O(e,o){e&1&&bv(0,`nb-stepper-validation`)}function j(e,o){e&1&&bv(0,`nb-stepper-vertical`)}function U(e,o){e&1&&bv(0,`nb-stepper-disabled-step-nav`)}function V(e,o){e&1&&bv(0,`nb-stepper-linear`)}function G(e,o){e&1&&bv(0,`nb-stepper-step-change-event`)}function R(e,o){if(e&1&&(Fd(0),hS(1,A,1,0,`nb-stepper-showcase`)(2,O,1,0,`nb-stepper-validation`)(3,j,1,0,`nb-stepper-vertical`)(4,U,1,0,`nb-stepper-disabled-step-nav`)(5,V,1,0,`nb-stepper-linear`)(6,G,1,0,`nb-stepper-step-change-event`),Ia()),e&2){let t,n=SS();iC(),mS((t=n.id())===`stepper/stepper-showcase.component`?1:t===`stepper/stepper-validation.component`?2:t===`stepper/stepper-vertical.component`?3:t===`stepper/stepper-disabled-step-nav.component`?4:t===`stepper/stepper-linear.component`?5:t===`stepper/stepper-step-change-event.component`?6:-1)}}var d=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-stepper-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,n){t&1&&av(0,R,7,1,`ng-container`,0),t&2&&wv(`ngdExampleEnvironment`,n.providers)(`ngdExampleEnvironmentHost`,n.host())},dependencies:[Be,f,I,d$1,f$1,P,w],encapsulation:2})}};var q={type:`tabs`,name:`Stepper`,slag:`global_stepper`,description:`## NbStepperComponent

Steps through a process one \`nb-step\` at a time: numbered labels in a header, with the selected step's content
under them.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var T=[{kind:`component`,name:`NbStepperComponent`,selector:`nb-stepper`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-stepper>
  <nb-step label="Account">Create your account.</nb-step>
  <nb-step label="Details">Add your details.</nb-step>
  <nb-step label="Done">You're all set.</nb-step>
</nb-stepper>`}],projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`stepper-step-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`stepper-step-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-paragraph-font-family`},{name:`stepper-step-text-font-size`,description:``,value:`0.9375rem`,parent:`text-paragraph-font-size`},{name:`stepper-step-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`stepper-step-text-line-height`,description:``,value:`1.25rem`,parent:`text-paragraph-line-height`},{name:`stepper-step-active-text-color`,description:``,value:`#2955b1`,parent:`text-primary-active-color`},{name:`stepper-step-completed-text-color`,description:``,value:`#3469d1`,parent:`text-primary-color`},{name:`stepper-step-index-border-color`,description:``,value:`#e4e9f2`,parent:`border-basic-color-4`},{name:`stepper-step-index-border-style`,description:``,value:`solid`},{name:`stepper-step-index-border-width`,description:``,value:`1px`},{name:`stepper-step-index-border-radius`,description:``,value:`50%`},{name:`stepper-step-index-width`,description:``,value:`2rem`},{name:`stepper-step-index-active-border-color`,description:``,value:`#2955b1`,parent:`color-primary-active`},{name:`stepper-step-index-completed-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`stepper-step-index-completed-border-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`stepper-step-index-completed-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`stepper-connector-background-color`,description:``,value:`#e4e9f2`,parent:`border-basic-color-4`},{name:`stepper-connector-completed-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`stepper-horizontal-step-margin`,description:``,value:`1rem`},{name:`stepper-horizontal-connector-margin`,description:``,value:`1rem`},{name:`stepper-vertical-connector-margin`,description:``,value:`1rem`},{name:`stepper-vertical-connector-length`,description:``,value:`2rem`},{name:`stepper-step-content-padding`,description:``,value:`1.25rem`},{name:`stepper-step-content-small-padding`,description:``,value:`1.25rem,0`},{name:`stepper-step-outline-width`,description:``,value:`0.375rem`,parent:`outline-width`},{name:`stepper-step-outline-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`outline-color`}]}],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`stepper/stepper-showcase.component`,files:[`stepper/stepper-showcase.component.ts`,`stepper/stepper-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Linear`,id:`stepper/stepper-linear.component`,files:[`stepper/stepper-linear.component.ts`,`stepper/stepper-linear.component.html`]}},{type:`stacked-example`,content:{name:`Validation`,id:`stepper/stepper-validation.component`,files:[`stepper/stepper-validation.component.ts`,`stepper/stepper-validation.component.html`]}},{type:`stacked-example`,content:{name:`Vertical`,id:`stepper/stepper-vertical.component`,files:[`stepper/stepper-vertical.component.ts`,`stepper/stepper-vertical.component.html`]}},{type:`stacked-example`,content:{name:`Disabled steps navigation`,id:`stepper/stepper-disabled-step-nav.component`,files:[`stepper/stepper-disabled-step-nav.component.ts`,`stepper/stepper-disabled-step-nav.component.html`,`stepper/stepper-disabled-step-nav.component.scss`]}},{type:`stacked-example`,content:{name:`Step change event`,id:`stepper/stepper-step-change-event.component`,files:[`stepper/stepper-step-change-event.component.ts`,`stepper/stepper-step-change-event.component.html`,`stepper/stepper-step-change-event.component.scss`]}}],props:[{name:`compact`,shortDescription:`On a narrow screen, up to 576 px wide, shows the current step's label alone, under the steps' indexes, so any
number of steps fits across a phone; on by default. Off, a horizontal stepper keeps every label there, for a few
short ones.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`disableStepNavigation`,shortDescription:"The steps in the header can't be picked; the user moves with `nbStepperPrevious` and `nbStepperNext` buttons.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`finished`,shortDescription:`Shows every step completed and none current, once the user is through them.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`linear`,shortDescription:`A step can be reached only once the steps before it are completed; on by default.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`orientation`,shortDescription:"Across (`horizontal`, the default) or down.",kind:`input`,type:`NbStepperOrientation`,isStatic:!1,required:null,control:{kind:`select`,options:[`vertical`,`horizontal`]},default:`horizontal`},{name:`selectedIndex`,shortDescription:`Selected step index. It supports two-way binding; a change from outside is applied like a step selection, so
a linear stepper reverts to the current step when the steps before the new one aren't completed.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`selectedIndexChange`,shortDescription:"Emits when `selectedIndex` changes.",kind:`output`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:0},{name:`stepChange`,shortDescription:`Emits after another step is selected, or the stepper is reset, with the step and the one left.`,kind:`output`,type:`NbStepChangeEvent`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbStepperComponent`],isStatic:!1,params:[]},{name:`changeStep`,isDocsPrivate:!1,shortDescription:"Selects a step the user picked in the header, unless `disableStepNavigation`.",description:``,type:[`void`],isStatic:!1,params:[{name:`step`,type:`NbStepComponent`,shortDescription:``,description:``}]},{name:`getStepNumber`,isDocsPrivate:!0,shortDescription:``,description:``,type:[`number`],isStatic:!1,params:[{name:`index`,type:`number`,shortDescription:``,description:``}]},{name:`getStepTemplate`,isDocsPrivate:!0,shortDescription:``,description:``,type:[`TemplateRef<unknown> | undefined`],isStatic:!1,params:[{name:`step`,type:`NbStepComponent`,shortDescription:``,description:``}]},{name:`hasVisibleStepBefore`,isDocsPrivate:!0,shortDescription:``,description:``,type:[`boolean`],isStatic:!1,params:[{name:`index`,type:`number`,shortDescription:``,description:``}]},{name:`isStepDone`,isDocsPrivate:!0,shortDescription:``,description:``,type:[`boolean`],isStatic:!1,params:[{name:`step`,type:`NbStepComponent`,shortDescription:``,description:``}]},{name:`isStepSelected`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`boolean`],isStatic:!1,params:[{name:`step`,type:`NbStepComponent`,shortDescription:``,description:``}]},{name:`next`,isDocsPrivate:!1,shortDescription:`Selects the next step that isn't hidden, if the stepper allows it.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`previous`,isDocsPrivate:!1,shortDescription:`Selects the previous step that isn't hidden.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`reset`,isDocsPrivate:!1,shortDescription:"Goes back to the first step and resets every step and its `stepControl`; emits `stepChange`.",description:``,type:[`void`],isStatic:!1,params:[]},{name:`selectIndex`,isDocsPrivate:!1,shortDescription:"Selects the step at the index, if the stepper allows it, and emits `stepChange`. Leaving the current step marks\nit as visited, whether or not the move goes through.",description:``,type:[`void`],isStatic:!1,params:[{name:`index`,type:`number`,shortDescription:``,description:``}]},{name:`selectStep`,isDocsPrivate:!1,shortDescription:`Selects the step, if the stepper allows it.`,description:``,type:[`void`],isStatic:!1,params:[{name:`step`,type:`NbStepComponent`,shortDescription:``,description:``}]}],slag:`nbsteppercomponent`,overview:[{type:`text`,content:[{source:`## NbStepperComponent

Steps through a process one \`nb-step\` at a time: numbered labels in a header, with the selected step's content
under them.`,title:`NbStepperComponent`,fragment:`nbsteppercomponent`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`stepper/stepper-showcase.component`,files:[`stepper/stepper-showcase.component.ts`,`stepper/stepper-showcase.component.html`]}},{type:`text`,content:[{source:`### Installation

Import \`NbStepperComponent\`, \`NbStepComponent\` into your standalone component:
\`\`\`ts
@Component({
  imports: [NbStepperComponent, NbStepComponent],
})
export class PageComponent { }
\`\`\`

### Usage

A step's \`label\` is text, or a template for anything else, inside its \`nb-step\`, so steps made with \`@for\` are a step
each:
\`\`\`html
<nb-stepper orientation="horizontal">
  <nb-step label="Step one">
    ...
  </nb-step>
  <nb-step [label]="stepLabel">
    <ng-template #stepLabel>
      <div>Step two</div>
    </ng-template>
    ...
  </nb-step>
</nb-stepper>
\`\`\`

The stepper is \`linear\` by default: a step can be reached only once the steps before it are completed, so the
user can go back, but forward only one step at a time. A step is completed once the user has left it, or when
it's marked \`completed\`; \`linear="false"\` lets the user pick any step.`,title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Linear`,id:`stepper/stepper-linear.component`,files:[`stepper/stepper-linear.component.ts`,`stepper/stepper-linear.component.html`]}},{type:`text`,content:[{source:`With a form as a step's \`stepControl\`, the step is completed only while the form is valid, so a linear stepper
moves on only when it is:
\`\`\`html
<nb-stepper orientation="horizontal">
  <nb-step label="Step one" [stepControl]="form">
    <form [formGroup]="form">
      ...
    </form>
  </nb-step>
  ...
</nb-stepper>
\`\`\``,title:`With a`,fragment:`with-a`}]},{type:`stacked-example`,content:{name:`Validation`,id:`stepper/stepper-validation.component`,files:[`stepper/stepper-validation.component.ts`,`stepper/stepper-validation.component.html`]}},{type:`text`,content:[{source:"The steps run across (`horizontal`, the default) or down (`vertical`):",title:`The steps`,fragment:`the-steps`}]},{type:`stacked-example`,content:{name:`Vertical`,id:`stepper/stepper-vertical.component`,files:[`stepper/stepper-vertical.component.ts`,`stepper/stepper-vertical.component.html`]}},{type:`text`,content:[{source:"The steps in the header are buttons: a click, Enter or Space selects one. `disableStepNavigation` turns that off,\nso the user moves only with `nbStepperPrevious` and `nbStepperNext` buttons.",title:`The steps`,fragment:`the-steps`}]},{type:`stacked-example`,content:{name:`Disabled steps navigation`,id:`stepper/stepper-disabled-step-nav.component`,files:[`stepper/stepper-disabled-step-nav.component.ts`,`stepper/stepper-disabled-step-nav.component.html`,`stepper/stepper-disabled-step-nav.component.scss`]}},{type:`text`,content:[{source:'Once the user is through, e.g. after a booking, `finished` shows every step completed and none current:\n```html\n<nb-stepper [finished]="booked()">…</nb-stepper>\n```\n\nGoing back to a step keeps the steps after it completed. To start over, e.g. when the user cancels a booking,\n`reset()` goes back to the first step and clears every step and its `stepControl`:\n```ts\nreadonly stepper = viewChild.required(NbStepperComponent)\n\ncancel() {\n  this.stepper().reset()\n}\n```\n\nOn a narrow screen, up to 576 px wide, a horizontal stepper shows only the current step\'s label, under the steps\'\nindexes, so any number of steps fits across a phone; the other labels are still there for assistive technologies.\n`compact="false"` keeps every label, for a few short ones:\n```html\n<nb-stepper compact="false">…</nb-stepper>\n```\n\nSteps without content show how far along something is, e.g. an order\'s stages: the stepper is its steps alone.\n`disableStepNavigation` keeps them from being chosen:\n```html\n<nb-stepper [selectedIndex]="2" disableStepNavigation>\n  <nb-step label="Ordered" [completed]="true" />\n  <nb-step label="Packed" [completed]="true" />\n  <nb-step label="Shipped" />\n</nb-stepper>\n```\n\nA plan not yet under way, e.g. a route before the swim starts, has no current step: `[selectedIndex]="-1"` shows every\nstep as to come, until it\'s set to one.\n\n`stepChange` emits an `NbStepChangeEvent` with the step selected and the one left:',title:`Once the`,fragment:`once-the`}]},{type:`stacked-example`,content:{name:`Step change event`,id:`stepper/stepper-step-change-event.component`,files:[`stepper/stepper-step-change-event.component.ts`,`stepper/stepper-step-change-event.component.html`,`stepper/stepper-step-change-event.component.scss`]}}]},{kind:`component`,name:`NbStepComponent`,selector:`nb-step`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`completed`,shortDescription:"Marks the step as completed, whether or not it was visited or its `stepControl` is valid.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`content`,shortDescription:`The step's content, which the stepper renders while the step is selected.`,kind:`property`,type:`Signal<TemplateRef<any>>`,isStatic:!1,required:null},{name:`hidden`,shortDescription:"Leaves the step out: it isn't shown or numbered, and `next` and `previous` skip it.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`interacted`,shortDescription:`Whether the step was visited and left.`,kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null},{name:`label`,shortDescription:`The label in the header: text, or a template.`,kind:`input`,type:`string | TemplateRef<unknown>`,isStatic:!1,required:null,control:{kind:`text`}},{name:`stepControl`,shortDescription:"A form or control the step is completed by: the step counts as completed only while it's valid, and the\nstepper's `reset` resets it.",kind:`input`,type:`{valid: boolean | null, reset: () => void}`,isStatic:!1,required:null},{name:`isCompleted`,shortDescription:"Whether the step is completed: marked `completed`, or visited with a valid step control. It reads the control's\nvalidity, so it isn't a signal.",kind:`property`,type:`boolean`,isStatic:!1,required:null}],methods:[{name:`reset`,isDocsPrivate:!1,shortDescription:"Forgets the visit and resets the `stepControl`.",description:``,type:[`void`],isStatic:!1,params:[]},{name:`select`,isDocsPrivate:!1,shortDescription:`Selects the step, if the stepper allows it.`,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbstepcomponent`,overview:[{type:`text`,content:[{source:`## NbStepComponent

A step of an \`nb-stepper\`: its label in the header, and its content, shown while it's selected.`,title:`NbStepComponent`,fragment:`nbstepcomponent`}]}]},{kind:`directive`,name:`NbStepperNextDirective`,selector:`button[nbStepperNext]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`type`,shortDescription:"The button's `type`: `submit` (default) moves on once its form is submitted, any other moves on at once.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:`submit`}],methods:[{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`onClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbsteppernextdirective`,overview:[{type:`text`,content:[{source:`## NbStepperNextDirective

Moves its stepper to the next step when clicked. In a form, a submit button (the default \`type\`) moves on once the
form is submitted, so the browser checks the form first.`,title:`NbStepperNextDirective`,fragment:`nbsteppernextdirective`}]}]},{kind:`directive`,name:`NbStepperPreviousDirective`,selector:`button[nbStepperPrevious]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`type`,shortDescription:"The button's `type`, `button` by default.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`},default:`button`}],methods:[{name:`onClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]}],slag:`nbstepperpreviousdirective`,overview:[{type:`text`,content:[{source:`## NbStepperPreviousDirective

Moves its stepper to the previous step when clicked.`,title:`NbStepperPreviousDirective`,fragment:`nbstepperpreviousdirective`}]}]}];var M={"stepper/stepper-showcase.component.ts":`import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-showcase',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperShowcaseComponent {}
`,"stepper/stepper-showcase.component.html":`<nb-card>
    <nb-card-body>
        <nb-stepper orientation="horizontal">
            <nb-step [label]="labelOne">
                <ng-template #labelOne>First step</ng-template>
                <h4>Step content #1</h4>
                <p class="lorem">
                    Start by choosing what to set up. Each step covers one part of it, and you can go back to any of them.
                </p>
                <button nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelTwo">
                <ng-template #labelTwo>Second step</ng-template>
                <h4>Step content #2</h4>
                <p class="lorem">
                    Fill in the details for this part. Nothing is saved until the last step.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Check the options below and change any that don't suit you.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelFour">
                <ng-template #labelFour>Fourth step</ng-template>
                <h4>Step content #4</h4>
                <p class="lorem">
                    Review everything once more, then finish to save it.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
`,"stepper/stepper-linear.component.ts":`import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent,
    NbStepperComponent,
    NbStepComponent,
    NbInputDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'
import { FormsModule } from '@angular/forms'

@Component({
    selector: 'nb-stepper-linear',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-linear.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbStepperComponent,
        NbStepComponent,
        FormsModule,
        NbInputDirective,
        NbStepperNextDirective
    ]
})
export class StepperLinearComponent {
    linearMode = true

    toggleLinearMode() {
        this.linearMode = !this.linearMode
    }
}
`,"stepper/stepper-linear.component.html":`<nb-card>
    <nb-card-body>
        <button class="linear-mode-button"
            nbButton
            (click)="toggleLinearMode()">
            {{ linearMode ? 'Disable' : 'Enable' }} linear mode
        </button>

        <nb-stepper #stepper
            [linear]="linearMode">

            <nb-step [stepControl]="nameForm"
                label="Name">
                <form #nameForm="ngForm"
                    class="step-container">
                    <div class="input-container">
                        <input type="text"
                            placeholder="Enter your name"
                            name="name"
                            required
                            nbInput
                            ngModel
                            #name="ngModel"
                            [status]="name.invalid ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>

            <nb-step [stepControl]="movieForm"
                label="Movie">
                <form #movieForm="ngForm"
                    class="step-container">
                    <div class="input-container">
                        <input type="text"
                            placeholder="Enter your favorite movie"
                            name="movie"
                            required
                            nbInput
                            ngModel
                            #movie="ngModel"
                            [status]="movie.invalid ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>

            <nb-step [stepControl]="somethingForm"
                label="Something">
                <form #somethingForm="ngForm"
                    class="step-container">
                    <div class="input-container">
                        <input type="text"
                            placeholder="Enter something"
                            name="something"
                            required
                            nbInput
                            ngModel
                            #somethingInput="ngModel"
                            [status]="somethingInput.invalid ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>

            <nb-step [hidden]="true">
                <div class="step-container">
                    <h3>Wizard completed!</h3>
                    <button nbButton
                        (click)="stepper.reset()">Try again</button>
                </div>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
`,"stepper/stepper-validation.component.ts":`import { Component, inject } from '@angular/core'
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbInputDirective,
    NbButtonComponent,
    NbStepperNextDirective,
    NbStepperPreviousDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-validation',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-validation.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        FormsModule,
        ReactiveFormsModule,
        NbInputDirective,
        NbButtonComponent,
        NbStepperNextDirective,
        NbStepperPreviousDirective
    ]
})
export class StepperValidationComponent {
    private readonly fb = inject(FormBuilder)

    readonly firstForm = this.fb.group({
        firstCtrl: ['', Validators.required]
    })

    readonly secondForm = this.fb.group({
        secondCtrl: ['', Validators.required]
    })

    readonly thirdForm = this.fb.group({
        thirdCtrl: ['', Validators.required]
    })

    onFirstSubmit() {
        this.firstForm.markAsDirty()
    }

    onSecondSubmit() {
        this.secondForm.markAsDirty()
    }

    onThirdSubmit() {
        this.thirdForm.markAsDirty()
    }
}
`,"stepper/stepper-validation.component.html":`<nb-card>
    <nb-card-body>
        <nb-stepper #stepper>
            <nb-step [stepControl]="firstForm"
                label="First step">
                <form [formGroup]="firstForm"
                    (ngSubmit)="onFirstSubmit()"
                    class="step-container">
                    <p class="lorem">
                        Tell us who you are. The next step opens once your name is filled in.
                    </p>
                    <div class="input-container">
                        <input nbInput
                            type="text"
                            placeholder="Enter your name"
                            formControlName="firstCtrl"
                            [status]="firstForm.invalid && (firstForm.dirty || firstForm.touched) ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>
            <nb-step [stepControl]="secondForm"
                label="Second step">
                <form [formGroup]="secondForm"
                    (ngSubmit)="onSecondSubmit()"
                    class="step-container">
                    <p class="lorem">
                        Pick a film to recommend to your team. You can go back and change your name at any point.
                    </p>
                    <div class="input-container">
                        <input nbInput
                            type="text"
                            placeholder="Enter favorite movie"
                            formControlName="secondCtrl"
                            [status]="secondForm.invalid && (secondForm.dirty || secondForm.touched) ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperPrevious>prev</button>
                    <button nbButton
                        nbStepperNext>next</button>
                </form>
            </nb-step>
            <nb-step [stepControl]="thirdForm"
                label="Third step">
                <form [formGroup]="thirdForm"
                    (ngSubmit)="onThirdSubmit()"
                    class="step-container">
                    <p class="lorem">
                        Add a note for the team, then confirm to finish.
                    </p>
                    <div class="input-container">
                        <input nbInput
                            type="text"
                            placeholder="Enter something"
                            formControlName="thirdCtrl"
                            [status]="thirdForm.invalid && (thirdForm.dirty || thirdForm.touched) ? 'danger' : 'basic'">
                    </div>
                    <button nbButton
                        nbStepperPrevious>prev</button>
                    <button nbButton
                        nbStepperNext>Confirm</button>
                </form>
            </nb-step>
            <nb-step [stepControl]="thirdForm"
                [hidden]="true"
                label="Third step">
                <div class="step-container">
                    <h3>Wizard completed!</h3>
                    <button nbButton
                        (click)="stepper.reset()">Try again</button>
                </div>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
`,"stepper/stepper-vertical.component.ts":`import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-vertical',
    styleUrls: ['stepper-playground.component.scss'],
    templateUrl: './stepper-vertical.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperVerticalComponent {}
`,"stepper/stepper-vertical.component.html":`<nb-card size="medium">
    <nb-card-body>
        <nb-stepper orientation="vertical">
            <nb-step label="First step">
                <h4>Step content #1</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Second step">
                <h4>Step content #2</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Fourth step">
                <h4>Step content #4</h4>
                <p class="lorem">
                    Proin varius accumsan semper. Praesent consequat tincidunt sagittis. Curabitur egestas sem a ipsum bibendum,
                    sit amet fringilla orci efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar magna, quis
                    viverra ex. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent metus turpis, commodo vel
                    placerat quis, lobortis in ligula.
                </p>
                <p class="lorem">
                    Curabitur luctus mattis risus nec condimentum. Donec at dui turpis. Sed vehicula fringilla rutrum. Nullam
                    sed ornare magna. Mauris vitae laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla placerat dui
                    eu sapien pellentesque, eu placerat leo luctus. Cras pharetra blandit fermentum.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
`,"stepper/stepper-disabled-step-nav.component.ts":`import { Component } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-disabled-step-nav',
    templateUrl: './stepper-disabled-step-nav.component.html',
    styleUrls: ['./stepper-disabled-step-nav.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperDisabledStepNavComponent {}
`,"stepper/stepper-disabled-step-nav.component.html":`<nb-card>
    <nb-card-body>
        <nb-stepper orientation="horizontal"
            disableStepNavigation>
            <nb-step [label]="labelOne">
                <ng-template #labelOne>First step</ng-template>
                <h4>Step content #1</h4>
                <p class="lorem">
                    Start by choosing what to set up. Each step covers one part of it, and you can go back to any of them.
                </p>
                <button class="prev-button"
                    nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelTwo">
                <ng-template #labelTwo>Second step</ng-template>
                <h4>Step content #2</h4>
                <p class="lorem">
                    Fill in the details for this part. Nothing is saved until the last step.
                </p>
                <button class="prev-button"
                    nbButton
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Check the options below and change any that don't suit you.
                </p>
                <button class="prev-button"
                    nbButton
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelFour">
                <ng-template #labelFour>Fourth step</ng-template>
                <h4>Step content #4</h4>
                <p class="lorem">
                    Review everything once more, then finish to save it.
                </p>
                <button class="prev-button"
                    nbButton
                    nbStepperPrevious>prev</button>
                <button class="next-button"
                    nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
`,"stepper/stepper-disabled-step-nav.component.scss":`.prev-button {
    margin-inline-end: 1rem;
}
`,"stepper/stepper-step-change-event.component.ts":`import { Component } from '@angular/core'
import {
    NbStepChangeEvent,
    NbCardComponent,
    NbCardBodyComponent,
    NbStepperComponent,
    NbStepComponent,
    NbButtonComponent,
    NbStepperPreviousDirective,
    NbStepperNextDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-stepper-step-change-event',
    templateUrl: './stepper-step-change-event.component.html',
    styleUrls: ['./stepper-step-change-event.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbStepperComponent,
        NbStepComponent,
        NbButtonComponent,
        NbStepperPreviousDirective,
        NbStepperNextDirective
    ]
})
export class StepperStepChangeEventComponent {
    changeEvent?: NbStepChangeEvent

    handleStepChange(e: NbStepChangeEvent) {
        this.changeEvent = e
    }
}
`,"stepper/stepper-step-change-event.component.html":`<nb-card>
    <nb-card-body>
        @if (changeEvent) {
        <p>Previous step: {{ changeEvent.previouslySelectedIndex }}</p>
        }
        @if (changeEvent) {
        <p>Current step: {{ changeEvent.index }}</p>
        }

        <nb-stepper orientation="horizontal"
            (stepChange)="handleStepChange($event)">
            <nb-step [label]="labelOne">
                <ng-template #labelOne>First step</ng-template>
                <h4>Step content #1</h4>
                <p class="lorem">
                    Start by choosing what to set up. Each step covers one part of it, and you can go back to any of them.
                </p>
                <button nbButton
                    disabled
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelTwo">
                <ng-template #labelTwo>Second step</ng-template>
                <h4>Step content #2</h4>
                <p class="lorem">
                    Fill in the details for this part. Nothing is saved until the last step.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step label="Third step">
                <h4>Step content #3</h4>
                <p class="lorem">
                    Check the options below and change any that don't suit you.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    nbStepperNext>next</button>
            </nb-step>
            <nb-step [label]="labelFour">
                <ng-template #labelFour>Fourth step</ng-template>
                <h4>Step content #4</h4>
                <p class="lorem">
                    Review everything once more, then finish to save it.
                </p>
                <button nbButton
                    nbStepperPrevious>prev</button>
                <button nbButton
                    disabled
                    nbStepperNext>next</button>
            </nb-step>
        </nb-stepper>
    </nb-card-body>
</nb-card>
`,"stepper/stepper-step-change-event.component.scss":`// Lined up with the text above them, a little apart.
button {
    margin-block: 0.5rem;
    margin-inline-end: 0.5rem;
}
`};function W(e,o){if(e&1&&bv(0,`ngd-stepper-examples`,3),e&2){let t=SS(),n=t.$implicit,I=t.host;wv(`id`,n)(`host`,I)}}function H(e,o){if(e&1&&hS(0,W,1,2,`ngd-stepper-examples`,3),e&2){let n=o.$implicit;mS(n.split(`/`)[0]===`stepper`?0:-1)}}var b=class e{constructor(){this.frame=q;this.components=T;this.tab=kt()}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-global-stepper-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(M)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,n){t&1&&(av(0,H,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),t&2&&(iC(),wv(`frame`,n.frame)(`tab`,n.tab),iC(),wv(`source`,n.components)(`tabs`,n.frame.tabs)(`tab`,n.tab))},dependencies:[Q,_e,G$1,d],encapsulation:2})}};export{b as default};