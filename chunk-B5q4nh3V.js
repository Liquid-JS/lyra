import{t as u}from"./chunk-8UZ760OI.js";import"./chunk-DLCCIj6U.js";import"./chunk-CXwitowu.js";import"./chunk-DKJ-_gud.js";import"./chunk-BqjlBETi.js";import"./chunk-CZp3wwv6.js";import{t as Q}from"./chunk-Wl_k-eC_.js";import"./chunk-BxF1cPje.js";import"./chunk-D4k8WqPH.js";import"./chunk-DRW1RRVs.js";import"./chunk-DdLkW1WP.js";import{Hi as _v,Ii as X_,Qr as Mv,Va as lC,ai as Od,fr as Bs}from"./main-46N76XCF.js";var l={type:`page`,name:`Introduction`,slag:`auth_introduction`,description:`# Auth Module

The Auth module is a pluggable authentication layer: UI components (login, register, ...) on one side, authentication
\`Strategies\` that talk to the backend on the other.

<div class="note note-info">
  <div class="note-title">Note</div>
  <div class="note-body">
    The setup still requires communication with backend services.
  </div>
</div>

## Authentication UI components

-   Login
-   Logout
-   Register
-   Password Recover
-   Password Reset

Use the built-in components or [create your own](extras/auth/custom-auth-components).

## Auth Strategies

-   \`NbDummyAuthStrategy\` - simulates backend responses, for testing and while the API is in development;
-   \`NbPasswordAuthStrategy\` - email/password authentication against an HTTP API;
-   \`NbOAuth2AuthStrategy\` - sign-in with an OAuth2 provider.

## Other helper services

-   \`NbAuthService\` - facade to communicate with a configured strategy;
-   \`NbTokenService\` - gets, sets and clears the authentication token, and tells when it changes;
-   \`NbTokenLocalStorage\` - keeps the token in the browser's storage;
-   \`NbAuthJWTToken\`, \`NbAuthSimpleToken\`, \`NbAuthOAuth2Token\`, \`NbAuthOAuth2JWTToken\` - token classes;
-   \`NbAuthJWTInterceptor\` and \`NbAuthSimpleInterceptor\` - HTTP interceptors that add the token to requests.

## Related Articles

-   Auth Module [Installation](extras/auth/installation)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var g=[{source:`# Auth Module

The Auth module is a pluggable authentication layer: UI components (login, register, ...) on one side, authentication
\`Strategies\` that talk to the backend on the other.

<div class="note note-info">
  <div class="note-title">Note</div>
  <div class="note-body">
    The setup still requires communication with backend services.
  </div>
</div>`,title:`Auth Module`,fragment:`auth-module`},{source:`## Authentication UI components

-   Login
-   Logout
-   Register
-   Password Recover
-   Password Reset

Use the built-in components or [create your own](extras/auth/custom-auth-components).`,title:`Authentication UI components`,fragment:`authentication-ui-components`},{source:"## Auth Strategies\n\n-   `NbDummyAuthStrategy` - simulates backend responses, for testing and while the API is in development;\n-   `NbPasswordAuthStrategy` - email/password authentication against an HTTP API;\n-   `NbOAuth2AuthStrategy` - sign-in with an OAuth2 provider.",title:`Auth Strategies`,fragment:`auth-strategies`},{source:"## Other helper services\n\n-   `NbAuthService` - facade to communicate with a configured strategy;\n-   `NbTokenService` - gets, sets and clears the authentication token, and tells when it changes;\n-   `NbTokenLocalStorage` - keeps the token in the browser's storage;\n-   `NbAuthJWTToken`, `NbAuthSimpleToken`, `NbAuthOAuth2Token`, `NbAuthOAuth2JWTToken` - token classes;\n-   `NbAuthJWTInterceptor` and `NbAuthSimpleInterceptor` - HTTP interceptors that add the token to requests.",title:`Other helper services`,fragment:`other-helper-services`},{source:`## Related Articles

-   Auth Module [Installation](extras/auth/installation)`,title:`Related Articles`,fragment:`related-articles`}];var n=class o{constructor(){this.frame=l;this.sections0=g}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵcmp=X_({type:o,selectors:[[`ngd-extras-auth-introduction-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,a){e&1&&(Bs(0,`ngd-page`,0),Mv(1,`ngd-md-block`,1),Od()),e&2&&(_v(`frame`,a.frame),lC(),_v(`sections`,a.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};