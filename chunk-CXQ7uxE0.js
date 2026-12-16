import{t as u}from"./chunk-CMcX-CH1.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-267S7MZB.js";var m={type:`page`,name:`Installation`,slag:`auth_installation`,description:`# Installation

## Install the module

The built-in Auth components need [Lyra Core](docs/guides/install-lyra); the strategies and services alone don't.

\`\`\`bash
npm i @liquid-js/lyr-auth
\`\`\`

## HttpClient

The Auth package sends its requests with \`HttpClient\`, so the application provides it:

\`\`\`ts
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

// ...

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
  ],
});
\`\`\`

\`withInterceptorsFromDi()\` is needed for the class-based interceptors registered with \`HTTP_INTERCEPTORS\`, \`NbAuthJWTInterceptor\` and \`NbAuthSimpleInterceptor\`, which add the token to requests.

## Configure a strategy

Provide the auth services with the strategies, here \`NbPasswordAuthStrategy\`, each set up with its static \`setup\` method:

\`\`\`ts
import { NbPasswordAuthStrategy, provideNbAuth } from '@liquid-js/lyr-auth';

bootstrapApplication(AppComponent, {
  providers: [
    // ...

    provideNbAuth({
      strategies: [
        NbPasswordAuthStrategy.setup({
          name: 'email',
        }),
      ],
      forms: {},
    }),
  ],
});
\`\`\`

An app bootstrapped with an NgModule adds \`provideNbAuth()\` to its root module's \`providers\`.

\`forms\` configures the Auth components; it's empty here and covered in [Configuring UI](extras/auth/configuring-ui).

## Enable Auth Components

Add the components' routes to \`app.routes.ts\`:

\`\`\`ts
import {
  NbAuthComponent,
  NbLoginComponent,
  NbRegisterComponent,
  NbLogoutComponent,
  NbRequestPasswordComponent,
  NbResetPasswordComponent,
} from '@liquid-js/lyr-auth';

export const routes: Routes = [
  // ...

  {
    path: 'auth',
    component: NbAuthComponent,
    children: [
      {
        path: '',
        component: NbLoginComponent,
      },
      {
        path: 'login',
        component: NbLoginComponent,
      },
      {
        path: 'register',
        component: NbRegisterComponent,
      },
      {
        path: 'logout',
        component: NbLogoutComponent,
      },
      {
        path: 'request-password',
        component: NbRequestPasswordComponent,
      },
      {
        path: 'reset-password',
        component: NbResetPasswordComponent,
      },
    ],
  },
];
\`\`\`

## Enable Styles

With a prebuilt theme, add the matching prebuilt Auth styles after it in \`angular.json\`:

\`\`\`json
"styles": [
  "node_modules/@liquid-js/lyr-core/styles/prebuilt/default.css",
  "node_modules/@liquid-js/lyr-auth/styles/prebuilt/default.css"
],
\`\`\`

With a [customizable theme](theme/customization/enable-customizable-theme), include the Auth styles in your \`styles.scss\`:

\`\`\`scss
// ...
@use '@liquid-js/lyr-auth/styles/globals' as *;

@include nb-install() {
  @include nb-theme-global();
  @include nb-auth-global();
}
\`\`\`

Now <http://localhost:4200/auth/login> shows the login form.

## Related Articles

- [Configuring a Strategy](extras/auth/configuring-a-strategy)
- Adjusting [Auth Components UI](extras/auth/configuring-ui)
- [Custom Auth Components](extras/auth/custom-auth-components)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var d=[{source:`# Installation

## Install the module

The built-in Auth components need [Lyra Core](docs/guides/install-lyra); the strategies and services alone don't.

\`\`\`bash
npm i @liquid-js/lyr-auth
\`\`\``,title:`Installation`,fragment:`installation`},{source:`## HttpClient

The Auth package sends its requests with \`HttpClient\`, so the application provides it:

\`\`\`ts
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

// ...

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
  ],
});
\`\`\`

\`withInterceptorsFromDi()\` is needed for the class-based interceptors registered with \`HTTP_INTERCEPTORS\`, \`NbAuthJWTInterceptor\` and \`NbAuthSimpleInterceptor\`, which add the token to requests.`,title:`HttpClient`,fragment:`httpclient`},{source:`## Configure a strategy

Provide the auth services with the strategies, here \`NbPasswordAuthStrategy\`, each set up with its static \`setup\` method:

\`\`\`ts
import { NbPasswordAuthStrategy, provideNbAuth } from '@liquid-js/lyr-auth';

bootstrapApplication(AppComponent, {
  providers: [
    // ...

    provideNbAuth({
      strategies: [
        NbPasswordAuthStrategy.setup({
          name: 'email',
        }),
      ],
      forms: {},
    }),
  ],
});
\`\`\`

An app bootstrapped with an NgModule adds \`provideNbAuth()\` to its root module's \`providers\`.

\`forms\` configures the Auth components; it's empty here and covered in [Configuring UI](extras/auth/configuring-ui).`,title:`Configure a strategy`,fragment:`configure-a-strategy`},{source:`## Enable Auth Components

Add the components' routes to \`app.routes.ts\`:

\`\`\`ts
import {
  NbAuthComponent,
  NbLoginComponent,
  NbRegisterComponent,
  NbLogoutComponent,
  NbRequestPasswordComponent,
  NbResetPasswordComponent,
} from '@liquid-js/lyr-auth';

export const routes: Routes = [
  // ...

  {
    path: 'auth',
    component: NbAuthComponent,
    children: [
      {
        path: '',
        component: NbLoginComponent,
      },
      {
        path: 'login',
        component: NbLoginComponent,
      },
      {
        path: 'register',
        component: NbRegisterComponent,
      },
      {
        path: 'logout',
        component: NbLogoutComponent,
      },
      {
        path: 'request-password',
        component: NbRequestPasswordComponent,
      },
      {
        path: 'reset-password',
        component: NbResetPasswordComponent,
      },
    ],
  },
];
\`\`\``,title:`Enable Auth Components`,fragment:`enable-auth-components`},{source:`## Enable Styles

With a prebuilt theme, add the matching prebuilt Auth styles after it in \`angular.json\`:

\`\`\`json
"styles": [
  "node_modules/@liquid-js/lyr-core/styles/prebuilt/default.css",
  "node_modules/@liquid-js/lyr-auth/styles/prebuilt/default.css"
],
\`\`\`

With a [customizable theme](theme/customization/enable-customizable-theme), include the Auth styles in your \`styles.scss\`:

\`\`\`scss
// ...
@use '@liquid-js/lyr-auth/styles/globals' as *;

@include nb-install() {
  @include nb-theme-global();
  @include nb-auth-global();
}
\`\`\`

Now <http://localhost:4200/auth/login> shows the login form.`,title:`Enable Styles`,fragment:`enable-styles`},{source:`## Related Articles

- [Configuring a Strategy](extras/auth/configuring-a-strategy)
- Adjusting [Auth Components UI](extras/auth/configuring-ui)
- [Custom Auth Components](extras/auth/custom-auth-components)`,title:`Related Articles`,fragment:`related-articles`}];var e=class o{constructor(){this.frame=m;this.sections0=d}static{this.ɵfac=function(n){return new(n||o)}}static{this.ɵcmp=Y_({type:o,selectors:[[`ngd-extras-auth-installation-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(n,s){n&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),n&2&&(wv(`frame`,s.frame),iC(),wv(`sections`,s.sections0))},dependencies:[Q,u],encapsulation:2})}};export{e as default};