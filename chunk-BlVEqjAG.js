import{t as u}from"./chunk-8UZ760OI.js";import"./chunk-DLCCIj6U.js";import"./chunk-CXwitowu.js";import"./chunk-DKJ-_gud.js";import"./chunk-BqjlBETi.js";import"./chunk-CZp3wwv6.js";import{t as Q}from"./chunk-Wl_k-eC_.js";import"./chunk-BxF1cPje.js";import"./chunk-D4k8WqPH.js";import"./chunk-DRW1RRVs.js";import"./chunk-DdLkW1WP.js";import{Hi as _v,Ii as X_,Qr as Mv,Va as lC,ai as Od,fr as Bs}from"./main-46N76XCF.js";var d={type:`page`,name:`Configuring UI`,slag:`auth_configuring-ui`,description:`# UI Components

The Auth module's components:

-   \`<nb-auth-block></nb-auth-block>\` - wrapper with the forms' basic styles, already used by the page components;
-   \`<nb-register></nb-register>\` - registration page;
-   \`<nb-login></nb-login>\` - login page;
-   \`<nb-logout></nb-logout>\` - logout page, shows a "logging out..." message while the logout request is sent;
-   \`<nb-request-password></nb-request-password>\` - request password page;
-   \`<nb-reset-password></nb-reset-password>\` - reset password page.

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

-   Receiving [user token after authentication](extras/auth/getting-user-token)
-   [Custom Auth Components](extras/auth/custom-auth-components)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var m=[{source:"# UI Components\n\nThe Auth module's components:\n\n-   `<nb-auth-block></nb-auth-block>` - wrapper with the forms' basic styles, already used by the page components;\n-   `<nb-register></nb-register>` - registration page;\n-   `<nb-login></nb-login>` - login page;\n-   `<nb-logout></nb-logout>` - logout page, shows a \"logging out...\" message while the logout request is sent;\n-   `<nb-request-password></nb-request-password>` - request password page;\n-   `<nb-reset-password></nb-reset-password>` - reset password page.",title:`UI Components`,fragment:`ui-components`},{source:`## UI Settings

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

-   Receiving [user token after authentication](extras/auth/getting-user-token)
-   [Custom Auth Components](extras/auth/custom-auth-components)`,title:`Where to next`,fragment:`where-to-next`}];var s=class t{constructor(){this.frame=d;this.sections0=m}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=X_({type:t,selectors:[[`ngd-extras-auth-configuring-ui-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Bs(0,`ngd-page`,0),Mv(1,`ngd-md-block`,1),Od()),e&2&&(_v(`frame`,r.frame),lC(),_v(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{s as default};