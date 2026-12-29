import{t as T$1}from"./chunk-Di6_ZeJ3.js";import{t as x}from"./chunk-C-8N-X6G.js";import{t as T$2}from"./chunk-e5JsWv16.js";import{t as O}from"./chunk-CxnpQcMg.js";import{t as V$1}from"./chunk-CAxBwzSC.js";import{t as B$1}from"./chunk-vTAWWwHD.js";import"./chunk-Nb_Aabw9.js";import{a as _e,n as Be}from"./chunk-B-ZjrisC.js";import"./chunk-yM8gU0bY.js";import"./chunk-BSkRTyFq.js";import{a as ce,t as K}from"./chunk-BpfdzSL1.js";import"./chunk-C9BgPZgf.js";import"./chunk-YZjoxC6G.js";import"./chunk-EF0W0Eu4.js";import"./chunk-BoGyxlnA.js";import"./chunk-Bx0GEtMa.js";import"./chunk-BVTEUPh-.js";import"./chunk-CdOY2gl8.js";import"./chunk-DR4iAZ8K.js";import"./chunk-edMFvLGk.js";import{n as kt,t as Q}from"./chunk-CjQejV4o.js";import"./chunk-Ce4jGzc6.js";import"./chunk-Uo0JUY5m.js";import"./chunk-BV3Nw2_E.js";import"./chunk-LTgEPmUg.js";import"./chunk-B8tBLu77.js";import"./chunk-BxpKTOQC.js";import"./chunk-8pPWdZHf.js";import"./chunk-_nw4Qlwk.js";import"./chunk-C39KOYw6.js";import{Fr as Bs,Ga as gC,Gi as Rv,Ti as NS,_i as LN,do as jd,ji as Ov,jr as BS,po as kd,qr as Ea,so as iM,xi as MS,xo as mv,zo as u2}from"./main-PZAXQM7I.js";import"./chunk-BP4h_3G7.js";import"./chunk-BY1TdOXC.js";import"./chunk-BNA2ClpJ.js";import"./chunk-Dl3n_DDs.js";import"./chunk-DxjOf6IQ.js";function z(e,n){e&1&&Ov(0,`nb-autocomplete-showcase`)}function j(e,n){e&1&&Ov(0,`nb-autocomplete-form`)}function V(e,n){e&1&&Ov(0,`nb-autocomplete-group`)}function B(e,n){e&1&&Ov(0,`nb-autocomplete-custom-display`)}function R(e,n){e&1&&Ov(0,`nb-autocomplete-active-first`)}function L(e,n){e&1&&Ov(0,`nb-autocomplete-disabled`)}function G(e,n){if(e&1&&(jd(0),MS(1,z,1,0,`nb-autocomplete-showcase`)(2,j,1,0,`nb-autocomplete-form`)(3,V,1,0,`nb-autocomplete-group`)(4,B,1,0,`nb-autocomplete-custom-display`)(5,R,1,0,`nb-autocomplete-active-first`)(6,L,1,0,`nb-autocomplete-disabled`),Ea()),e&2){let t,o=BS();gC(),NS((t=o.id())===`autocomplete/autocomplete-showcase.component`?1:t===`autocomplete/autocomplete-form.component`?2:t===`autocomplete/autocomplete-group.component`?3:t===`autocomplete/autocomplete-custom-display.component`?4:t===`autocomplete/autocomplete-active-first.component`?5:t===`autocomplete/autocomplete-disabled.component`?6:-1)}}var u=class e{constructor(){this.id=u2.required();this.host=u2.required();this.providers=[]}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-autocomplete-examples`]],hostAttrs:[1,`ngd-examples`],inputs:{id:[1,`id`],host:[1,`host`]},decls:1,vars:2,consts:[[4,`ngdExampleEnvironment`,`ngdExampleEnvironmentHost`]],template:function(t,o){t&1&&mv(0,G,7,1,`ng-container`,0),t&2&&Rv(`ngdExampleEnvironment`,o.providers)(`ngdExampleEnvironmentHost`,o.host())},dependencies:[Be,O,V$1,B$1,T$1,x,T$2],encapsulation:2})}};var P={type:`tabs`,name:`Autocomplete`,slag:`forms_autocomplete`,description:`## NbAutocompleteDirective

Attaches an \`nb-autocomplete\` to an input: its options open below the input when the user focuses or
clicks it, or types, and the chosen one fills the input.`,tabs:{overview:!0,api:!0,theme:!0,examples:!0},toc:{selector:`.ngd-section-title`,title:`Overview`}};var T=[{kind:`directive`,name:`NbAutocompleteDirective`,selector:`input[nbAutocomplete]`,module:`@liquid-js/lyr-core`,description:``,shortDescription:``,styles:[],liveExamples:[{type:`stacked-example`,content:{name:`Showcase`,id:`autocomplete/autocomplete-showcase.component`,files:[`autocomplete/autocomplete-showcase.component.ts`,`autocomplete/autocomplete-showcase.component.html`]}},{type:`stacked-example`,content:{name:`Autocomplete form binding`,id:`autocomplete/autocomplete-form.component`,files:[`autocomplete/autocomplete-form.component.ts`,`autocomplete/autocomplete-form.component.html`]}},{type:`stacked-example`,content:{name:`Grouping`,id:`autocomplete/autocomplete-group.component`,files:[`autocomplete/autocomplete-group.component.ts`,`autocomplete/autocomplete-group.component.html`]}},{type:`stacked-example`,content:{name:`Custom display`,id:`autocomplete/autocomplete-custom-display.component`,files:[`autocomplete/autocomplete-custom-display.component.ts`,`autocomplete/autocomplete-custom-display.component.html`]}},{type:`stacked-example`,content:{name:`Active first`,id:`autocomplete/autocomplete-active-first.component`,files:[`autocomplete/autocomplete-active-first.component.ts`,`autocomplete/autocomplete-active-first.component.html`]}},{type:`stacked-example`,content:{name:`Disabled`,id:`autocomplete/autocomplete-disabled.component`,files:[`autocomplete/autocomplete-disabled.component.ts`,`autocomplete/autocomplete-disabled.component.html`,`autocomplete/autocomplete-disabled.component.scss`]}}],props:[{name:`nbAutocomplete`,shortDescription:"The `nb-autocomplete` with the options.",kind:`input`,type:`NbAutocompleteComponent<T>`,isStatic:!1,required:!0,property:`autocomplete`},{name:`customOverlayHost`,shortDescription:`An element to position the options at instead of the input.`,kind:`input`,type:`ElementRef`,isStatic:!1,required:null},{name:`isClosed`,shortDescription:`Whether the options are closed.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`isOpen`,shortDescription:`Whether the options are open.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`overlayHost`,shortDescription:"The element the options overlay is positioned at: `customOverlayHost` until a component such as `nb-tag-list`\nsets another, or else the input.",kind:`property`,type:`WritableSignal<ElementRef<any> | undefined>`,isStatic:!1,required:null},{name:`overlayOffset`,shortDescription:`The options' distance from the input, in pixels.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`},default:8},{name:`scrollStrategy`,shortDescription:"What scrolling the page does while the options are open: `block` (default) prevents it, `close` closes them,\n`reposition` moves them along, and `noop` leaves them where they are.",kind:`input`,type:`NbScrollStrategies`,isStatic:!1,required:null,control:{kind:`select`,options:[`noop`,`close`,`block`,`reposition`]},default:`block`},{name:`hasActiveOption`,shortDescription:`Whether the open options have an active option, which Enter selects.`,kind:`property`,type:`boolean`,isStatic:!1,required:null}],methods:[{name:`countGroupLabelsBeforeOption`,isDocsPrivate:!1,shortDescription:`The position of the option's group among the groups, counting from 1, or 0 for an option outside groups.`,description:``,type:[`number`],isStatic:!1,params:[{name:`optionIndex`,type:`number`,shortDescription:``,description:``},{name:`options`,type:`ReadonlyArray<NbOptionComponent<T>>`,shortDescription:``,description:``},{name:`optionGroups`,type:`ReadonlyArray<NbOptionGroupComponent>`,shortDescription:``,description:``}]},{name:`getOptionScrollPosition`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`number`],isStatic:!1,params:[{name:`optionOffset`,type:`number`,shortDescription:``,description:``},{name:`optionHeight`,type:`number`,shortDescription:``,description:``},{name:`currentScrollPosition`,type:`number`,shortDescription:``,description:``},{name:`portalHeight`,type:`number`,shortDescription:``,description:``}]},{name:`handleBlur`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`handleInput`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`handleKeydown`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`hide`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`ngOnDestroy`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`registerOnChange`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`(value: T | string) => void`,shortDescription:``,description:``}]},{name:`registerOnTouched`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`fn`,type:`() => void`,shortDescription:``,description:``}]},{name:`setDisabledState`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`disabled`,type:`boolean`,shortDescription:``,description:``}]},{name:`show`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`writeValue`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`value`,type:`T`,shortDescription:``,description:``}]}],slag:`nbautocompletedirective`,overview:[{type:`text`,content:[{source:`## NbAutocompleteDirective

Attaches an \`nb-autocomplete\` to an input: its options open below the input when the user focuses or
clicks it, or types, and the chosen one fills the input.`,title:`NbAutocompleteDirective`,fragment:`nbautocompletedirective`}]},{type:`text`,content:[{source:`The input is a combobox. Up and Down open the options and move the active one, Enter selects it, Escape closes
the options and keeps the text, and they close when the focus leaves them. A form control bound to the input gets
the typed text as well as the value of a chosen option.`,title:`The input`,fragment:`the-input`}]},{type:`stacked-example`,content:{name:`Showcase`,id:`autocomplete/autocomplete-showcase.component`,files:[`autocomplete/autocomplete-showcase.component.ts`,`autocomplete/autocomplete-showcase.component.html`]}},{type:`text`,content:[{source:"### Installation\n\nImport `NbAutocompleteDirective`, `NbAutocompleteComponent`, `NbOptionComponent` into your standalone component:\n```ts\n@Component({\n  imports: [NbAutocompleteDirective, NbAutocompleteComponent, NbOptionComponent],\n})\nexport class PageComponent { }\n```\n\n### Usage\n\nThe input binds to a form control or `ngModel`:",title:`Installation`,fragment:`installation`}]},{type:`stacked-example`,content:{name:`Autocomplete form binding`,id:`autocomplete/autocomplete-form.component`,files:[`autocomplete/autocomplete-form.component.ts`,`autocomplete/autocomplete-form.component.html`]}},{type:`text`,content:[{source:"Options are grouped with `nb-option-group`:",title:`Options are`,fragment:`options-are`}]},{type:`stacked-example`,content:{name:`Grouping`,id:`autocomplete/autocomplete-group.component`,files:[`autocomplete/autocomplete-group.component.ts`,`autocomplete/autocomplete-group.component.html`]}},{type:`text`,content:[{source:"`handleDisplayFn` turns a value into the text shown in the input, e.g. for options with object values:",title:`handleDisplayFn turns`,fragment:`handledisplayfn-turns`}]},{type:`stacked-example`,content:{name:`Custom display`,id:`autocomplete/autocomplete-custom-display.component`,files:[`autocomplete/autocomplete-custom-display.component.ts`,`autocomplete/autocomplete-custom-display.component.html`]}},{type:`text`,content:[{source:"With `activeFirst` the first option is active as soon as the options open, so Enter selects it:",title:`With activeFirst`,fragment:`with-activefirst`}]},{type:`stacked-example`,content:{name:`Active first`,id:`autocomplete/autocomplete-active-first.component`,files:[`autocomplete/autocomplete-active-first.component.ts`,`autocomplete/autocomplete-active-first.component.html`]}},{type:`text`,content:[{source:"The input is disabled with `disabled`, or through its form control:",title:`The input`,fragment:`the-input`}]},{type:`stacked-example`,content:{name:`Disabled`,id:`autocomplete/autocomplete-disabled.component`,files:[`autocomplete/autocomplete-disabled.component.ts`,`autocomplete/autocomplete-disabled.component.html`,`autocomplete/autocomplete-disabled.component.scss`]}}]},{kind:`component`,name:`NbAutocompleteComponent`,selector:`nb-autocomplete`,module:`@liquid-js/lyr-core`,playground:[{markup:`<input nbInput [nbAutocomplete]="auto" />
<nb-autocomplete #auto>
  <nb-option value="Apple">Apple</nb-option>
  <nb-option value="Banana">Banana</nb-option>
  <nb-option value="Cherry">Cherry</nb-option>
</nb-autocomplete>`}],projects:!0,description:``,shortDescription:``,styles:[],liveExamples:[],props:[{name:`activeFirst`,shortDescription:`Makes the first option active whenever the options open or change, so Enter selects it at once.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`fieldLabelledBy`,shortDescription:"What names the field it's attached to, which the list is named by; `NbAutocompleteDirective` sets them.",kind:`property`,type:`WritableSignal<string | null>`,isStatic:!1,required:null},{name:`handleDisplayFn`,shortDescription:`Turns a value into the text shown in the input, e.g. an object's name. It's given the text typed in the input
too.`,kind:`input`,type:`(value: T | string) => string`,isStatic:!1,required:null},{name:`hostRef`,shortDescription:"The element the options are positioned at, which `NbAutocompleteDirective` sets when they first open.",kind:`property`,type:`ElementRef<HTMLElement>`,isStatic:!1,required:null},{name:`id`,shortDescription:"Id of the listbox, which the input's `aria-controls` points to while the options are open.",kind:`property`,type:`string`,isStatic:!1,required:null},{name:`options`,shortDescription:`The options in the content, inside groups or not.`,kind:`property`,type:`Signal<readonly NbOptionComponent<T>[]>`,isStatic:!1,required:null},{name:`optionsListClass`,shortDescription:"Class of the `nb-option-list` holding the options.",kind:`input`,type:`NbClassInput`,isStatic:!1,required:null,control:{kind:`text`}},{name:`optionsPanelClass`,shortDescription:`Class of the overlay panel around the options list.`,kind:`input`,type:`string | string[]`,isStatic:!1,required:null,control:{kind:`text`}},{name:`optionsWidth`,shortDescription:`Width of the options list, in pixels; the input's width by default.`,kind:`input`,type:`number`,isStatic:!1,required:null,control:{kind:`number`}},{name:`overlayPosition`,shortDescription:"Current overlay position, which `NbAutocompleteDirective` sets and the options list renders with.",kind:`property`,type:`WritableSignal<NbPosition>`,isStatic:!1,required:null},{name:`portal`,shortDescription:`The portal with the options list, which the directive attaches to its overlay.`,kind:`property`,type:`Signal<NbPortalDirective | undefined>`,isStatic:!1,required:null},{name:`selectedChange`,shortDescription:`Emits the value of an option chosen with a click or Enter, and a value the form control writes.`,kind:`output`,type:`T | undefined`,isStatic:!1,required:null},{name:`size`,shortDescription:`The size in use: the input's, the field's, the app's default for fields, or 'medium'.`,kind:`property`,type:`WritableSignal<NbComponentSize>`,isStatic:!1,required:null},{name:`size`,shortDescription:"The size of the options: `tiny`, `small`, `medium`, `large` or `giant`. Unset, they match the field the\nautocomplete is attached to, as a select's options match the select.",kind:`input`,type:`NbComponentSize | undefined`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},property:`sizeInput`},{name:`hostWidth`,shortDescription:"The width of the element the options are positioned at, which the options take unless `optionsWidth` is set.",kind:`property`,type:`number`,isStatic:!1,required:null}],methods:[{name:`emitSelected`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`selected`,type:`T`,shortDescription:``,description:``}]},{name:`setHost`,isDocsPrivate:!1,shortDescription:"Called by `NbAutocompleteDirective` when the options first open, with the element they are positioned at, for\ntheir width, and the size of the field they match.",description:``,type:[`void`],isStatic:!1,params:[{name:`hostRef`,type:`ElementRef<HTMLElement>`,shortDescription:``,description:``},{name:`fieldSize`,type:`Signal<NbComponentSize>`,shortDescription:``,description:``}]}],slag:`nbautocompletecomponent`,overview:[{type:`text`,content:[{source:`## NbAutocompleteComponent

The options of an \`input[nbAutocomplete]\`, which the directive shows in an overlay below the input.`,title:`NbAutocompleteComponent`,fragment:`nbautocompletecomponent`}]}]},{kind:`component`,name:`NbOptionComponent`,selector:`nb-option`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`option-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`option-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`option-text-font-family`,description:``,value:`Inter, sans-serif`,parent:`text-subtitle-font-family`},{name:`option-hover-background-color`,description:``,value:`rgba(143, 155, 179, 0.16)`,parent:`color-basic-transparent-hover`},{name:`option-hover-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`option-active-background-color`,description:``,value:`rgba(143, 155, 179, 0.24)`,parent:`color-basic-transparent-active`},{name:`option-active-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`option-focus-background-color`,description:``,value:`rgba(143, 155, 179, 0.24)`,parent:`color-basic-transparent-focus`},{name:`option-focus-text-color`,description:``,value:`#222b45`,parent:`text-basic-color`},{name:`option-selected-background-color`,description:``,value:`#3469d1`,parent:`color-primary-default`},{name:`option-selected-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`option-selected-hover-background-color`,description:``,value:`#5c89e4`,parent:`color-primary-hover`},{name:`option-selected-hover-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`option-selected-active-background-color`,description:``,value:`#2955b1`,parent:`color-primary-active`},{name:`option-selected-active-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`option-selected-focus-background-color`,description:``,value:`#2955b1`,parent:`color-primary-focus`},{name:`option-selected-focus-text-color`,description:``,value:`#ffffff`,parent:`text-control-primary-color`},{name:`option-disabled-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`option-disabled-text-color`,description:``,value:`rgba(143, 155, 179, 0.48)`,parent:`text-disabled-color`},{name:`option-tiny-text-font-size`,description:``,value:`0.75rem`,parent:`text-caption-2-font-size`},{name:`option-tiny-text-font-weight`,description:``,value:`600`,parent:`text-caption-2-font-weight`},{name:`option-tiny-text-line-height`,description:``,value:`1rem`,parent:`text-caption-2-line-height`},{name:`option-tiny-padding`,description:``,value:`0.1875rem`},{name:`option-tiny-padding-inline`,description:``,value:`0.625rem`,parent:`control-tiny-inset`},{name:`option-small-text-font-size`,description:``,value:`0.8125rem`,parent:`text-subtitle-2-font-size`},{name:`option-small-text-font-weight`,description:``,value:`600`,parent:`text-subtitle-2-font-weight`},{name:`option-small-text-line-height`,description:``,value:`1.5rem`,parent:`text-subtitle-2-line-height`},{name:`option-small-padding`,description:``,value:`0.1875rem`},{name:`option-small-padding-inline`,description:``,value:`0.875rem`,parent:`control-small-inset`},{name:`option-medium-text-font-size`,description:``,value:`0.9375rem`,parent:`text-subtitle-font-size`},{name:`option-medium-text-font-weight`,description:``,value:`600`,parent:`text-subtitle-font-weight`},{name:`option-medium-text-line-height`,description:``,value:`1.5rem`,parent:`text-subtitle-line-height`},{name:`option-medium-padding`,description:``,value:`0.4375rem`},{name:`option-medium-padding-inline`,description:``,value:`1.125rem`,parent:`control-medium-inset`},{name:`option-large-text-font-size`,description:``,value:`0.9375rem`,parent:`text-subtitle-font-size`},{name:`option-large-text-font-weight`,description:``,value:`600`,parent:`text-subtitle-font-weight`},{name:`option-large-text-line-height`,description:``,value:`1.5rem`,parent:`text-subtitle-line-height`},{name:`option-large-padding`,description:``,value:`0.6875rem`},{name:`option-large-padding-inline`,description:``,value:`1.125rem`,parent:`control-large-inset`},{name:`option-giant-text-font-size`,description:``,value:`1.125rem`,parent:`text-heading-6-font-size`},{name:`option-giant-text-font-weight`,description:``,value:`700`,parent:`text-heading-6-font-weight`},{name:`option-giant-text-line-height`,description:``,value:`1.5rem`,parent:`text-heading-6-line-height`},{name:`option-giant-padding`,description:``,value:`0.9375rem`},{name:`option-giant-padding-inline`,description:``,value:`1.375rem`,parent:`control-giant-inset`}]}],liveExamples:[],props:[{name:`depth`,shortDescription:`How deep it is in its select: 1 at the top, 2 in a nested option, and so on.`,kind:`property`,type:`number`,isStatic:!1,required:null},{name:`disabled`,shortDescription:"Disables the option. An option in a disabled `nb-option-group` is disabled too.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1,property:`disabledInput`},{name:`filtered`,shortDescription:`Whether a select's search left the option out.`,kind:`property`,type:`WritableSignal<boolean>`,isStatic:!1,required:null},{name:`id`,shortDescription:"Unique id of the element, for ARIA references such as `aria-activedescendant`.",kind:`property`,type:`string`,isStatic:!1,required:null},{name:`multiple`,shortDescription:`Whether the option is in a multiple select.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`ownDisabled`,shortDescription:"Whether the option is disabled by itself or its group, as opposed to by its select's `maxSelections`.",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`parentNested`,shortDescription:`The nested option this one is in.`,kind:`property`,type:`NbOptionNestedComponent | null`,isStatic:!1,required:null},{name:`selectAll`,shortDescription:"In a multiple select, makes this the option that selects all others, or clears them when they're all selected.\nIt acts on the options a search shows, and up to `maxSelections`.",kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`selected`,shortDescription:`Whether the option is selected.`,kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`selectionChange`,shortDescription:`Emits the option as it's selected or deselected.`,kind:`output`,type:`NbOptionComponent<T>`,isStatic:!1,required:null},{name:`value`,shortDescription:`The value the select gets when the option is selected; an option without one clears the selection.`,kind:`input`,type:`unknown`,isStatic:!1,required:null},{name:`withCheckbox`,shortDescription:"Whether the option shows a checkbox: in a multiple select, unless it clears the selection (`null` is a value in a\n`nullable` select).",kind:`property`,type:`Signal<boolean>`,isStatic:!1,required:null},{name:`disabled`,shortDescription:"Whether the option is disabled: by itself, its group, a nested option it's in, or its select's `maxSelections`.\nA plain boolean, which the keyboard managers read.",kind:`property`,type:`boolean`,isStatic:!1,required:null}],methods:[{name:`constructor`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`NbOptionComponent`],isStatic:!1,params:[]},{name:`deselect`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`focus`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`getHostElement`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`HTMLElement`],isStatic:!1,params:[]},{name:`getLabel`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`string`],isStatic:!1,params:[]},{name:`onClick`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`event`,type:`Event`,shortDescription:``,description:``}]},{name:`select`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`setActiveStyles`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`setInactiveStyles`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`setNestedView`,isDocsPrivate:!1,shortDescription:`Set by a select with nested options: whether the option is out of view (in a collapsed or drilled-past nested
option), and how deep it is in the view, as an item of its tree.`,description:``,type:[`void`],isStatic:!1,params:[{name:`collapsed`,type:`boolean`,shortDescription:``,description:``},{name:`level`,type:`number`,shortDescription:``,description:``}]}],slag:`nboptioncomponent`,overview:[{type:`text`,content:[{source:"## NbOptionComponent\n\nAn option of an `nb-select` or `nb-autocomplete`, with the `value` it selects; its content is its label. A\n`disabled` option can't be chosen.",title:`NbOptionComponent`,fragment:`nboptioncomponent`}]}]},{kind:`component`,name:`NbOptionListComponent`,selector:`nb-option-list`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`option-list-max-height`,description:``,value:`20rem`},{name:`option-list-scrollbar-color`,description:``,value:`#e4e9f2`,parent:`scrollbar-color`},{name:`option-list-scrollbar-background-color`,description:``,value:`#f7f9fc`,parent:`scrollbar-background-color`},{name:`option-list-scrollbar-width`,description:``,value:`0.3125rem`,parent:`scrollbar-width`},{name:`option-list-shadow`,description:``,value:`none`},{name:`option-list-background-color`,description:``,value:`#ffffff`,parent:`background-basic-color-1`},{name:`option-list-border-style`,description:``,value:`solid`},{name:`option-list-border-width`,description:``,value:`0.0625rem`},{name:`option-list-border-color`,description:``,value:`#e4e9f2`,parent:`border-basic-color-4`},{name:`option-list-border-radius`,description:``,value:`0.25rem`,parent:`border-radius`},{name:`option-list-adjacent-border-color`,description:``,value:`#e4e9f2`,parent:`option-list-border-color`},{name:`option-list-adjacent-border-style`,description:``,value:`solid`,parent:`option-list-border-style`},{name:`option-list-adjacent-border-width`,description:``,value:`0.0625rem`,parent:`option-list-border-width`},{name:`overlay-enter-animation-duration`,description:``,value:`120ms`},{name:`overlay-enter-animation-timing-function`,description:``,value:`ease-out`},{name:`overlay-leave-animation-duration`,description:``,value:`100ms`},{name:`overlay-leave-animation-timing-function`,description:``,value:`ease-out`},{name:`overlay-hidden-transform`,description:``,value:`translateY(-0.25rem)`}]}],liveExamples:[],props:[{name:`label`,shortDescription:`The list's name for assistive technology, where nothing in the page names it.`,kind:`input`,type:`string | null`,isStatic:!1,required:null,control:{kind:`text`}},{name:`labelledBy`,shortDescription:`Ids of what names the list for assistive technology, e.g. its field's label.`,kind:`input`,type:`string | null`,isStatic:!1,required:null,control:{kind:`text`}},{name:`listId`,shortDescription:`Id of the listbox, for a search input that controls it.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}},{name:`listRole`,shortDescription:"The role of the list: a `tree` when it has nested options.",kind:`input`,type:`'listbox' | 'tree'`,isStatic:!1,required:null,control:{kind:`select`,options:[`listbox`,`tree`]},default:`listbox`},{name:`multiple`,shortDescription:`Whether more than one option can be selected, for assistive technology.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`position`,isDocsPrivate:!0,shortDescription:`Where it opens, relative to its field.`,kind:`input`,type:`NbPosition`,isStatic:!1,required:null,control:{kind:`select`,options:[`top`,`bottom`,`left`,`right`,`start`,`end`,`top-end`,`top-start`,`bottom-end`,`bottom-start`,`end-top`,`end-bottom`,`start-top`,`start-bottom`]}},{name:`size`,isDocsPrivate:!0,shortDescription:`The size of the field it opens from, which its options take.`,kind:`input`,type:`NbComponentSize`,isStatic:!1,required:null,control:{kind:`select`,options:[`tiny`,`small`,`medium`,`large`,`giant`]},default:`medium`}],methods:[{name:`getScrollTop`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`number`],isStatic:!1,params:[]},{name:`ngAfterViewInit`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[]},{name:`setScrollTop`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`scrollTop`,type:`number`,shortDescription:``,description:``}]}],slag:`nboptionlistcomponent`,overview:[{type:`text`,content:[{source:`## NbOptionListComponent

The scrolling container of options, groups and nested options, which a select or autocomplete opens in an overlay.
With 100 or more options shown, it lays out only the ones near its view; see \`NbOptionListWindowing\`.`,title:`NbOptionListComponent`,fragment:`nboptionlistcomponent`}]}]},{kind:`component`,name:`NbOptionGroupComponent`,selector:`nb-option-group`,module:`@liquid-js/lyr-core`,projects:!0,description:``,shortDescription:``,styles:[{shortDescription:``,styles:[{name:`option-group-text-color`,description:``,value:`#8f9bb3`,parent:`text-hint-color`},{name:`option-group-text-font-weight`,description:``,value:`400`,parent:`text-paragraph-font-weight`},{name:`option-group-tiny-start-padding`,description:``,value:`1.875rem`,parent:`option-tiny-padding-inline`},{name:`option-group-small-start-padding`,description:``,value:`2.125rem`,parent:`option-small-padding-inline`},{name:`option-group-medium-start-padding`,description:``,value:`2.375rem`,parent:`option-medium-padding-inline`},{name:`option-group-large-start-padding`,description:``,value:`2.375rem`,parent:`option-large-padding-inline`},{name:`option-group-giant-start-padding`,description:``,value:`2.625rem`,parent:`option-giant-padding-inline`}]}],liveExamples:[],props:[{name:`disabled`,shortDescription:`Disables the options in the group.`,kind:`input`,type:`boolean`,isStatic:!1,required:null,control:{kind:`boolean`},default:!1},{name:`title`,shortDescription:`The group's heading, which names its options for assistive technology too.`,kind:`input`,type:`string`,isStatic:!1,required:null,control:{kind:`text`}}],methods:[{name:`addOption`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`option`,type:`{filtered: Signal<boolean>}`,shortDescription:``,description:``}]},{name:`removeOption`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`void`],isStatic:!1,params:[{name:`option`,type:`{filtered: Signal<boolean>}`,shortDescription:``,description:``}]},{name:`setNestedView`,isDocsPrivate:!1,shortDescription:`Set by its select: whether nothing in the group is in view, e.g. the list is drilled into a nested option outside
it, which hides it; or whether the list is drilled into a nested option in it, which hides only its title.`,description:``,type:[`void`],isStatic:!1,params:[{name:`collapsed`,type:`boolean`,shortDescription:``,description:``},{name:`drilledInto`,type:`boolean`,shortDescription:``,description:``}]}],slag:`nboptiongroupcomponent`,overview:[{type:`text`,content:[{source:"## NbOptionGroupComponent\n\nGroups the options of a select or autocomplete under a `title`; a `disabled` group disables its options. The group\nhides while a search leaves out all its options.",title:`NbOptionGroupComponent`,fragment:`nboptiongroupcomponent`}]}]}];var E={"autocomplete/autocomplete-showcase.component.ts":`import { Component, ElementRef, signal, viewChild } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-showcase',
    templateUrl: './autocomplete-showcase.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        NbAutocompleteDirective,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteShowcaseComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly filteredOptions = signal(this.options)

    readonly input = viewChild.required<ElementRef<HTMLInputElement>>('autoInput')

    private filter(value: string): string[] {
        const filterValue = value.toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    onChange() {
        this.filteredOptions.set(this.filter(this.input().nativeElement.value))
    }

    onSelectionChange(value?: string) {
        this.filteredOptions.set(this.filter(value ?? ''))
    }

}
`,"autocomplete/autocomplete-showcase.component.html":`<nb-card size="small">
    <nb-card-body>

        <input #autoInput
            nbInput
            type="text"
            (input)="onChange()"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto
            (selectedChange)="onSelectionChange($event)">

            @for (option of filteredOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
`,"autocomplete/autocomplete-form.component.ts":`import { Component, signal } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-form',
    templateUrl: './autocomplete-form.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteFormComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly inputFormControl = new FormControl()
    readonly filteredControlOptions = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )
    readonly filteredNgModelOptions = signal(this.options)
    value?: string

    private filter(value: string): string[] {
    // The model is null or undefined when the input is cleared.
        const filterValue = (value ?? '').toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    onModelChange(value: string) {
        this.filteredNgModelOptions.set(this.filter(value))
    }
}
`,"autocomplete/autocomplete-form.component.html":`<nb-card size="small">
    <nb-card-body class="example-items-rows">

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Form control"
            [nbAutocomplete]="autoControl" />

        <nb-autocomplete #autoControl>

            @for (option of filteredControlOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

        <input [ngModel]="value"
            (ngModelChange)="onModelChange($event)"
            nbInput
            type="text"
            placeholder="ngModel"
            [nbAutocomplete]="autoNgModel" />

        <nb-autocomplete #autoNgModel>

            @for (option of filteredNgModelOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
`,"autocomplete/autocomplete-group.component.ts":`import { Component } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionGroupComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

export interface Group {
    name: string
    children: string[]
}

@Component({
    selector: 'nb-autocomplete-group',
    templateUrl: './autocomplete-group.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionGroupComponent,
        NbOptionComponent
    ]
})
export class AutocompleteGroupComponent {

    readonly groups: Group[] = [
        {
            name: 'Group 1',
            children: ['Option 11', 'Option 12', 'Option 13']
        },
        {
            name: 'Group 2',
            children: ['Option 21', 'Option 22', 'Option 23']
        },
        {
            name: 'Group 3',
            children: ['Option 31', 'Option 32', 'Option 33']
        }
    ]

    readonly inputFormControl = new FormControl()
    readonly filteredGroups = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )

    private filterChildren(children: string[], filterValue: string) {
        return children.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    private filter(value: string): Group[] {
        const filterValue = value.toLowerCase()
        return this.groups
            .map((group) => ({
                name: group.name,
                children: this.filterChildren(group.children, filterValue)
            }))
            .filter((group) => group.children.length)
    }

    trackByFn(index: number, item: Group) {
        return item.name
    }

}
`,"autocomplete/autocomplete-group.component.html":`<nb-card size="medium">
    <nb-card-body>

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto>

            @for (group of filteredGroups(); track trackByFn($index, group)) {
            <nb-option-group [title]="group.name">
                @for (option of group.children; track option) {
                <nb-option [value]="option">
                    {{ option }}
                </nb-option>
                }
            </nb-option-group>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
`,"autocomplete/autocomplete-custom-display.component.ts":`import { Component } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-custom-display',
    templateUrl: './autocomplete-custom-display.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteCustomDisplayComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly inputFormControl = new FormControl()
    readonly filteredOptions = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )

    private filter(value: string): string[] {
        const filterValue = value.toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

    viewHandle(value: string) {
        return value.toUpperCase()
    }
}
`,"autocomplete/autocomplete-custom-display.component.html":`<nb-card size="small">
    <nb-card-body>

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto
            [handleDisplayFn]="viewHandle">

            @for (option of filteredOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
`,"autocomplete/autocomplete-active-first.component.ts":`import { Component } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'

import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { map, startWith } from 'rxjs/operators'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-active-first',
    templateUrl: './autocomplete-active-first.component.html',
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbInputDirective,
        FormsModule,
        NbAutocompleteDirective,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteActiveFirstComponent {

    readonly options = ['Option 1', 'Option 2', 'Option 3']
    readonly inputFormControl = new FormControl()
    readonly filteredOptions = toSignal(
        this.inputFormControl.valueChanges.pipe(
            startWith(''),
            map((filterString) => this.filter(filterString))
        )
    )

    private filter(value: string): string[] {
        const filterValue = value.toLowerCase()
        return this.options.filter((optionValue) => optionValue.toLowerCase().includes(filterValue))
    }

}
`,"autocomplete/autocomplete-active-first.component.html":`<nb-card size="small">
    <nb-card-body>

        <input [formControl]="inputFormControl"
            nbInput
            type="text"
            placeholder="Enter value"
            [nbAutocomplete]="auto" />

        <nb-autocomplete #auto
            activeFirst>

            @for (option of filteredOptions(); track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }

        </nb-autocomplete>

    </nb-card-body>
</nb-card>
`,"autocomplete/autocomplete-disabled.component.ts":`import { Component } from '@angular/core'
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbButtonComponent,
    NbInputDirective,
    NbAutocompleteDirective,
    NbAutocompleteComponent,
    NbOptionComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-autocomplete-disabled',
    templateUrl: './autocomplete-disabled.component.html',
    styleUrls: ['./autocomplete-disabled.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbInputDirective,
        NbAutocompleteDirective,
        FormsModule,
        ReactiveFormsModule,
        NbAutocompleteComponent,
        NbOptionComponent
    ]
})
export class AutocompleteDisabledComponent {
    options = ['Option 1', 'Option 2', 'Option 3']
    disabled = true
    inputFormControl = new FormControl({ value: null, disabled: true })

    toggleDisabled() {
        this.disabled = !this.disabled
        if (this.disabled) {
            this.inputFormControl.disable()
        } else {
            this.inputFormControl.enable()
        }
    }
}
`,"autocomplete/autocomplete-disabled.component.html":`<nb-card size="small">
    <nb-card-body class="example-items-col">

        <button (click)="toggleDisabled()"
            nbButton>Toggle disabled</button>

        <label>
            <span class="label">Disabled via <i>disabled</i> attribute</span>
            <input [nbAutocomplete]="auto"
                [disabled]="disabled"
                nbInput
                type="text"
                placeholder="Plain input" />
        </label>

        <label>
            <span class="label">Disabled via <i>formControl</i></span>
            <input [nbAutocomplete]="auto"
                [formControl]="inputFormControl"
                nbInput
                type="text"
                placeholder="Form control" />
        </label>

        <nb-autocomplete #auto>
            @for (option of options; track option) {
            <nb-option [value]="option">
                {{ option }}
            </nb-option>
            }
        </nb-autocomplete>

    </nb-card-body>
</nb-card>
`,"autocomplete/autocomplete-disabled.component.scss":`.label {
    display: block;
    margin-bottom: 0.5rem;
}
`};function H(e,n){if(e&1&&Ov(0,`ngd-autocomplete-examples`,3),e&2){let t=BS(),o=t.$implicit,I=t.host;Rv(`id`,o)(`host`,I)}}function U(e,n){if(e&1&&MS(0,H,1,2,`ngd-autocomplete-examples`,3),e&2){let o=n.$implicit;NS(o.split(`/`)[0]===`autocomplete`?0:-1)}}var h=class e{constructor(){this.frame=P;this.components=T;this.tab=kt()}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵcmp=iM({type:e,selectors:[[`ngd-components-forms-autocomplete-page`]],hostAttrs:[2,`display`,`contents`],features:[LN([ce(E)])],decls:3,vars:5,consts:[[`ngdPageExamples`,``],[3,`frame`,`tab`],[3,`source`,`tabs`,`tab`],[3,`id`,`host`]],template:function(t,o){t&1&&(mv(0,U,1,1,`ng-template`,0),Bs(1,`ngd-page`,1),Ov(2,`ngd-tabbed-block`,2),kd()),t&2&&(gC(),Rv(`frame`,o.frame)(`tab`,o.tab),gC(),Rv(`source`,o.components)(`tabs`,o.frame.tabs)(`tab`,o.tab))},dependencies:[Q,_e,K,u],encapsulation:2})}};export{h as default};