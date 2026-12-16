import{t as B}from"./chunk-DnQBbURc.js";import"./chunk-Bpbpt-Ho.js";import{a as _e,n as Be}from"./chunk-2XSb3TF-.js";import"./chunk-B8WpC__c.js";import"./chunk-BFCHk4m5.js";import{o as re,t as G}from"./chunk-AxajrrBn.js";import"./chunk-BxqrYkmo.js";import"./chunk-C05jKkwg.js";import"./chunk-CuSl-e91.js";import"./chunk-DajrsMMj.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import"./chunk-Bsxai0OY.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-267S7MZB.js";import"./chunk-b2ithcEI.js";import"./chunk-i7bzrnbH.js";import"./chunk-D7QDNE8L.js";import"./chunk-VpU5K1qo.js";import"./chunk-D-49YDX-.js";function M(e,a){e&1&&bv(0,`nb-calendar-kit-full-calendar-showcase`)}function F(e,a){if(e&1&&(Fd(0),hS(1,M,1,0,`nb-calendar-kit-full-calendar-showcase`),Ia()),e&2){let t=SS();iC(),mS(t.id()===`calendar-kit/calendar-kit-full-calendar.component`?1:-1)}}var p=class e{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-calendar-kit-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&av(0,F,2,1,`ng-container`,0),n&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,B],encapsulation:2})}};var _={type:`tabs`,name:`Calendar Kit`,slag:`cdk_calendar-kit`,description:`## NbCalendarDayPickerComponent

A month of days to pick from: the weekday names, the grid of days and, with \`showWeekNumber\`, the week numbers.`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var P=[{kind:`component`,name:`NbCalendarDayPickerComponent`,selector:`nb-calendar-day-picker`,module:`@liquid-js/lyr-core`,playground:[{markup:`<nb-card>
  <nb-card-body>
    <nb-calendar-day-picker [visibleDate]="story.today" [date]="story.today" (dateChange) />
  </nb-card-body>
</nb-card>`}],projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Full calendar`,id:`calendar-kit/calendar-kit-full-calendar.component`,files:[`calendar-kit/calendar-kit-full-calendar.component.ts`,`calendar-kit/calendar-kit-full-calendar.component.html`,`calendar-kit/components/calendar-kit-month-cell.component.ts`,`calendar-kit/components/calendar-kit-month-cell.component.html`]}}],props:[{name:`boundingMonths`,shortDescription:`Fills the first and last weeks with the days of the months around the one shown; without it those cells are
empty.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!0},{name:`cellComponent`,shortDescription:"A component to render the days with, implementing `NbCalendarCell`; `nb-calendar-day-cell` by default.",kind:`input`,type:`Type<NbCalendarCell<D, T>>`,isStatic:!1,required:null,property:`cellComponentInput`},{name:`date`,shortDescription:`The selected value, which the cells show as selected.`,kind:`input`,type:`T`,isStatic:!1,required:null},{name:`dateChange`,shortDescription:`Emits the picked day.`,kind:`output`,type:`D`,isStatic:!1,required:null},{name:`filter`,shortDescription:"Disables the days for which it returns `false`.",kind:`input`,type:`(date: D) => boolean`,isStatic:!1,required:null},{name:`firstDayOfWeek`,shortDescription:`The first day of the week: 0 for Sunday, 1 for Monday and so on; the locale's by default.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`}},{name:`max`,shortDescription:`The latest date that can be picked; later days are disabled, its own day whatever its time.`,kind:`input`,type:`D`,isStatic:!1,required:null},{name:`min`,shortDescription:`The earliest date that can be picked; earlier days are disabled, its own day whatever its time.`,kind:`input`,type:`D`,isStatic:!1,required:null},{name:`showWeekNumber`,shortDescription:`Shows a column with the week numbers before the days; off by default.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`size`,shortDescription:"Size of the cells: `medium` (default) or `large`.",kind:`input`,type:`NbCalendarSize`,isStatic:!1,required:null,control:{kind:`select`,options:[`medium`,`large`]},default:`medium`},{name:`visibleDate`,shortDescription:`A date in the month shown.`,kind:`input`,type:`D`,isStatic:!1,required:!0},{name:`weeks`,shortDescription:`Shows this many weeks from the visible date's, rather than its month, e.g. a fortnight's strip.`,kind:`input`,type:`number | undefined`,isStatic:!1,required:null,control:{kind:`number`},property:`weekCount`},{name:`weekNumberSymbol`,shortDescription:"The header of the week numbers column; `#` by default.",kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`weeks`,shortDescription:"The days shown, by week; the cells of the months around are `undefined` without `boundingMonths`. With `weeks`,\nthose weeks' days, of whichever month.",kind:`property`,type:`Signal<(D | undefined)[][]>`,isStatic:!1,required:null}],methods:[{name:`onSelect`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`day`,type:`D`,shortDescription:``,description:``}]}],slag:`nbcalendardaypickercomponent`,overview:[{type:`text`,content:[{source:`## NbCalendarDayPickerComponent

A month of days to pick from: the weekday names, the grid of days and, with \`showWeekNumber\`, the week numbers.`,title:`NbCalendarDayPickerComponent`,fragment:`nbcalendardaypickercomponent`}]},{type:`text`,content:[{source:`It's one of the parts the calendars are built from, for building a calendar of your own, with the month and year
pickers and their cells, the weekday names, the week numbers, the view mode and previous/next navigation, and the
actions of a time picker.

For example, a full calendar:`,title:`It's one`,fragment:`it-s-one`}]},{type:`stacked-example`,content:{name:`Full calendar`,id:`calendar-kit/calendar-kit-full-calendar.component`,files:[`calendar-kit/calendar-kit-full-calendar.component.ts`,`calendar-kit/calendar-kit-full-calendar.component.html`,`calendar-kit/components/calendar-kit-month-cell.component.ts`,`calendar-kit/components/calendar-kit-month-cell.component.html`]}}]}];var E={"calendar-kit/calendar-kit-full-calendar.component.ts":`import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbCalendarMonthPickerComponent } from '@liquid-js/lyr-core'
import { CalendarKitMonthCellComponent } from './components/calendar-kit-month-cell.component'

@Component({
    selector: 'nb-calendar-kit-full-calendar-showcase',
    templateUrl: './calendar-kit-full-calendar.component.html',
    styles: [
        \`
      /* A row's months, each a whole month, wrap onto the next line where they don't fit beside each other. */
      :host ::ng-deep nb-calendar-month-picker > nb-calendar-picker > nb-calendar-picker-row {
        flex-wrap: wrap;
      }
    \`
    ],
    imports: [NbCardComponent, NbCardBodyComponent, NbCalendarMonthPickerComponent]
})
export class CalendarKitFullCalendarShowcaseComponent {
    month = new Date()
    monthCellComponent = CalendarKitMonthCellComponent
}
`,"calendar-kit/calendar-kit-full-calendar.component.html":`<nb-card>
    <nb-card-body>
        <nb-calendar-month-picker [(month)]="month"
            [date]="month"
            [cellComponent]="monthCellComponent" />
    </nb-card-body>
</nb-card>
`,"calendar-kit/components/calendar-kit-month-cell.component.ts":`import { Component, computed, inject, input, output } from '@angular/core'
import {
    NbCalendarCell,
    NbCalendarDayPickerComponent,
    NbDateService,
    NbCalendarDayPickerComponent as NbCalendarDayPickerComponent_1
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-calendar-kit-month-cell',
    templateUrl: './calendar-kit-month-cell.component.html',
    styles: [
        \`
      :host {
        flex: 1 1 auto;
        min-width: 0;
        padding: 1rem;
      }
    \`
    ],
    imports: [NbCalendarDayPickerComponent_1]
})
export class CalendarKitMonthCellComponent
    extends NbCalendarDayPickerComponent<Date, Date>
    implements NbCalendarCell<Date, Date> {
    private readonly dateService = inject<NbDateService<Date>>(NbDateService)

    readonly select = output<Date>()
    readonly selectedValue = input<Date>()

    readonly title = computed(() => {
        const date = this.date()
        return date && this.dateService.getMonthName(date, 'wide')
    })
}
`,"calendar-kit/components/calendar-kit-month-cell.component.html":`@if (date(); as date) {
<h4>{{ title() }}</h4>
<nb-calendar-day-picker [boundingMonths]="false"
    [visibleDate]="date"
    [date]="selectedValue()"
    (dateChange)="select.emit($event)" />
}
`};function A(e,a){if(e&1&&bv(0,`ngd-calendar-kit-examples`,3),e&2){let n=SS(),t=n.$implicit,q=n.host;wv(`id`,t)(`host`,q)}}function j(e,a){if(e&1&&hS(0,A,1,2,`ngd-calendar-kit-examples`,3),e&2){let t=a.$implicit;mS(t.split(`/`)[0]===`calendar-kit`?0:-1)}}var u=class e{constructor(){this.frame=_;this.components=P;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=Y_({type:e,selectors:[[`ngd-components-cdk-calendar-kit-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(E)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(av(0,j,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),n&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G,p],encapsulation:2})}};export{u as default};