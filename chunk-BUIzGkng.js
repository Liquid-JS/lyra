import{t as u}from"./chunk-DivhLzFT.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-KN54QSWY.js";var g={type:`page`,name:`Configuring a Strategy`,slag:`auth_configuring-a-strategy`,description:`# Strategy

An \`Auth Strategy\` holds the logic of one authentication flow (email/password, OAuth2, ...): it takes the user's input,
talks to the backend and hands the result back to the UI layer. Three come out of the box:

- \`NbDummyAuthStrategy\` - simulates backend responses, for testing and while the API is in development;
- \`NbPasswordAuthStrategy\` - email/password authentication, see [NbPasswordAuthStrategy](extras/auth/nbpasswordauthstrategy);
- \`NbOAuth2AuthStrategy\` - sign-in with an OAuth2 provider, see [NbOAuth2AuthStrategy](extras/auth/nboauth2authstrategy).

Each has defaults for every option; what you pass to \`setup\` is merged over them.

## Configure a strategy

As an example, let's configure the API endpoints of \`NbPasswordAuthStrategy\`, provided with \`provideNbAuth\`:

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

\`email\` is the strategy's name, which the forms and \`NbAuthService\` refer to it by, so an app can configure several
strategies.

## Setup API configuration

Each action's endpoint is \`baseEndpoint + endpoint\`. By default \`baseEndpoint\` is \`/api/auth/\` and the endpoints are
\`login\`, \`register\`, \`request-pass\`, \`reset-pass\`, \`logout\` and \`refresh-token\`:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',

      baseEndpoint: '',
      login: {
        // ...
        endpoint: '/api/auth/login',
      },
      register: {
        // ...
        endpoint: '/api/auth/register',
      },
    }),
  ],
  forms: {},
}),
\`\`\`

For an API on a separate server, \`http://example.com/app-api/v1\`, with its own paths:

\`\`\`typescript
{
  baseEndpoint: 'http://example.com/app-api/v1',
  login: {
    endpoint: '/auth/sign-in',
  },
  register: {
    endpoint: '/auth/sign-up',
  },
  logout: {
    endpoint: '/auth/sign-out',
  },
  requestPass: {
    endpoint: '/auth/request-pass',
  },
  resetPass: {
    endpoint: '/auth/reset-pass',
  },
}
\`\`\`

By default \`resetPass\` is a \`PUT\` and \`logout\` a \`DELETE\`; an API that accepts only \`POST\` sets each action's
\`method\`:

\`\`\`typescript
{
  baseEndpoint: 'http://example.com/app-api/v1',
  login: {
    endpoint: '/auth/sign-in',
    method: 'post',
  },
  register: {
    endpoint: '/auth/sign-up',
    method: 'post',
  },
  logout: {
    endpoint: '/auth/sign-out',
    method: 'post',
  },
  requestPass: {
    endpoint: '/auth/request-pass',
    method: 'post',
  },
  resetPass: {
    endpoint: '/auth/reset-pass',
    method: 'post',
  },
}
\`\`\`

<div class="note note-info">
  <div class="note-title">Note</div>
  <div class="note-body">
    Only the options you change need listing; the rest keep the strategy's defaults.
  </div>
</div>

## Related Articles

- Adjusting [Auth Components UI](extras/auth/configuring-ui)
- Receiving [user token after authentication](extras/auth/getting-user-token)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var c=[{source:"# Strategy\n\nAn `Auth Strategy` holds the logic of one authentication flow (email/password, OAuth2, ...): it takes the user's input,\ntalks to the backend and hands the result back to the UI layer. Three come out of the box:\n\n- `NbDummyAuthStrategy` - simulates backend responses, for testing and while the API is in development;\n- `NbPasswordAuthStrategy` - email/password authentication, see [NbPasswordAuthStrategy](extras/auth/nbpasswordauthstrategy);\n- `NbOAuth2AuthStrategy` - sign-in with an OAuth2 provider, see [NbOAuth2AuthStrategy](extras/auth/nboauth2authstrategy).\n\nEach has defaults for every option; what you pass to `setup` is merged over them.",title:`Strategy`,fragment:`strategy`},{source:`## Configure a strategy

As an example, let's configure the API endpoints of \`NbPasswordAuthStrategy\`, provided with \`provideNbAuth\`:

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

\`email\` is the strategy's name, which the forms and \`NbAuthService\` refer to it by, so an app can configure several
strategies.`,title:`Configure a strategy`,fragment:`configure-a-strategy`},{source:`## Setup API configuration

Each action's endpoint is \`baseEndpoint + endpoint\`. By default \`baseEndpoint\` is \`/api/auth/\` and the endpoints are
\`login\`, \`register\`, \`request-pass\`, \`reset-pass\`, \`logout\` and \`refresh-token\`:

\`\`\`typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',

      baseEndpoint: '',
      login: {
        // ...
        endpoint: '/api/auth/login',
      },
      register: {
        // ...
        endpoint: '/api/auth/register',
      },
    }),
  ],
  forms: {},
}),
\`\`\`

For an API on a separate server, \`http://example.com/app-api/v1\`, with its own paths:

\`\`\`typescript
{
  baseEndpoint: 'http://example.com/app-api/v1',
  login: {
    endpoint: '/auth/sign-in',
  },
  register: {
    endpoint: '/auth/sign-up',
  },
  logout: {
    endpoint: '/auth/sign-out',
  },
  requestPass: {
    endpoint: '/auth/request-pass',
  },
  resetPass: {
    endpoint: '/auth/reset-pass',
  },
}
\`\`\`

By default \`resetPass\` is a \`PUT\` and \`logout\` a \`DELETE\`; an API that accepts only \`POST\` sets each action's
\`method\`:

\`\`\`typescript
{
  baseEndpoint: 'http://example.com/app-api/v1',
  login: {
    endpoint: '/auth/sign-in',
    method: 'post',
  },
  register: {
    endpoint: '/auth/sign-up',
    method: 'post',
  },
  logout: {
    endpoint: '/auth/sign-out',
    method: 'post',
  },
  requestPass: {
    endpoint: '/auth/request-pass',
    method: 'post',
  },
  resetPass: {
    endpoint: '/auth/reset-pass',
    method: 'post',
  },
}
\`\`\`

<div class="note note-info">
  <div class="note-title">Note</div>
  <div class="note-body">
    Only the options you change need listing; the rest keep the strategy's defaults.
  </div>
</div>`,title:`Setup API configuration`,fragment:`setup-api-configuration`},{source:`## Related Articles

- Adjusting [Auth Components UI](extras/auth/configuring-ui)
- Receiving [user token after authentication](extras/auth/getting-user-token)`,title:`Related Articles`,fragment:`related-articles`}];var e=class a{constructor(){this.frame=g;this.sections0=c}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Y_({type:a,selectors:[[`ngd-extras-auth-configuring-a-strategy-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(t,s){t&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),t&2&&(wv(`frame`,s.frame),iC(),wv(`sections`,s.sections0))},dependencies:[Q,u],encapsulation:2})}};export{e as default};