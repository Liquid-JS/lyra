# NbPasswordAuthStrategy

## NbPasswordAuthStrategy

Signs in, up and out, and requests and resets the password, against an email and password backend. Each action
(`login`, `register`, `requestPass`, `resetPass`, `logout`, `refreshToken`) sends its data to its `endpoint` after
`baseEndpoint`, reads the token, messages and errors from the response with the `token`, `messages` and `errors`
getters, and redirects as its `redirect` says; `resetPass` adds the reset token from the page's query under
`resetPasswordTokenKey`. With `requireValidToken`, a response without a valid token fails the action.

Strategy settings; `setup` takes the ones to change, over these defaults. `defaultErrors` and `defaultMessages` are
the `authStrategy` texts (`provideNbTexts`), unless the given options set them:

```ts
export class NbPasswordAuthStrategyOptions extends NbAuthStrategyOptions {
 name = '';
 baseEndpoint?: string = '/api/auth/';
 login?: boolean | NbPasswordStrategyModule = {
   alwaysFail: false,
   endpoint: 'login',
   method: 'post',
   requireValidToken: true,
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Login/Email combination is not correct, please try again.'],
   defaultMessages: ['You have been successfully logged in.'],
 };
 register?: boolean | NbPasswordStrategyModule = {
   alwaysFail: false,
   endpoint: 'register',
   method: 'post',
   requireValidToken: true,
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['You have been successfully registered.'],
 };
 requestPass?: boolean | NbPasswordStrategyModule = {
   endpoint: 'request-pass',
   method: 'post',
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['Reset password instructions have been sent to your email.'],
 };
 resetPass?: boolean | NbPasswordStrategyReset = {
   endpoint: 'reset-pass',
   method: 'put',
   redirect: {
     success: '/',
     failure: null,
   },
   resetPasswordTokenKey: 'reset_password_token',
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['Your password has been successfully changed.'],
 };
 logout?: boolean | NbPasswordStrategyReset = {
   alwaysFail: false,
   endpoint: 'logout',
   method: 'delete',
   redirect: {
     success: '/',
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['You have been successfully logged out.'],
 };
 refreshToken?: boolean | NbPasswordStrategyModule = {
   endpoint: 'refresh-token',
   method: 'post',
   requireValidToken: true,
   redirect: {
     success: null,
     failure: null,
   },
   defaultErrors: ['Something went wrong, please try again.'],
   defaultMessages: ['Your token has been successfully refreshed.'],
 };
 token?: NbPasswordStrategyToken = {
   class: NbAuthSimpleToken,
   key: 'data.token',
   getter: (module, res, options) => getDeepFromObject(res.body, options.token.key),
 };
 errors?: NbPasswordStrategyMessage = {
   key: 'data.errors',
   getter: (module, res, options) =>
     nbAuthMessages(getDeepFromObject(res.error, options.errors.key, options[module].defaultErrors)),
 };
 messages?: NbPasswordStrategyMessage = {
   key: 'data.messages',
   getter: (module, res, options) =>
     nbAuthMessages(getDeepFromObject(res.body, options.messages.key, options[module].defaultMessages)),
 };
 validation?: {
   password?: {
     required?: boolean;
     minLength?: number;
     maxLength?: number;
     regexp?: string;
   };
   email?: {
     required?: boolean;
     regexp?: string;
   };
   fullName?: {
     required?: boolean;
     minLength?: number;
     maxLength?: number;
     regexp?: string;
   };
 };
}
```

### Methods

- `authenticate(data: unknown): Observable<NbAuthResult>`
- `createToken(value: unknown, failWhenInvalidToken: boolean): NbAuthToken` — Creates a token of the options' token class from a value, e.g. a response; with `failWhenInvalidToken`, an invalid one throws.
- `getName(): string`
- `getOption(key: P): NbPathValue<NbPasswordAuthStrategyOptions | undefined, P>` — The option at a dotted path, such as `'login.redirect.success'`, typed by the strategy's options class; `undefined` before the options are set.
- `logout(): Observable<NbAuthResult>`
- `refreshToken(data: unknown): Observable<NbAuthResult>`
- `register(data: unknown): Observable<NbAuthResult>`
- `requestPassword(data: unknown): Observable<NbAuthResult>`
- `resetPassword(data: Record<string, unknown>): Observable<NbAuthResult>` — Sends the data with the reset password token of the page's query, under the options' `resetPasswordTokenKey`.
- `setOptions(options: NbAuthDeepPartial<NbPasswordAuthStrategyOptions>): void` — Sets the options the strategy works with, over its defaults; they can be partial.
- `static setup(options: NbPasswordAuthStrategyOptions): [NbAuthStrategyClass, NbPasswordAuthStrategyOptions]`

This page on the web: https://liquid-js.github.io/lyra/extras/auth/nbpasswordauthstrategy/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
