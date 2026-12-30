import{t as E}from"./chunk-CfvRb-gi.js";import"./chunk-CuiFZ-3f.js";import"./chunk-D1IAL9Pm.js";import"./chunk-JSjy1Fuk.js";import"./chunk-ix1Uv5ZL.js";import"./chunk-DUAWe7CV.js";import"./chunk-CzujFv1r.js";import"./chunk-BSXGn2o7.js";import"./chunk-DiQZTVkb.js";import"./chunk-42UFCTkg.js";import"./chunk-C8YKr_wo.js";import"./chunk-C1B9jZSE.js";import{t as Q}from"./chunk-BCtOm1sT.js";import"./chunk-D5Z7u1FY.js";import"./chunk-CkSN19Zf.js";import"./chunk-BjvBTwKr.js";import"./chunk-DHzq5nBK.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-LJERPCEA.js";import"./chunk-DqBXWry9.js";var d={type:`page`,name:`NbOAuth2AuthStrategy`,slag:`auth_nboauth2authstrategy`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var l={kind:`service`,name:`NbOAuth2AuthStrategy`,module:`@liquid-js/lyr-auth`,description:``,shortDescription:``,styles:[],liveExamples:[],props:[],methods:[{name:`authenticate`,isDocsPrivate:!1,shortDescription:`Sends the browser to sign in, or completes the sign-in it's back from; with the password grant, signs in with the
email and password.`,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`data`,type:`Pick<NbAuthCredentials, 'email' | 'password'>`,shortDescription:``,description:``}]},{name:`createToken`,isDocsPrivate:!1,inherited:`NbAuthStrategy.createToken`,shortDescription:"Creates a token of the options' token class from a value, e.g. a response; with `failWhenInvalidToken`, an\ninvalid one throws.",description:``,type:[`NbAuthToken`],isStatic:!1,params:[{name:`value`,type:`unknown`,shortDescription:``,description:``},{name:`failWhenInvalidToken`,type:`boolean`,shortDescription:``,description:``}]},{name:`getAuthorizationResult`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[]},{name:`getName`,isDocsPrivate:!1,inherited:`NbAuthStrategy.getName`,shortDescription:``,description:``,type:[`string`],isStatic:!1,params:[]},{name:`getOption`,isDocsPrivate:!1,inherited:`NbAuthStrategy.getOption`,shortDescription:"The option at a dotted path, such as `'login.redirect.success'`, typed by the strategy's options class; `undefined`\nbefore the options are set.",description:``,type:[`NbPathValue<NbOAuth2AuthStrategyOptions | undefined, P>`],isStatic:!1,params:[{name:`key`,type:`P`,shortDescription:``,description:``}]},{name:`logout`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[]},{name:`passwordToken`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`username`,type:`string`,shortDescription:``,description:``},{name:`password`,type:`string`,shortDescription:``,description:``}]},{name:`refreshToken`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`token`,type:`NbAuthRefreshableToken`,shortDescription:``,description:``}]},{name:`register`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`_data`,type:`unknown`,shortDescription:``,description:``}]},{name:`requestPassword`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`_data`,type:`unknown`,shortDescription:``,description:``}]},{name:`resetPassword`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`Observable<NbAuthResult>`],isStatic:!1,params:[{name:`_data`,type:`unknown`,shortDescription:``,description:``}]},{name:`setOptions`,isDocsPrivate:!1,inherited:`NbAuthStrategy.setOptions`,shortDescription:`Sets the options the strategy works with, over its defaults; they can be partial.`,description:``,type:[`void`],isStatic:!1,params:[{name:`options`,type:`NbAuthDeepPartial<NbOAuth2AuthStrategyOptions>`,shortDescription:``,description:``}]},{name:`setup`,isDocsPrivate:!1,shortDescription:``,description:``,type:[`[NbAuthStrategyClass, NbOAuth2AuthStrategyOptions]`],isStatic:!0,params:[{name:`options`,type:`NbOAuth2AuthStrategyOptions`,shortDescription:``,description:``}]}],slag:`nboauth2authstrategy`,overview:[{type:`text`,content:[{source:"## NbOAuth2AuthStrategy\n\nSigns in with an OAuth2 server. `authenticate` sends the browser to the `authorize` endpoint and, when it comes\nback with a code (or with a token, with `responseType: 'token'`), gets the token from the `token` endpoint; with\nthe password grant it posts the email and password to `token` instead. `refreshToken` posts the refresh token to\n`refresh`. `register`, `requestPassword` and `resetPassword` aren't supported.",title:`NbOAuth2AuthStrategy`,fragment:`nboauth2authstrategy`}]},{type:`text`,content:[{source:`Strategy settings; \`setup\` takes the ones to change, over these defaults. \`defaultErrors\` and \`defaultMessages\` are
the \`authStrategy\` texts (\`provideNbTexts\`), unless the given options set them:

\`\`\`ts
export enum NbOAuth2ResponseType {
  CODE = 'code',
  TOKEN = 'token',
}

export enum NbOAuth2GrantType {
  AUTHORIZATION_CODE = 'authorization_code',
  PASSWORD = 'password',
  REFRESH_TOKEN = 'refresh_token',
}

export enum NbOAuth2ClientAuthMethod {
  NONE = 'none',
  BASIC = 'basic',
  REQUEST_BODY = 'request-body',
}

export class NbOAuth2AuthStrategyOptions extends NbAuthStrategyOptions {
  name = '';
  baseEndpoint?: string = '';
  clientId = '';
  clientSecret?: string = '';
  clientAuthMethod?: string = NbOAuth2ClientAuthMethod.NONE;
  redirect?: { success?: string | null; failure?: string | null } = {
    success: '/',
    failure: null,
  };
  defaultErrors?: string[] = ['Something went wrong, please try again.'];
  defaultMessages?: string[] = ['You have been successfully authenticated.'];
  authorize?: {
    endpoint?: string;
    redirectUri?: string;
    responseType?: string;
    requireValidToken?: boolean; // used only with NbOAuth2ResponseType.TOKEN
    scope?: string;
    state?: string;
    pkce?: boolean;
    params?: { [key: string]: string };
    open?: (url: string) => unknown;
  } = {
    endpoint: 'authorize',
    responseType: NbOAuth2ResponseType.CODE,
    requireValidToken: true,
    pkce: true,
  };
  token?: {
    endpoint?: string;
    grantType?: string;
    redirectUri?: string;
    scope?: string; // used only with the password grant
    requireValidToken?: boolean;
    class: NbAuthTokenClass;
  } = {
    endpoint: 'token',
    grantType: NbOAuth2GrantType.AUTHORIZATION_CODE,
    requireValidToken: true,
    class: NbAuthOAuth2Token,
  };
  refresh?: {
    endpoint?: string;
    grantType?: string;
    scope?: string;
    requireValidToken?: boolean;
  } = {
    endpoint: 'token',
    grantType: NbOAuth2GrantType.REFRESH_TOKEN,
    requireValidToken: true,
  };
}
\`\`\`

With \`clientAuthMethod\` \`basic\` the client id and secret go in a Basic authorization header, with \`request-body\`
in the token requests' body; both need \`clientId\` and \`clientSecret\`.

The code flow uses PKCE (RFC 7636): a random verifier per sign-in, its S256 challenge on the redirect to
\`authorize\`, and the verifier with the code to \`token\`; \`authorize.pkce: false\` turns it off. Every redirect sends a
state, random unless \`authorize.state\` sets one, and the way back is refused unless it brings the same state, so a
sign-in this browser didn't start can't complete. Both are kept in \`sessionStorage\` while the browser is away.

In an app built with Capacitor, Cordova or Tauri, \`authorize.open\` opens the sign-in page in the system browser, and
\`authorize.redirectUri\` is a link that opens the app, e.g. \`com.example.app://auth/callback\`. As the app opens, it
navigates to its callback route with the link's query or fragment, where \`authenticate()\` completes the sign-in:

\`\`\`ts
NbOAuth2AuthStrategy.setup({
    name: 'google',
    clientId: '\u2026',
    authorize: { redirectUri: 'com.example.app://auth/callback', open: (url) => Browser.open({ url }) }
})

App.addListener('appUrlOpen', ({ url }) => {
    const link = new URL(url)
    void Browser.close()
    void router.navigateByUrl(\`/auth/callback\${link.search}\${link.hash}\`)
})
\`\`\``,title:`Strategy settings;`,fragment:`strategy-settings`}]}]};var n=class s{constructor(){this.frame=d;this.component0=l}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=iM({type:s,selectors:[[`ngd-extras-auth-nboauth2authstrategy-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`source`]],template:function(e,a){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-component-block`,1),kd()),e&2&&(Rv(`frame`,a.frame),gC(),Rv(`source`,a.component0))},dependencies:[Q,E],encapsulation:2})}};export{n as default};