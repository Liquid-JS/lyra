import{t as u}from"./chunk-DivhLzFT.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-KN54QSWY.js";var c={type:`page`,name:`Firebase Authentication`,slag:`auth_firebase-authentication`,description:`## Firebase authentication with Lyra Auth

\`@liquid-js/lyr-firebase-auth\` adds Firebase authentication to \`@liquid-js/lyr-auth\`, with these strategies:

- \`NbFirebasePasswordStrategy\` - authentication with email/password
- \`NbFirebaseGoogleStrategy\` - authentication with Google accounts
- \`NbFirebaseFacebookStrategy\` - authentication with Facebook accounts
- \`NbFirebaseTwitterStrategy\` - authentication with Twitter accounts

## Installation

<div class="note note-info">
  <div class="note-title">Note</div>
  <div class="note-body">
   The package needs <code>firebase</code> and <code>@angular/fire</code> installed and configured, see the <a href="https://github.com/angular/angularfire">@angular/fire docs</a>:
   provide the Firebase app and the Auth instance with the modular AngularFire API, e.g.
<code>provideFirebaseApp(() =&gt; initializeApp(config))</code> and <code>provideAuth(() =&gt; getAuth())</code>.
  </div>
</div>

\`\`\`sh
  npm i @liquid-js/lyr-auth @liquid-js/lyr-firebase-auth
\`\`\`

\`provideNbFirebaseAuth()\` provides the Firebase strategies; \`provideNbAuth\` sets them up, here \`NbFirebasePasswordStrategy\`:

\`\`\`ts
import { provideNbAuth } from '@liquid-js/lyr-auth';
import { NbFirebasePasswordStrategy, provideNbFirebaseAuth } from '@liquid-js/lyr-firebase-auth';

bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbFirebaseAuth(),
    provideNbAuth({
      strategies: [
        NbFirebasePasswordStrategy.setup({
          name: 'password',
        }),
      ],
      forms: {},
    }),
  ],
});
\`\`\`

## Authentication with email and password

The settings of \`NbFirebasePasswordStrategy\`, with their defaults; \`setup\` merges yours over them:

\`\`\`ts
export class NbFirebasePasswordStrategyOptions extends NbAuthStrategyOptions {
  token = {
    class: NbAuthJWTToken,
  };
  register?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully registered.'],
  };
  login?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Login/Email combination is not correct, please try again.'],
    defaultMessages: ['You have been successfully logged in.'],
  };
  logout?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully logged out.'],
  };
  refreshToken?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: null,
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Your token has been successfully refreshed.'],
  };
  requestPassword?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Reset password instructions have been sent to your email.'],
  };
  resetPassword?: boolean | NbPasswordStrategyReset = {
    redirect: {
      success: '/',
      failure: null,
    },
    // The query parameter of the reset link that holds Firebase's code.
    resetPasswordTokenKey: 'oobCode',
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Your password has been successfully changed.'],
  };
  errors?: NbPasswordStrategyMessage = {
    key: 'message',
    getter: (module: string, res: unknown, options: NbFirebasePasswordStrategyOptionsWithKey<'errors'>) =>
      nbAuthMessages(getDeepFromObject(res, options.errors.key, getDeepFromObject(options, \`\${module}.defaultErrors\`))),
  };
  messages?: NbPasswordStrategyMessage = {
    key: 'messages',
    // Firebase's sign-in calls answer with a \`UserCredential\`, which holds no messages: these are the module's defaults.
    getter: (module: string, _res: unknown, options: NbFirebasePasswordStrategyOptionsWithKey<'messages'>) =>
      nbAuthMessages(getDeepFromObject(options, \`\${module}.defaultMessages\`)),
  };
}
\`\`\`

### Resetting a password

The request password form makes Firebase email a reset link. For that link to open your app's reset password page,
set the action URL of the password reset email template in the Firebase console (Authentication \u2192 Templates) to that
page, e.g. \`https://example.com/auth/reset-password\`. Firebase adds the reset code to the URL as \`oobCode\`, which
\`NbFirebasePasswordStrategy\` reads when the form is sent; change \`resetPassword.resetPasswordTokenKey\` if your link
carries it under another name. Without a code, resetting fails with the module's default errors.

## Social Authentication providers

The Google, Facebook and Twitter strategies share these settings and defaults:

\`\`\`ts
export class NbFirebaseIdentityProviderStrategyOptions extends NbAuthStrategyOptions {
  token = {
    class: NbAuthJWTToken,
  };
  logout?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully logged out.'],
  };
  authenticate?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully authenticated.'],
  };
  refreshToken?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: null,
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Your token has been successfully refreshed.'],
  };
  errors?: NbPasswordStrategyMessage = {
    key: 'message',
    getter: (module: string, _res: unknown, options: NbFirebaseIdentityProviderStrategyOptions) =>
      nbAuthMessages(getDeepFromObject(options, \`\${module}.defaultErrors\`)),
  };
  messages?: NbPasswordStrategyMessage = {
    key: 'message',
    getter: (module: string, _res: unknown, options: NbFirebaseIdentityProviderStrategyOptions) =>
      nbAuthMessages(getDeepFromObject(options, \`\${module}.defaultMessages\`)),
  };
  scopes?: string[] = [];
  customParameters?: { [key: string]: string } = {};
}
\`\`\`

## Complete example

A complete code example is on [GitHub](https://github.com/Liquid-JS/lyra/tree/master/packages/playground/src/playground/without-layout/firebase),
and in the playground:

- [Firebase password example](/example/firebase/password-showcase)
- [Firebase social authentication providers example](/example/firebase/social-auth-showcase)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var h=[{source:`## Firebase authentication with Lyra Auth

\`@liquid-js/lyr-firebase-auth\` adds Firebase authentication to \`@liquid-js/lyr-auth\`, with these strategies:

- \`NbFirebasePasswordStrategy\` - authentication with email/password
- \`NbFirebaseGoogleStrategy\` - authentication with Google accounts
- \`NbFirebaseFacebookStrategy\` - authentication with Facebook accounts
- \`NbFirebaseTwitterStrategy\` - authentication with Twitter accounts

## Installation

<div class="note note-info">
  <div class="note-title">Note</div>
  <div class="note-body">
   The package needs <code>firebase</code> and <code>@angular/fire</code> installed and configured, see the <a href="https://github.com/angular/angularfire">@angular/fire docs</a>:
   provide the Firebase app and the Auth instance with the modular AngularFire API, e.g.
<code>provideFirebaseApp(() =&gt; initializeApp(config))</code> and <code>provideAuth(() =&gt; getAuth())</code>.
  </div>
</div>

\`\`\`sh
  npm i @liquid-js/lyr-auth @liquid-js/lyr-firebase-auth
\`\`\`

\`provideNbFirebaseAuth()\` provides the Firebase strategies; \`provideNbAuth\` sets them up, here \`NbFirebasePasswordStrategy\`:

\`\`\`ts
import { provideNbAuth } from '@liquid-js/lyr-auth';
import { NbFirebasePasswordStrategy, provideNbFirebaseAuth } from '@liquid-js/lyr-firebase-auth';

bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbFirebaseAuth(),
    provideNbAuth({
      strategies: [
        NbFirebasePasswordStrategy.setup({
          name: 'password',
        }),
      ],
      forms: {},
    }),
  ],
});
\`\`\``,title:`Firebase authentication with Lyra Auth`,fragment:`firebase-authentication-with-lyra-auth`},{source:`## Authentication with email and password

The settings of \`NbFirebasePasswordStrategy\`, with their defaults; \`setup\` merges yours over them:

\`\`\`ts
export class NbFirebasePasswordStrategyOptions extends NbAuthStrategyOptions {
  token = {
    class: NbAuthJWTToken,
  };
  register?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully registered.'],
  };
  login?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Login/Email combination is not correct, please try again.'],
    defaultMessages: ['You have been successfully logged in.'],
  };
  logout?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully logged out.'],
  };
  refreshToken?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: null,
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Your token has been successfully refreshed.'],
  };
  requestPassword?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Reset password instructions have been sent to your email.'],
  };
  resetPassword?: boolean | NbPasswordStrategyReset = {
    redirect: {
      success: '/',
      failure: null,
    },
    // The query parameter of the reset link that holds Firebase's code.
    resetPasswordTokenKey: 'oobCode',
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Your password has been successfully changed.'],
  };
  errors?: NbPasswordStrategyMessage = {
    key: 'message',
    getter: (module: string, res: unknown, options: NbFirebasePasswordStrategyOptionsWithKey<'errors'>) =>
      nbAuthMessages(getDeepFromObject(res, options.errors.key, getDeepFromObject(options, \`\${module}.defaultErrors\`))),
  };
  messages?: NbPasswordStrategyMessage = {
    key: 'messages',
    // Firebase's sign-in calls answer with a \`UserCredential\`, which holds no messages: these are the module's defaults.
    getter: (module: string, _res: unknown, options: NbFirebasePasswordStrategyOptionsWithKey<'messages'>) =>
      nbAuthMessages(getDeepFromObject(options, \`\${module}.defaultMessages\`)),
  };
}
\`\`\`

### Resetting a password

The request password form makes Firebase email a reset link. For that link to open your app's reset password page,
set the action URL of the password reset email template in the Firebase console (Authentication \u2192 Templates) to that
page, e.g. \`https://example.com/auth/reset-password\`. Firebase adds the reset code to the URL as \`oobCode\`, which
\`NbFirebasePasswordStrategy\` reads when the form is sent; change \`resetPassword.resetPasswordTokenKey\` if your link
carries it under another name. Without a code, resetting fails with the module's default errors.`,title:`Authentication with email and password`,fragment:`authentication-with-email-and-password`},{source:`## Social Authentication providers

The Google, Facebook and Twitter strategies share these settings and defaults:

\`\`\`ts
export class NbFirebaseIdentityProviderStrategyOptions extends NbAuthStrategyOptions {
  token = {
    class: NbAuthJWTToken,
  };
  logout?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully logged out.'],
  };
  authenticate?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: '/',
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['You have been successfully authenticated.'],
  };
  refreshToken?: boolean | NbPasswordStrategyModule = {
    redirect: {
      success: null,
      failure: null,
    },
    defaultErrors: ['Something went wrong, please try again.'],
    defaultMessages: ['Your token has been successfully refreshed.'],
  };
  errors?: NbPasswordStrategyMessage = {
    key: 'message',
    getter: (module: string, _res: unknown, options: NbFirebaseIdentityProviderStrategyOptions) =>
      nbAuthMessages(getDeepFromObject(options, \`\${module}.defaultErrors\`)),
  };
  messages?: NbPasswordStrategyMessage = {
    key: 'message',
    getter: (module: string, _res: unknown, options: NbFirebaseIdentityProviderStrategyOptions) =>
      nbAuthMessages(getDeepFromObject(options, \`\${module}.defaultMessages\`)),
  };
  scopes?: string[] = [];
  customParameters?: { [key: string]: string } = {};
}
\`\`\``,title:`Social Authentication providers`,fragment:`social-authentication-providers`},{source:`## Complete example

A complete code example is on [GitHub](https://github.com/Liquid-JS/lyra/tree/master/packages/playground/src/playground/without-layout/firebase),
and in the playground:

- [Firebase password example](/example/firebase/password-showcase)
- [Firebase social authentication providers example](/example/firebase/social-auth-showcase)`,title:`Complete example`,fragment:`complete-example`}];var t=class n{constructor(){this.frame=c;this.sections0=h}static{this.ɵfac=function(e){return new(e||n)}}static{this.ɵcmp=Y_({type:n,selectors:[[`ngd-extras-auth-firebase-authentication-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,a){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,a.frame),iC(),wv(`sections`,a.sections0))},dependencies:[Q,u],encapsulation:2})}};export{t as default};