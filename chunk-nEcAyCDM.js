import{t as B}from"./chunk-DDtJOqcW.js";import"./chunk-iyyJegn1.js";import{a as _e,n as Be}from"./chunk-DJ2KeoXr.js";import"./chunk-s4MoFM6i.js";import"./chunk-CuiFZ-3f.js";import{a as ce,t as K}from"./chunk-D1IAL9Pm.js";import"./chunk-JSjy1Fuk.js";import"./chunk-ix1Uv5ZL.js";import"./chunk-DUAWe7CV.js";import"./chunk-CzujFv1r.js";import"./chunk-BSXGn2o7.js";import"./chunk-DiQZTVkb.js";import"./chunk-42UFCTkg.js";import"./chunk-C8YKr_wo.js";import"./chunk-C1B9jZSE.js";import{n as kt,t as Q}from"./chunk-BCtOm1sT.js";import"./chunk-D5Z7u1FY.js";import"./chunk-CkSN19Zf.js";import"./chunk-BjvBTwKr.js";import"./chunk-DHzq5nBK.js";import"./chunk-5ICKeoLD.js";import{Fr as Bs,Ga as gC,Gi as Rv,Ti as NS,_i as LN,do as jd,ji as Ov,jr as BS,po as kd,qr as Ea,so as iM,xi as MS,xo as mv,zo as u2}from"./main-LJERPCEA.js";import"./chunk-Q4AXVNp8.js";import"./chunk-Chq_kY2d.js";import"./chunk-2Y6v3Ojg.js";import"./chunk-BkwZvdzf.js";import"./chunk-CCm5jljS.js";import"./chunk-DqBXWry9.js";function M(e,a){e&1&&Ov(0,`nb-calendar-kit-full-calendar-showcase`)}function F(e,a){if(e&1&&(jd(0),MS(1,M,1,0,`nb-calendar-kit-full-calendar-showcase`),Ea()),e&2){let t=BS();gC(),NS(t.id()===`calendar-kit/calendar-kit-full-calendar.component`?1:-1)}}var p=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-calendar-kit-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(n,t){n&1&&mv(0,F,2,1,`ng-container`,0),n&2&&Rv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,B],encapsulation:2})}};var _={type:`tabs`,name:`Calendar Kit`,slag:`cdk_calendar-kit`,description:`## NbCalendarDayPickerComponent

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
`};function A(e,a){if(e&1&&Ov(0,`ngd-calendar-kit-examples`,3),e&2){let n=BS(),t=n.$implicit,q=n.host;Rv(`id`,t)(`host`,q)}}function j(e,a){if(e&1&&MS(0,A,1,2,`ngd-calendar-kit-examples`,3),e&2){let t=a.$implicit;NS(t.split(`/`)[0]===`calendar-kit`?0:-1)}}var u=class e{constructor(){this.frame=_;this.components=P;this.tab=kt()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-cdk-calendar-kit-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(E)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(n,t){n&1&&(mv(0,j,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),n&2&&(gC(),Rv(`frame`,t.frame)(`tab`,t.tab),gC(),Rv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,K,p],encapsulation:2})}};export{u as default};