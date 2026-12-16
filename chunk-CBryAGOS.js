import{t as u}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var d={type:`page`,name:`Configuring UI`,slag:`auth_configuring-ui`,description:`# UI Components

The Auth module's components:

- \`<nb-auth-block></nb-auth-block>\` - wrapper with the forms' basic styles, already used by the page components;
- \`<nb-register></nb-register>\` - registration page;
- \`<nb-login></nb-login>\` - login page;
- \`<nb-logout></nb-logout>\` - logout page, shows a "logging out..." message while the logout request is sent;
- \`<nb-request-password></nb-request-password>\` - request password page;
- \`<nb-reset-password></nb-reset-password>\` - reset password page.

## UI Settings

Besides the strategies, \`provideNbAuth\` takes the forms' settings under \`forms\`:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',
    }),
  ],
  forms: {},
}),
\`\`\`

Each form is configured separately. The defaults:

\`\`\`typescript
export interface NbAuthSocialLink {
  link?: string;
  url?: string;
  target?: string;
  title?: string;
  icon?: string;
}

const socialLinks = new Array<NbAuthSocialLink>();

export const defaultAuthOptions: NbAuthResolvedOptions = {
  strategies: [],
  forms: {
    login: {
      redirectDelay: 500, // delay before redirect after a successful login, while success message is shown to the user
      strategy: 'email',  // strategy name.
      rememberMe: true,   // whether to show or not the \`rememberMe\` checkbox
      showMessages: {     // show/not show success/error messages
        success: true,
        error: true,
      },
      socialLinks: socialLinks, // social links at the bottom of a page
    },
    register: {
      redirectDelay: 500,
      strategy: 'email',
      showMessages: {
        success: true,
        error: true,
      },
      terms: true,
      socialLinks: socialLinks,
    },
    requestPassword: {
      redirectDelay: 500,
      strategy: 'email',
      showMessages: {
        success: true,
        error: true,
      },
      socialLinks: socialLinks,
    },
    resetPassword: {
      redirectDelay: 500,
      strategy: 'email',
      showMessages: {
        success: true,
        error: true,
      },
      socialLinks: socialLinks,
    },
    logout: {
      redirectDelay: 500,
      strategy: 'email',
    },
    validation: {
      password: {
        required: true,
        minLength: 4,
        maxLength: 50,
      },
      email: {
        required: true,
      },
      fullName: {
        required: false,
        minLength: 4,
        maxLength: 50,
      },
    },
  },
};
\`\`\`

## Remove redirect delay

For instance, to redirect at once and hide the success messages:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',
    }),
  ],
  forms: {
    login: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    register: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    requestPassword: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    resetPassword: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    logout: {
      redirectDelay: 0,
    },
  },
}),
\`\`\`

The repeating part can be a variable:

\`\`\`typescript
const formSetting: NbAuthDeepPartial<NbAuthFormOptions> = {
  redirectDelay: 0,
  showMessages: {
    success: false,
  },
};

provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',
    }),
  ],
  forms: {
    login: formSetting,
    register: formSetting,
    requestPassword: formSetting,
    resetPassword: formSetting,
    logout: {
      redirectDelay: 0,
    },
  },
}),
\`\`\`

The settings are merged over the defaults, so only the changed keys are needed.

## Where to next

- Receiving [user token after authentication](extras/auth/getting-user-token)
- [Custom Auth Components](extras/auth/custom-auth-components)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var m=[{source:"# UI Components\n\nThe Auth module's components:\n\n- `<nb-auth-block></nb-auth-block>` - wrapper with the forms' basic styles, already used by the page components;\n- `<nb-register></nb-register>` - registration page;\n- `<nb-login></nb-login>` - login page;\n- `<nb-logout></nb-logout>` - logout page, shows a \"logging out...\" message while the logout request is sent;\n- `<nb-request-password></nb-request-password>` - request password page;\n- `<nb-reset-password></nb-reset-password>` - reset password page.",title:`UI Components`,fragment:`ui-components`},{source:`## UI Settings

Besides the strategies, \`provideNbAuth\` takes the forms' settings under \`forms\`:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',
    }),
  ],
  forms: {},
}),
\`\`\`

Each form is configured separately. The defaults:

\`\`\`typescript
export interface NbAuthSocialLink {
  link?: string;
  url?: string;
  target?: string;
  title?: string;
  icon?: string;
}

const socialLinks = new Array<NbAuthSocialLink>();

export const defaultAuthOptions: NbAuthResolvedOptions = {
  strategies: [],
  forms: {
    login: {
      redirectDelay: 500, // delay before redirect after a successful login, while success message is shown to the user
      strategy: 'email',  // strategy name.
      rememberMe: true,   // whether to show or not the \`rememberMe\` checkbox
      showMessages: {     // show/not show success/error messages
        success: true,
        error: true,
      },
      socialLinks: socialLinks, // social links at the bottom of a page
    },
    register: {
      redirectDelay: 500,
      strategy: 'email',
      showMessages: {
        success: true,
        error: true,
      },
      terms: true,
      socialLinks: socialLinks,
    },
    requestPassword: {
      redirectDelay: 500,
      strategy: 'email',
      showMessages: {
        success: true,
        error: true,
      },
      socialLinks: socialLinks,
    },
    resetPassword: {
      redirectDelay: 500,
      strategy: 'email',
      showMessages: {
        success: true,
        error: true,
      },
      socialLinks: socialLinks,
    },
    logout: {
      redirectDelay: 500,
      strategy: 'email',
    },
    validation: {
      password: {
        required: true,
        minLength: 4,
        maxLength: 50,
      },
      email: {
        required: true,
      },
      fullName: {
        required: false,
        minLength: 4,
        maxLength: 50,
      },
    },
  },
};
\`\`\``,title:`UI Settings`,fragment:`ui-settings`},{source:`## Remove redirect delay

For instance, to redirect at once and hide the success messages:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',
    }),
  ],
  forms: {
    login: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    register: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    requestPassword: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    resetPassword: {
      redirectDelay: 0,
      showMessages: {
        success: false,
      },
    },
    logout: {
      redirectDelay: 0,
    },
  },
}),
\`\`\`

The repeating part can be a variable:

\`\`\`typescript
const formSetting: NbAuthDeepPartial<NbAuthFormOptions> = {
  redirectDelay: 0,
  showMessages: {
    success: false,
  },
};

provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',
    }),
  ],
  forms: {
    login: formSetting,
    register: formSetting,
    requestPassword: formSetting,
    resetPassword: formSetting,
    logout: {
      redirectDelay: 0,
    },
  },
}),
\`\`\`

The settings are merged over the defaults, so only the changed keys are needed.`,title:`Remove redirect delay`,fragment:`remove-redirect-delay`},{source:`## Where to next

- Receiving [user token after authentication](extras/auth/getting-user-token)
- [Custom Auth Components](extras/auth/custom-auth-components)`,title:`Where to next`,fragment:`where-to-next`}];var s=class t{constructor(){this.frame=d;this.sections0=m}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-extras-auth-configuring-ui-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,r.frame),iC(),wv(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{s as default};