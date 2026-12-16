import{t as J}from"./chunk-DWuO1vYP.js";import{t as M}from"./chunk-CyYCYxsJ.js";import{t as T}from"./chunk-BeRcGwau.js";import"./chunk-1DQtbh2M.js";import"./chunk-C4XAMOnq.js";import"./chunk-DIT8Xtfj.js";import"./chunk-J-2-wiz8.js";import{a as _e,n as Be}from"./chunk-fzqxOpU8.js";import"./chunk-CEbRkTd_.js";import"./chunk-CofHnewz.js";import{o as re,t as G$1}from"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{n as kt,t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import"./chunk-Cu6roAEd.js";import"./chunk-XgZ26Oxp.js";import"./chunk-BLlOm9o4.js";import"./chunk-POgorfXB.js";import"./chunk-D0ogMWiU.js";import"./chunk-CcsaaL_b.js";import{Di as SS,Kr as K$,Lr as Ia,Na as iC,Sr as Fd,Vo as wv,Wi as Y_,Xa as mS,ji as Us,ka as hS,ki as TN,mi as Od,na as av,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-CSaqYzyO.js";import"./chunk-Do3GhbRi.js";import"./chunk-CzHxdw_3.js";import"./chunk-u5qI-zY8.js";function k(n,o){n&1&&bv(0,`nb-phone-input-showcase`)}function V(n,o){n&1&&bv(0,`nb-phone-input-sizes`)}function L(n,o){n&1&&bv(0,`nb-phone-input-validation`)}function R(n,o){if(n&1&&(Fd(0),hS(1,k,1,0,`nb-phone-input-showcase`)(2,V,1,0,`nb-phone-input-sizes`)(3,L,1,0,`nb-phone-input-validation`),Ia()),n&2){let e,t=SS();iC(),mS((e=t.id())===`phone-input/phone-input-showcase.component`?1:e===`phone-input/phone-input-sizes.component`?2:e===`phone-input/phone-input-validation.component`?3:-1)}}var d=class n{constructor(){this.id=K$.required();this.host=K$.required();this.providers=[]}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-phone-input-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(e,t){e&1&&av(0,R,4,1,`ng-container`,0),e&2&&wv(`ngdExampleEnvironment`,t.providers)(`ngdExampleEnvironmentHost`,t.host())},dependencies:[Be,M,T,J],encapsulation:2})}};var A={type:`tabs`,name:`Phone Input`,slag:`components_phone-input`,description:`## NbPhoneInputComponent

A phone number field with the country's flag, which picks the country:`,tabs:{overview:!0,api:!0,theme:!1,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var x=[{kind:`component`,name:`NbPhoneInputComponent`,selector:`nb-phone-input`,module:`@liquid-js/lyr-extras/phone-input`,projects:!1,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`phone-input/phone-input-showcase.component`,files:[`phone-input/phone-input-showcase.component.ts`,`phone-input/phone-input-showcase.component.html`,`phone-input/phone-input-showcase.component.scss`]}},{type:`stacked-example`,content:{name:`Sizes and statuses`,id:`phone-input/phone-input-sizes.component`,files:[`phone-input/phone-input-sizes.component.ts`,`phone-input/phone-input-sizes.component.html`,`phone-input/phone-input-sizes.component.scss`]}},{type:`stacked-example`,content:{name:`Validation`,id:`phone-input/phone-input-validation.component`,files:[`phone-input/phone-input-validation.component.ts`,`phone-input/phone-input-validation.component.html`,`phone-input/phone-input-validation.component.scss`]}}],props:[{name:`aria-label`,shortDescription:'Names the number field when there\'s no `aria-labelledby`; "Phone number" by default.',kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabel`},{name:`aria-labelledby`,shortDescription:"The id of the element that names the number field, e.g. a `label`.",kind:`input`,type:`string | undefined`,isStatic:!1,required:null,control:{kind:`text`},property:`ariaLabelledBy`},{name:`countries`,shortDescription:`The countries in the list, whose numbers pass, all by default.`,kind:`input`,type:`ReadonlyArray<CountryCode>`,isStatic:!1,required:null},{name:`country`,shortDescription:`The country of the number: the app locale's country at first, unless it's set, then the one the user or the number
picks.`,kind:`input`,type:`CountryCode`,isStatic:!1,required:null,control:{kind:`select`,options:[`AC`,`AD`,`AE`,`AF`,`AG`,`AI`,`AL`,`AM`,`AO`,`AR`,`AS`,`AT`,`AU`,`AW`,`AX`,`AZ`,`BA`,`BB`,`BD`,`BE`,`BF`,`BG`,`BH`,`BI`,`BJ`,`BL`,`BM`,`BN`,`BO`,`BQ`,`BR`,`BS`,`BT`,`BW`,`BY`,`BZ`,`CA`,`CC`,`CD`,`CF`,`CG`,`CH`,`CI`,`CK`,`CL`,`CM`,`CN`,`CO`,`CR`,`CU`,`CV`,`CW`,`CX`,`CY`,`CZ`,`DE`,`DJ`,`DK`,`DM`,`DO`,`DZ`,`EC`,`EE`,`EG`,`EH`,`ER`,`ES`,`ET`,`FI`,`FJ`,`FK`,`FM`,`FO`,`FR`,`GA`,`GB`,`GD`,`GE`,`GF`,`GG`,`GH`,`GI`,`GL`,`GM`,`GN`,`GP`,`GQ`,`GR`,`GT`,`GU`,`GW`,`GY`,`HK`,`HN`,`HR`,`HT`,`HU`,`ID`,`IE`,`IL`,`IM`,`IN`,`IO`,`IQ`,`IR`,`IS`,`IT`,`JE`,`JM`,`JO`,`JP`,`KE`,`KG`,`KH`,`KI`,`KM`,`KN`,`KP`,`KR`,`KW`,`KY`,`KZ`,`LA`,`LB`,`LC`,`LI`,`LK`,`LR`,`LS`,`LT`,`LU`,`LV`,`LY`,`MA`,`MC`,`MD`,`ME`,`MF`,`MG`,`MH`,`MK`,`ML`,`MM`,`MN`,`MO`,`MP`,`MQ`,`MR`,`MS`,`MT`,`MU`,`MV`,`MW`,`MX`,`MY`,`MZ`,`NA`,`NC`,`NE`,`NF`,`NG`,`NI`,`NL`,`NO`,`NP`,`NR`,`NU`,`NZ`,`OM`,`PA`,`PE`,`PF`,`PG`,`PH`,`PK`,`PL`,`PM`,`PR`,`PS`,`PT`,`PW`,`PY`,`QA`,`RE`,`RO`,`RS`,`RU`,`RW`,`SA`,`SB`,`SC`,`SD`,`SE`,`SG`,`SH`,`SI`,`SJ`,`SK`,`SL`,`SM`,`SN`,`SO`,`SR`,`SS`,`ST`,`SV`,`SX`,`SY`,`SZ`,`TA`,`TC`,`TD`,`TG`,`TH`,`TJ`,`TK`,`TL`,`TM`,`TN`,`TO`,`TR`,`TT`,`TV`,`TW`,`TZ`,`UA`,`UG`,`US`,`UY`,`UZ`,`VA`,`VC`,`VE`,`VG`,`VI`,`VN`,`VU`,`WF`,`WS`,`XK`,`YE`,`YT`,`ZA`,`ZM`,`ZW`]}},{name:`countryChange`,shortDescription:"Emits when `country` changes.",kind:`output`,type:`CountryCode`,isStatic:!1,required:null,control:{kind:`select`,options:[`AC`,`AD`,`AE`,`AF`,`AG`,`AI`,`AL`,`AM`,`AO`,`AR`,`AS`,`AT`,`AU`,`AW`,`AX`,`AZ`,`BA`,`BB`,`BD`,`BE`,`BF`,`BG`,`BH`,`BI`,`BJ`,`BL`,`BM`,`BN`,`BO`,`BQ`,`BR`,`BS`,`BT`,`BW`,`BY`,`BZ`,`CA`,`CC`,`CD`,`CF`,`CG`,`CH`,`CI`,`CK`,`CL`,`CM`,`CN`,`CO`,`CR`,`CU`,`CV`,`CW`,`CX`,`CY`,`CZ`,`DE`,`DJ`,`DK`,`DM`,`DO`,`DZ`,`EC`,`EE`,`EG`,`EH`,`ER`,`ES`,`ET`,`FI`,`FJ`,`FK`,`FM`,`FO`,`FR`,`GA`,`GB`,`GD`,`GE`,`GF`,`GG`,`GH`,`GI`,`GL`,`GM`,`GN`,`GP`,`GQ`,`GR`,`GT`,`GU`,`GW`,`GY`,`HK`,`HN`,`HR`,`HT`,`HU`,`ID`,`IE`,`IL`,`IM`,`IN`,`IO`,`IQ`,`IR`,`IS`,`IT`,`JE`,`JM`,`JO`,`JP`,`KE`,`KG`,`KH`,`KI`,`KM`,`KN`,`KP`,`KR`,`KW`,`KY`,`KZ`,`LA`,`LB`,`LC`,`LI`,`LK`,`LR`,`LS`,`LT`,`LU`,`LV`,`LY`,`MA`,`MC`,`MD`,`ME`,`MF`,`MG`,`MH`,`MK`,`ML`,`MM`,`MN`,`MO`,`MP`,`MQ`,`MR`,`MS`,`MT`,`MU`,`MV`,`MW`,`MX`,`MY`,`MZ`,`NA`,`NC`,`NE`,`NF`,`NG`,`NI`,`NL`,`NO`,`NP`,`NR`,`NU`,`NZ`,`OM`,`PA`,`PE`,`PF`,`PG`,`PH`,`PK`,`PL`,`PM`,`PR`,`PS`,`PT`,`PW`,`PY`,`QA`,`RE`,`RO`,`RS`,`RU`,`RW`,`SA`,`SB`,`SC`,`SD`,`SE`,`SG`,`SH`,`SI`,`SJ`,`SK`,`SL`,`SM`,`SN`,`SO`,`SR`,`SS`,`ST`,`SV`,`SX`,`SY`,`SZ`,`TA`,`TC`,`TD`,`TG`,`TH`,`TJ`,`TK`,`TL`,`TM`,`TN`,`TO`,`TR`,`TT`,`TV`,`TW`,`TZ`,`UA`,`UG`,`US`,`UY`,`UZ`,`VA`,`VC`,`VE`,`VG`,`VI`,`VN`,`VU`,`WF`,`WS`,`XK`,`YE`,`YT`,`ZA`,`ZM`,`ZW`]}},{name:`disabled`,shortDescription:`Disables the field, as a form control that is disabled does.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`fullWidth`,shortDescription:`Makes the field as wide as its container.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`ghost`,shortDescription:"Shows the field without its background and border, as `nbInput`'s `ghost` does.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`overlayOffset`,shortDescription:`The country list's distance from the search field, as other fields' overlays have it.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:8},{name:`placeholder`,shortDescription:`The number field's placeholder; an example number of the country by default.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`readonly`,shortDescription:`Lets the user read and select the number, but not change it or its country, as a read-only field.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`selectedCountry`,shortDescription:"The country the number is parsed in, the locale's until `country` has one.",kind:`property`,type:`Signal<CountryCode | undefined>`,isStatic:!1,required:null},{name:`shape`,shortDescription:`The shape in use: the input's, the app's default, or 'rectangle'.`,kind:`property`,type:`WritableSignal<NbComponentShape>`,isStatic:!1,required:null},{name:`shape`,shortDescription:"Field shape: `rectangle` (default), `semi-round` or `round`.",kind:`input`,type:`NbComponentShape | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`rectangle`,`semi-round`,`round`]},property:`shapeInput`},{name:`size`,shortDescription:`The size in use: the input's, the app's default, or 'medium'.`,kind:`property`,type:`WritableSignal<NbComponentSize>`,isStatic:!1,required:null},{name:`size`,shortDescription:"Field size: `tiny`, `small`, `medium` (default), `large` or `giant`.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`sizeInput`},{name:`status`,shortDescription:"Field status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.",kind:`input`,type:`NbComponentOrCustomStatus`,isStatic:!1,required:null,control:{kind:`select`,options:[`basic`,`primary`,`success`,`warning`,`danger`,`info`,`control`],free:!0},default:`basic`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbPhoneInputComponent`],isStatic:!1,params:[]},{name:`focus`,isDocsPrivate:!1,shortDescription:`Moves focus to the number.`,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`registerOnChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`(value: string | null) => void`,shortDescription:``,description:``}]},{name:`registerOnTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`registerOnValidatorChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`setDisabledState`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`disabled`,type:`boolean`,shortDescription:``,description:``}]},{name:`validate`,isDocsPrivate:!1,shortDescription:"The parse error of text that isn't a valid number, or the error of a number from a country not in `countries`.",description:``,type:[`ValidationErrors | null`],isStatic:!1,params:[]},{name:`writeValue`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`value`,type:`string | null`,shortDescription:``,description:``}]}],slag:`nbphoneinputcomponent`,overview:[{type:`text`,content:[{source:`## NbPhoneInputComponent

A phone number field with the country's flag, which picks the country:`,title:`NbPhoneInputComponent`,fragment:`nbphoneinputcomponent`}]},{type:`text`,content:[{source:'```html\n<nb-phone-input formControlName="phone" />\n```',title:`html`,fragment:`html`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`phone-input/phone-input-showcase.component`,files:[`phone-input/phone-input-showcase.component.ts`,`phone-input/phone-input-showcase.component.html`,`phone-input/phone-input-showcase.component.scss`]}},{type:`text`,content:[{source:'### Installation\n\nIt parses and formats numbers with [`libphonenumber-js`](https://www.npmjs.com/package/libphonenumber-js), names\nthe countries with [`i18n-iso-countries`](https://www.npmjs.com/package/i18n-iso-countries)\' language files, and\nshows flags with [`nxt-flags`](https://www.npmjs.com/package/nxt-flags); install them and import\n`NbPhoneInputComponent` from `@liquid-js/lyr-extras/phone-input`.\n\n```sh\nnpm install libphonenumber-js i18n-iso-countries nxt-flags\n```\n\nThe flags are images the app serves from `assets/flags`; add them to the assets in `angular.json`:\n\n```json\n{ "glob": "*.svg", "input": "node_modules/nxt-flags/assets/flags", "output": "assets/flags" }\n```\n\nTo serve them from elsewhere, e.g. a CDN, set the path with `provideFlagsPath()` from `nxt-flags`.\n\n### Usage\n\nThe user types the number in their country\'s format or with a calling code, e.g. `+44`, which picks the country.\nThe flag button replaces the field with a search of the countries, by name or calling code; Escape goes back.\nThe country is the one of the app\'s locale (`LOCALE_ID`) until the user or a number picks another, or set it with\n`country`, which also tells which one is picked. It has the sizes, statuses, shapes and `ghost` look of `nbInput`,\nand its `placeholder` and `readonly`; the placeholder is an example number of the country by default.',title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Sizes and statuses`,id:`phone-input/phone-input-sizes.component`,files:[`phone-input/phone-input-sizes.component.ts`,`phone-input/phone-input-sizes.component.html`,`phone-input/phone-input-sizes.component.scss`]}},{type:`text`,content:[{source:"The value is the number in the `E.164` format, e.g. `+12015550123`, or `null` without one; when the field leaves,\nit shows the number in its country's format, `(201) 555-0123`. While the text isn't a valid number, the value\nstays the last valid one, or `null`, and the field has the `nbPhoneNumber` parse error,\n`{ kind, problem: 'invalid', message }`, as Angular's controls report text they can't parse; so validators never\nsee the text. A number from a country that isn't in `countries`, which the list offers, has the same error with\n`problem: 'country'`. The errors work in reactive, template-driven and signal forms alike.\n\nIt works with `formControl`, `formControlName`, `ngModel` and signal forms' `[formField]`.",title:`The value`,fragment:`the-value`}]},{type:`stacked-example`,content:{name:`Validation`,id:`phone-input/phone-input-validation.component`,files:[`phone-input/phone-input-validation.component.ts`,`phone-input/phone-input-validation.component.html`,`phone-input/phone-input-validation.component.scss`]}},{type:`text`,content:[{source:"### Validators\n\nPhone numbers in other fields, e.g. a text field or data from elsewhere, are checked the same way with validators:\n`nbPhoneNumberValidator(options)` in reactive forms, the `nbPhoneNumber` attribute in template-driven forms, and\n`nbPhoneNumber(path, options)` in signal forms. The options are the `country` of numbers without a\ncalling code, the app locale's by default, and the `countries` whose numbers pass, each a value or a function that\ngives it, and the `message` of the errors, a text or a function of what's wrong, in place of the app's. Their\n`nbPhoneNumber` error says what's wrong, `invalid` or `country`, with its message.\n\n```ts\nreadonly phone = new FormControl<string | null>(null, nbPhoneNumberValidator({ countries: ['US', 'CA'] }));\n\nreadonly contactForm = form(this.contact, (path) => {\n  nbPhoneNumber(path.phone, { countries: ['GB'] });\n});\n```\n\n```html\n<input nbInput type=\"tel\" name=\"support\" ngModel nbPhoneNumber [nbPhoneNumberCountries]=\"['US', 'CA']\" />\n```\n\n### Country names\n\nThe countries are named in English. For other languages, provide the language file of `i18n-iso-countries`, e.g.\nper locale's build, or loaded by `LOCALE_ID`:\n\n```ts\nproviders: [provideNbCountryNames(() => import('i18n-iso-countries/langs/de.json'))]\n```\n\nCountries without a name in the file aren't in the list; their numbers are still accepted.",title:`Validators`,fragment:`validators`}]}]},{kind:`directive`,name:`NbPhoneNumberValidatorDirective`,selector:`[nbPhoneNumber][ngModel],[nbPhoneNumber][formControl],[nbPhoneNumber][formControlName]`,module:`@liquid-js/lyr-extras/phone-input`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`nbPhoneNumberCountries`,shortDescription:`The countries whose numbers pass, all by default.`,kind:`input`,type:`ReadonlyArray<CountryCode>`,isStatic:!1,required:null,property:`countries`},{name:`nbPhoneNumberCountry`,shortDescription:`The country of numbers without a calling code; the app locale's country by default.`,kind:`input`,type:`CountryCode`,isStatic:!1,required:null,control:{kind:`select`,options:[`AC`,`AD`,`AE`,`AF`,`AG`,`AI`,`AL`,`AM`,`AO`,`AR`,`AS`,`AT`,`AU`,`AW`,`AX`,`AZ`,`BA`,`BB`,`BD`,`BE`,`BF`,`BG`,`BH`,`BI`,`BJ`,`BL`,`BM`,`BN`,`BO`,`BQ`,`BR`,`BS`,`BT`,`BW`,`BY`,`BZ`,`CA`,`CC`,`CD`,`CF`,`CG`,`CH`,`CI`,`CK`,`CL`,`CM`,`CN`,`CO`,`CR`,`CU`,`CV`,`CW`,`CX`,`CY`,`CZ`,`DE`,`DJ`,`DK`,`DM`,`DO`,`DZ`,`EC`,`EE`,`EG`,`EH`,`ER`,`ES`,`ET`,`FI`,`FJ`,`FK`,`FM`,`FO`,`FR`,`GA`,`GB`,`GD`,`GE`,`GF`,`GG`,`GH`,`GI`,`GL`,`GM`,`GN`,`GP`,`GQ`,`GR`,`GT`,`GU`,`GW`,`GY`,`HK`,`HN`,`HR`,`HT`,`HU`,`ID`,`IE`,`IL`,`IM`,`IN`,`IO`,`IQ`,`IR`,`IS`,`IT`,`JE`,`JM`,`JO`,`JP`,`KE`,`KG`,`KH`,`KI`,`KM`,`KN`,`KP`,`KR`,`KW`,`KY`,`KZ`,`LA`,`LB`,`LC`,`LI`,`LK`,`LR`,`LS`,`LT`,`LU`,`LV`,`LY`,`MA`,`MC`,`MD`,`ME`,`MF`,`MG`,`MH`,`MK`,`ML`,`MM`,`MN`,`MO`,`MP`,`MQ`,`MR`,`MS`,`MT`,`MU`,`MV`,`MW`,`MX`,`MY`,`MZ`,`NA`,`NC`,`NE`,`NF`,`NG`,`NI`,`NL`,`NO`,`NP`,`NR`,`NU`,`NZ`,`OM`,`PA`,`PE`,`PF`,`PG`,`PH`,`PK`,`PL`,`PM`,`PR`,`PS`,`PT`,`PW`,`PY`,`QA`,`RE`,`RO`,`RS`,`RU`,`RW`,`SA`,`SB`,`SC`,`SD`,`SE`,`SG`,`SH`,`SI`,`SJ`,`SK`,`SL`,`SM`,`SN`,`SO`,`SR`,`SS`,`ST`,`SV`,`SX`,`SY`,`SZ`,`TA`,`TC`,`TD`,`TG`,`TH`,`TJ`,`TK`,`TL`,`TM`,`TN`,`TO`,`TR`,`TT`,`TV`,`TW`,`TZ`,`UA`,`UG`,`US`,`UY`,`UZ`,`VA`,`VC`,`VE`,`VG`,`VI`,`VN`,`VU`,`WF`,`WS`,`XK`,`YE`,`YT`,`ZA`,`ZM`,`ZW`]},property:`country`},{name:`nbPhoneNumberMessage`,shortDescription:`The message of its errors, in place of the app's.`,kind:`input`,type:`NbPhoneNumberMessage`,isStatic:!1,required:null,control:{kind:`text`},property:`message`}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbPhoneNumberValidatorDirective`],isStatic:!1,params:[]},{name:`registerOnValidatorChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`validate`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`ValidationErrors | null`],isStatic:!1,params:[{name:`control`,type:`AbstractControl`,shortDescription:``,description:``}]}],slag:`nbphonenumbervalidatordirective`,overview:[{type:`text`,content:[{source:`## NbPhoneNumberValidatorDirective

Validates a phone number in template-driven forms, as \`nbPhoneNumberValidator\` does in reactive forms:`,title:`NbPhoneNumberValidatorDirective`,fragment:`nbphonenumbervalidatordirective`}]},{type:`text`,content:[{source:`\`\`\`html
<input nbInput type="tel" name="phone" ngModel nbPhoneNumber [nbPhoneNumberCountries]="['US', 'CA']" />
\`\`\``,title:`html`,fragment:`html`}]}]}];var G={"phone-input/phone-input-showcase.component.ts":`import { Component, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent } from '@liquid-js/lyr-core'
import { NbPhoneInputComponent } from '@liquid-js/lyr-extras/phone-input'
import type { CountryCode } from 'libphonenumber-js'

@Component({
    selector: 'nb-phone-input-showcase',
    templateUrl: './phone-input-showcase.component.html',
    styleUrls: ['./phone-input-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbPhoneInputComponent, FormsModule]
})
export class PhoneInputShowcaseComponent {
    readonly phone = signal<string | null>('+12015550123')
    readonly country = signal<CountryCode | undefined>(undefined)
}
`,"phone-input/phone-input-showcase.component.html":`<nb-card>
    <nb-card-body>
        <label id="phone-label"
            class="label">Phone</label>
        <nb-phone-input [(ngModel)]="phone"
            [(country)]="country"
            fullWidth
            aria-labelledby="phone-label" />
        <p class="paragraph">Value: <code>{{ phone() }}</code>, country: <code>{{ country() }}</code></p>
    </nb-card-body>
</nb-card>
`,"phone-input/phone-input-showcase.component.scss":`.label {
    display: block;
    margin-bottom: 0.25rem;
}
`,"phone-input/phone-input-sizes.component.ts":`import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { NbCardBodyComponent, NbCardComponent, NbComponentSize, NbComponentStatus } from '@liquid-js/lyr-core'
import { NbPhoneInputComponent } from '@liquid-js/lyr-extras/phone-input'

@Component({
    selector: 'nb-phone-input-sizes',
    templateUrl: './phone-input-sizes.component.html',
    styleUrls: ['./phone-input-sizes.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbPhoneInputComponent, FormsModule]
})
export class PhoneInputSizesComponent {
    phone = '+12015550123'
    readonly sizes: NbComponentSize[] = ['tiny', 'small', 'medium', 'large', 'giant']
    readonly statuses: NbComponentStatus[] = ['primary', 'success', 'warning', 'danger']
}
`,"phone-input/phone-input-sizes.component.html":`<nb-card>
    <nb-card-body class="fields">
        @for (size of sizes; track size) {
        <nb-phone-input [size]="size"
            [aria-label]="size + ' phone number'"
            [(ngModel)]="phone" />
        }
        @for (status of statuses; track status) {
        <nb-phone-input [status]="status"
            [aria-label]="status + ' phone number'"
            [(ngModel)]="phone" />
        }
        <nb-phone-input aria-label="Disabled phone number"
            disabled
            [(ngModel)]="phone" />
    </nb-card-body>
</nb-card>
`,"phone-input/phone-input-sizes.component.scss":`.fields {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
}
`,"phone-input/phone-input-validation.component.ts":`import { JsonPipe } from '@angular/common'
import { Component, DestroyRef, inject, signal } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCheckboxComponent,
    NbInputDirective,
    NbValidationDirective,
    NbValidationErrorsComponent
} from '@liquid-js/lyr-core'
import { NbPhoneInputComponent, nbPhoneNumberValidator } from '@liquid-js/lyr-extras/phone-input'

const OFFICES = ['US', 'GB', 'CA', 'AU', 'IE'] as const

@Component({
    selector: 'nb-phone-input-validation',
    templateUrl: './phone-input-validation.component.html',
    styleUrls: ['./phone-input-validation.component.scss'],
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbCheckboxComponent,
        NbButtonComponent,
        NbValidationDirective,
        NbValidationErrorsComponent,
        NbPhoneInputComponent
    ]
})
export class PhoneInputValidationComponent {
    readonly form = new FormGroup({
    // The phone input checks its own numbers.
        mobile: new FormControl<string | null>(null, Validators.required),
        // ...and takes only numbers from the countries it lists.
        office: new FormControl<string | null>('+44 20 7946 0958'),
        hasFax: new FormControl(false, { nonNullable: true }),
        fax: new FormControl<string | null>({ value: null, disabled: true }, Validators.required),
        // A plain text field checks its number with the validator.
        support: new FormControl('', nbPhoneNumberValidator({ countries: ['US', 'CA'] }))
    })

    readonly offices = OFFICES

    /** The values, once the form is sent without errors. */
    readonly saved = signal<object | undefined>(undefined)

    constructor() {
        const { hasFax, fax } = this.form.controls
        const subscription = hasFax.valueChanges.subscribe((enabled) => (enabled ? fax.enable() : fax.disable()))
        inject(DestroyRef).onDestroy(() => subscription.unsubscribe())
    }

    save() {
        this.form.markAllAsTouched()
        this.saved.set(this.form.valid ? this.form.getRawValue() : undefined)
    }
}
`,"phone-input/phone-input-validation.component.html":`<nb-card>
    <nb-card-body>
        <form [formGroup]="form"
            (ngSubmit)="save()">
            <div class="field">
                <label class="label"
                    id="phone-mobile-label">Mobile</label>
                <nb-phone-input formControlName="mobile"
                    fullWidth
                    aria-labelledby="phone-mobile-label"
                    nbValidation
                    #mobile="nbValidation" />
                <nb-validation-errors [for]="mobile" />
            </div>

            <div class="field">
                <label class="label"
                    id="phone-office-label">Office (US, UK, Canada, Australia or Ireland)</label>
                <nb-phone-input formControlName="office"
                    [countries]="offices"
                    fullWidth
                    aria-labelledby="phone-office-label"
                    nbValidation
                    #office="nbValidation" />
                <nb-validation-errors [for]="office" />
            </div>

            <div class="field">
                <nb-checkbox formControlName="hasFax">Add a fax number</nb-checkbox>
            </div>

            @if (form.controls.hasFax.value) {
            <div class="field">
                <label class="label"
                    id="phone-fax-label">Fax</label>
                <nb-phone-input formControlName="fax"
                    fullWidth
                    aria-labelledby="phone-fax-label"
                    nbValidation
                    #fax="nbValidation" />
                <nb-validation-errors [for]="fax" />
            </div>
            }

            <div class="field">
                <label class="label"
                    for="phone-support">Support line, as text (US or Canada)</label>
                <input nbInput
                    fullWidth
                    id="phone-support"
                    type="tel"
                    formControlName="support"
                    nbValidation
                    #support="nbValidation" />
                <nb-validation-errors [for]="support" />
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
`,"phone-input/phone-input-validation.component.scss":`.field {
    margin-bottom: 1rem;
}

.label {
    display: block;
    margin-bottom: 0.25rem;
}

.saved {
    margin: 1rem 0 0;
}
`};function K(n,o){if(n&1&&bv(0,`ngd-phone-input-examples`,3),n&2){let e=SS(),t=e.$implicit,w=e.host;wv(`id`,t)(`host`,w)}}function U(n,o){if(n&1&&hS(0,K,1,2,`ngd-phone-input-examples`,3),n&2){let t=o.$implicit;mS(t.split(`/`)[0]===`phone-input`?0:-1)}}var h=class n{constructor(){this.frame=A;this.components=x;this.tab=kt()}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-extras-components-phone-input-page`]],hostAttrs:[2,`display`,`contents`],features:[TN([re(G)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(e,t){e&1&&(av(0,U,1,1,`ng-template`,0),Us(1,`ngd-page`,1),bv(2,`ngd-tabbed-block`,2),Od()),e&2&&(iC(),wv(`frame`,t.frame)(`tab`,t.tab),iC(),wv(`source`,t.components)(`tabs`,t.frame.tabs)(`tab`,t.tab))},dependencies:[Q,_e,G$1,d],encapsulation:2})}};export{h as default};