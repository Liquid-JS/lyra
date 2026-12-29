import{t as u}from"./chunk-BuNvdk0a.js";import"./chunk-Bx0GEtMa.js";import"./chunk-BVTEUPh-.js";import"./chunk-CdOY2gl8.js";import"./chunk-DR4iAZ8K.js";import"./chunk-edMFvLGk.js";import{t as Q}from"./chunk-CjQejV4o.js";import"./chunk-Ce4jGzc6.js";import"./chunk-Uo0JUY5m.js";import"./chunk-BV3Nw2_E.js";import"./chunk-LTgEPmUg.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-PZAXQM7I.js";var g={type:`page`,name:`Backend API endpoints`,slag:`auth_backend-api-endpoints`,description:`# Backend Auth Endpoints

The endpoints \`NbPasswordAuthStrategy\` calls by default, under its \`baseEndpoint\` of \`/api/auth/\`. Each action's
endpoint, HTTP method and the keys of the response are [settings of the strategy](extras/auth/configuring-a-strategy),
so an existing API can be matched instead.

The token is read from the \`data.token\` key of a response, messages from \`data.messages\` and errors from
\`data.errors\`, each a string or an array of strings; without them, the strategy's default messages are shown.

-   \`POST /api/auth/login\`

    Signs in. Input:

    \`\`\`json
    {
      "email": "string",
      "password": "string",
      "rememberMe": true
    }
    \`\`\`

    Output:

    \`\`\`json
    {
      "data": {
        "token": "string"
      }
    }
    \`\`\`

-   \`POST /api/auth/register\`

    Creates a user. Input:

    \`\`\`json
    {
      "email": "string",
      "password": "string",
      "confirmPassword": "string",
      "fullName": "string",
      "terms": true
    }
    \`\`\`

    Output: as \`login\`, a token.

-   \`POST /api/auth/request-pass\`

    Requests a password reset. The backend emails the user a link to the reset password page with a reset token in its
    query, e.g. \`/auth/reset-password?reset_password_token=\u2026\`. Input:

    \`\`\`json
    {
      "email": "string"
    }
    \`\`\`

    Output: \`Status 200\`

-   \`PUT /api/auth/reset-pass\`

    Sets the new password. The reset token is taken from the page's query, under the strategy's
    \`resetPass.resetPasswordTokenKey\` (\`reset_password_token\` by default), and sent under the same key. Input:

    \`\`\`json
    {
      "password": "string",
      "confirmPassword": "string",
      "reset_password_token": "string"
    }
    \`\`\`

    Output: \`Status 200\`

-   \`DELETE /api/auth/logout\`

    Clears the sign-in information, if the backend keeps any; a stateless REST service just returns \`Status 200\`.

-   \`POST /api/auth/refresh-token\`

    Exchanges the current token, sent as the body, for a new one. Output: as \`login\`, a token.

# Token Validation

Every other non-public endpoint should validate the token. \`NbAuthJWTInterceptor\` sends it as a \`Bearer\`
\`Authorization\` header, refreshing an expired one first, and skips the requests the \`NB_AUTH_TOKEN_INTERCEPTOR_FILTER\`
function returns \`true\` for; the default filter skips every request, so provide one that returns \`false\` for the API's
requests. \`NbAuthSimpleInterceptor\` sends the token's value as it is, in the \`NB_AUTH_INTERCEPTOR_HEADER\` header
(\`Authorization\` by default), with every request.

# Sample for pure Node.JS

Validating a controller's endpoints with [Passport](https://github.com/jaredhanson/passport), in \`app.js\`:

\`\`\`ts
app.use(\`\${root}/users\`, passport.authenticate('jwt', { session: false }), userController);
\`\`\`

# Sample for Nest.JS framework for Node.JS

With Nest's [Passport](https://github.com/nestjs/passport/) module:

\`\`\`ts
@UseGuards(AuthGuard('jwt'))
export class UserController { }
\`\`\`

More on backend implementation:

-   <https://github.com/nestjs/passport/>
-   <https://github.com/jaredhanson/passport>
-   <https://docs.nestjs.com/techniques/authentication>`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var c=[{source:`# Backend Auth Endpoints

The endpoints \`NbPasswordAuthStrategy\` calls by default, under its \`baseEndpoint\` of \`/api/auth/\`. Each action's
endpoint, HTTP method and the keys of the response are [settings of the strategy](extras/auth/configuring-a-strategy),
so an existing API can be matched instead.

The token is read from the \`data.token\` key of a response, messages from \`data.messages\` and errors from
\`data.errors\`, each a string or an array of strings; without them, the strategy's default messages are shown.

-   \`POST /api/auth/login\`

    Signs in. Input:

    \`\`\`json
    {
      "email": "string",
      "password": "string",
      "rememberMe": true
    }
    \`\`\`

    Output:

    \`\`\`json
    {
      "data": {
        "token": "string"
      }
    }
    \`\`\`

-   \`POST /api/auth/register\`

    Creates a user. Input:

    \`\`\`json
    {
      "email": "string",
      "password": "string",
      "confirmPassword": "string",
      "fullName": "string",
      "terms": true
    }
    \`\`\`

    Output: as \`login\`, a token.

-   \`POST /api/auth/request-pass\`

    Requests a password reset. The backend emails the user a link to the reset password page with a reset token in its
    query, e.g. \`/auth/reset-password?reset_password_token=\u2026\`. Input:

    \`\`\`json
    {
      "email": "string"
    }
    \`\`\`

    Output: \`Status 200\`

-   \`PUT /api/auth/reset-pass\`

    Sets the new password. The reset token is taken from the page's query, under the strategy's
    \`resetPass.resetPasswordTokenKey\` (\`reset_password_token\` by default), and sent under the same key. Input:

    \`\`\`json
    {
      "password": "string",
      "confirmPassword": "string",
      "reset_password_token": "string"
    }
    \`\`\`

    Output: \`Status 200\`

-   \`DELETE /api/auth/logout\`

    Clears the sign-in information, if the backend keeps any; a stateless REST service just returns \`Status 200\`.

-   \`POST /api/auth/refresh-token\`

    Exchanges the current token, sent as the body, for a new one. Output: as \`login\`, a token.

# Token Validation

Every other non-public endpoint should validate the token. \`NbAuthJWTInterceptor\` sends it as a \`Bearer\`
\`Authorization\` header, refreshing an expired one first, and skips the requests the \`NB_AUTH_TOKEN_INTERCEPTOR_FILTER\`
function returns \`true\` for; the default filter skips every request, so provide one that returns \`false\` for the API's
requests. \`NbAuthSimpleInterceptor\` sends the token's value as it is, in the \`NB_AUTH_INTERCEPTOR_HEADER\` header
(\`Authorization\` by default), with every request.

# Sample for pure Node.JS

Validating a controller's endpoints with [Passport](https://github.com/jaredhanson/passport), in \`app.js\`:

\`\`\`ts
app.use(\`\${root}/users\`, passport.authenticate('jwt', { session: false }), userController);
\`\`\`

# Sample for Nest.JS framework for Node.JS

With Nest's [Passport](https://github.com/nestjs/passport/) module:

\`\`\`ts
@UseGuards(AuthGuard('jwt'))
export class UserController { }
\`\`\`

More on backend implementation:

-   <https://github.com/nestjs/passport/>
-   <https://github.com/jaredhanson/passport>
-   <https://docs.nestjs.com/techniques/authentication>`,title:`Backend Auth Endpoints`,fragment:`backend-auth-endpoints`}];var t=class s{constructor(){this.frame=g;this.sections0=c}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=iM({type:s,selectors:[[`ngd-extras-auth-backend-api-endpoints-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,a){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,a.frame),gC(),Rv(`sections`,a.sections0))},dependencies:[Q,u],encapsulation:2})}};export{t as default};