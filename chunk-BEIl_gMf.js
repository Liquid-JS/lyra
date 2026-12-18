import{t as u}from"./chunk-8uC7PnaZ.js";import"./chunk-IVnr9L4C.js";import"./chunk-DjQ0omp1.js";import"./chunk-DHO4ZJ3G.js";import"./chunk-DmZ1QjZC.js";import"./chunk-DbEU4ZaS.js";import{t as Q}from"./chunk-LxADrlPC.js";import"./chunk-DpOv5hEC.js";import"./chunk-DBeQ-KtJ.js";import"./chunk-BILZa-jj.js";import"./chunk-DHQTPhfr.js";import{Hi as _v,Ii as X_,Qr as Mv,Va as lC,ai as Od,fr as Bs}from"./main-RFQPZQXC.js";var p={type:`page`,name:`Redirect after Login`,slag:`auth_redirect-after-login`,description:`# Redirect user

## Redirecting user after login/registration

By default, a strategy redirects to \`/\` on success, and stays on the same page on failure (\`failure: null\`).

## Changing redirect path

\`NbOAuth2AuthStrategy\` has one \`redirect\` setting:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbOAuth2AuthStrategy.setup({
      name: 'oauth',

      redirect: {
        success: '/welcome/', // welcome page path
        failure: null, // stay on the same page
      },
    }),
  ],
  forms: {},
}),
\`\`\`

\`NbPasswordAuthStrategy\` has one per action:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',

      login: {
        redirect: {
          success: '/dashboard/',
          failure: null, // stay on the same page
        },
      },

      register: {
        redirect: {
          success: '/welcome/',
          failure: null, // stay on the same page
        },
      }
    }),
  ],
  forms: {},
}),
\`\`\`

## Related Articles

-   Receiving [user token after authentication](extras/auth/getting-user-token)
-   [Custom Auth Components](extras/auth/custom-auth-components)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var l=[{source:`# Redirect user

## Redirecting user after login/registration

By default, a strategy redirects to \`/\` on success, and stays on the same page on failure (\`failure: null\`).

## Changing redirect path

\`NbOAuth2AuthStrategy\` has one \`redirect\` setting:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbOAuth2AuthStrategy.setup({
      name: 'oauth',

      redirect: {
        success: '/welcome/', // welcome page path
        failure: null, // stay on the same page
      },
    }),
  ],
  forms: {},
}),
\`\`\`

\`NbPasswordAuthStrategy\` has one per action:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',

      login: {
        redirect: {
          success: '/dashboard/',
          failure: null, // stay on the same page
        },
      },

      register: {
        redirect: {
          success: '/welcome/',
          failure: null, // stay on the same page
        },
      }
    }),
  ],
  forms: {},
}),
\`\`\`

## Related Articles

-   Receiving [user token after authentication](extras/auth/getting-user-token)
-   [Custom Auth Components](extras/auth/custom-auth-components)`,title:`Redirect user`,fragment:`redirect-user`}];var n=class a{constructor(){this.frame=p;this.sections0=l}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=X_({type:a,selectors:[[`ngd-extras-auth-redirect-after-login-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Bs(0,`ngd-page`,0),Mv(1,`ngd-md-block`,1),Od()),e&2&&(_v(`frame`,r.frame),lC(),_v(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};