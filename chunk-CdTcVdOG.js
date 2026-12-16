import{t as u}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var p={type:`page`,name:`Redirect after Login`,slag:`auth_redirect-after-login`,description:`# Redirect user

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

- Receiving [user token after authentication](extras/auth/getting-user-token)
- [Custom Auth Components](extras/auth/custom-auth-components)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var l=[{source:`# Redirect user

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

- Receiving [user token after authentication](extras/auth/getting-user-token)
- [Custom Auth Components](extras/auth/custom-auth-components)`,title:`Redirect user`,fragment:`redirect-user`}];var n=class a{constructor(){this.frame=p;this.sections0=l}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=Y_({type:a,selectors:[[`ngd-extras-auth-redirect-after-login-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,r.frame),iC(),wv(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};