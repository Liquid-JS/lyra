import{t as E}from"./chunk-ChnnvbY6.js";import"./chunk-CofHnewz.js";import"./chunk-CdEMK-0g.js";import"./chunk-CxKLt1SZ.js";import"./chunk-7ThFRYNx.js";import"./chunk-BXZMBkjm.js";import"./chunk-CojJ0Krj.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";import"./chunk-u5qI-zY8.js";var c={type:`page`,name:`NbPasswordAuthStrategy`,slag:`auth_nbpasswordauthstrategy`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var g={kind:`service`,name:`NbPasswordAuthStrategy`,module:`@liquid-js/lyr-auth`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`authenticate`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`data`,type:`unknown`,shortDescription:``,description:``}]},{name:`createToken`,isDocsPrivate:!1,inherited:`NbAuthStrategy.createToken`,shortDescription:"Creates a token of the options' token class from a value, e.g. a response; with `failWhenInvalidToken`, an\ninvalid one throws.",description:``,type:[`NbAuthToken`],isStatic:!1,params:[{name:`value`,type:`unknown`,shortDescription:``,description:``},{name:`failWhenInvalidToken`,type:`boolean`,shortDescription:``,description:``}]},{name:`getName`,isDocsPrivate:!1,inherited:`NbAuthStrategy.getName`,shortDescription:``,description:``,type:[`string`],isStatic:!1,params:[]},{name:`getOption`,isDocsPrivate:!1,inherited:`NbAuthStrategy.getOption`,shortDescription:"The option at a dotted path, such as `'login.redirect.success'`, typed by the strategy's options class; `undefined`\nbefore the options are set.",description:``,type:[`NbPathValue<NbPasswordAuthStrategyOptions | undefined, P>`],isStatic:!1,params:[{name:`key`,type:`P`,shortDescription:``,description:``}]},{name:`logout`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[]},{name:`refreshToken`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`data`,type:`unknown`,shortDescription:``,description:``}]},{name:`register`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`data`,type:`unknown`,shortDescription:``,description:``}]},{name:`requestPassword`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`data`,type:`unknown`,shortDescription:``,description:``}]},{name:`resetPassword`,isDocsPrivate:!1,shortDescription:"Sends the data with the reset password token of the page's query, under the options' `resetPasswordTokenKey`.",description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`data`,type:`Record<string, unknown>`,shortDescription:``,description:``}]},{name:`setOptions`,isDocsPrivate:!1,inherited:`NbAuthStrategy.setOptions`,shortDescription:`Sets the options the strategy works with, over its defaults; they can be partial.`,description:``,type:[`void`],isStatic:!1,params:[{name:`options`,type:`NbAuthDeepPartial<NbPasswordAuthStrategyOptions>`,shortDescription:``,description:``}]},{name:`setup`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`[NbAuthStrategyClass, NbPasswordAuthStrategyOptions]`],isStatic:!0,params:[{name:`options`,type:`NbPasswordAuthStrategyOptions`,shortDescription:``,description:``}]}],slag:`nbpasswordauthstrategy`,overview:[{type:`text`,content:[{source:"## NbPasswordAuthStrategy\n\nSigns in, up and out, and requests and resets the password, against an email and password backend. Each action\n(`login`, `register`, `requestPass`, `resetPass`, `logout`, `refreshToken`) sends its data to its `endpoint` after\n`baseEndpoint`, reads the token, messages and errors from the response with the `token`, `messages` and `errors`\ngetters, and redirects as its `redirect` says; `resetPass` adds the reset token from the page's query under\n`resetPasswordTokenKey`. With `requireValidToken`, a response without a valid token fails the action.",title:`NbPasswordAuthStrategy`,fragment:`nbpasswordauthstrategy`}]},{type:`text`,content:[{source:`Strategy settings; \`setup\` takes the ones to change, over these defaults. \`defaultErrors\` and \`defaultMessages\` are
the \`authStrategy\` texts (\`provideNbTexts\`), unless the given options set them:

\`\`\`ts
export class NbPasswordAuthStrategyOptions extends NbAuthStrategyOptions {
 name = '';
 baseEndpoint?: string = '/api/auth/';
 login?: boolean | NbPasswordStrategyModule = {
   alwaysFail: false,
   endpoint: 'login',
   method: 'post',
   requireValidToken: true,
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Login/Email combination is not correct, please try again.'],
   defaultMessages: ['You have been successfully logged in.'],
 };
 register?: boolean | NbPasswordStrategyModule = {
   alwaysFail: false,
   endpoint: 'register',
   method: 'post',
   requireValidToken: true,
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['You have been successfully registered.'],
 };
 requestPass?: boolean | NbPasswordStrategyModule = {
   endpoint: 'request-pass',
   method: 'post',
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['Reset password instructions have been sent to your email.'],
 };
 resetPass?: boolean | NbPasswordStrategyReset = {
   endpoint: 'reset-pass',
   method: 'put',
   redirect: {
     success: '/',
     failure: null,
   },
   resetPasswordTokenKey: 'reset_password_token',
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['Your password has been successfully changed.'],
 };
 logout?: boolean | NbPasswordStrategyReset = {
   alwaysFail: false,
   endpoint: 'logout',
   method: 'delete',
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['You have been successfully logged out.'],
 };
 refreshToken?: boolean | NbPasswordStrategyModule = {
   endpoint: 'refresh-token',
   method: 'post',
   requireValidToken: true,
   redirect: {
     success: null,
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['Your token has been successfully refreshed.'],
 };
 token?: NbPasswordStrategyToken = {
   class: NbAuthSimpleToken,
   key: 'data.token',
   getter: (module, res, options) => getDeepFromObject(res.body, options.token.key),
 };
 errors?: NbPasswordStrategyMessage = {
   key: 'data.errors',
   getter: (module, res, options) =>
     nbAuthMessages(getDeepFromObject(res.error, options.errors.key, options[module].defaultErrors)),
 };
 messages?: NbPasswordStrategyMessage = {
   key: 'data.messages',
   getter: (module, res, options) =>
     nbAuthMessages(getDeepFromObject(res.body, options.messages.key, options[module].defaultMessages)),
 };
 validation?: {
   password?: {
     required?: boolean;
     minLength?: number;
     maxLength?: number;
     regexp?: string;
   };
   email?: {
     required?: boolean;
     regexp?: string;
   };
   fullName?: {
     required?: boolean;
     minLength?: number;
     maxLength?: number;
     regexp?: string;
   };
 };
}
\`\`\``,title:`Strategy settings;`,fragment:`strategy-settings`}]}]};var s=class n{constructor(){this.frame=c;this.component0=g}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-extras-auth-nbpasswordauthstrategy-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`source`]],template:function(e,a){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-component-block`,1),Od()),e&2&&(wv(`frame`,a.frame),iC(),wv(`source`,a.component0))},dependencies:[Q,E],encapsulation:2})}};export{s as default};