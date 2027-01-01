import{t as u}from"./chunk-rgOgQrEe.js";import"./chunk-qVFqzC2M.js";import"./chunk-DFHKedV5.js";import"./chunk-yAfcVXIQ.js";import"./chunk-CvoDt6E0.js";import"./chunk-SLP0cl6F.js";import{t as Q}from"./chunk-CSa9CR4l.js";import"./chunk-e1eaJch0.js";import"./chunk-CYssz88o.js";import"./chunk-Dz93MKQ9.js";import"./chunk-DGDZTngz.js";import{To as kd,Ui as Ov,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-K4ZLAPHU.js";var p={type:`page`,name:`Redirect after Login`,slag:`auth_redirect-after-login`,description:`# Redirect user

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
-   [Custom Auth Components](extras/auth/custom-auth-components)`,title:`Redirect user`,fragment:`redirect-user`}];var n=class a{constructor(){this.frame=p;this.sections0=l}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=iM({type:a,selectors:[[`ngd-extras-auth-redirect-after-login-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,r.frame),gC(),Rv(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};