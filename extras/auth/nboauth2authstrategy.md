# NbOAuth2AuthStrategy

## NbOAuth2AuthStrategy

Signs in with an OAuth2 server. `authenticate` sends the browser to the `authorize` endpoint and, when it comes
back with a code (or with a token, with `responseType: 'token'`), gets the token from the `token` endpoint; with
the password grant it posts the email and password to `token` instead. `refreshToken` posts the refresh token to
`refresh`. `register`, `requestPassword` and `resetPassword` aren't supported.

Strategy settings; `setup` takes the ones to change, over these defaults. `defaultErrors` and `defaultMessages` are
the `authStrategy` texts (`provideNbTexts`), unless the given options set them:

```ts
export enum NbOAuth2ResponseType {
  CODE = 'code',
  TOKEN = 'token',
}

export enum NbOAuth2GrantType {
  AUTHORIZATION_CODE = 'authorization_code',
  PASSWORD = 'password',
  REFRESH_TOKEN = 'refresh_token',
}

export enum NbOAuth2ClientAuthMethod {
  NONE = 'none',
  BASIC = 'basic',
  REQUEST_BODY = 'request-body',
}

export class NbOAuth2AuthStrategyOptions extends NbAuthStrategyOptions {
  name = '';
  baseEndpoint?: string = '';
  clientId = '';
  clientSecret?: string = '';
  clientAuthMethod?: string = NbOAuth2ClientAuthMethod.NONE;
  redirect?: { success?: string | null; failure?: string | null } = {
    success: '/',
    failure: null,
  };
  defaultErrors?: string[] = ['Something went wrong, please try again.'];
  defaultMessages?: string[] = ['You have been successfully authenticated.'];
  authorize?: {
    endpoint?: string;
    redirectUri?: string;
    responseType?: string;
    requireValidToken?: boolean; // used only with NbOAuth2ResponseType.TOKEN
    scope?: string;
    state?: string;
    pkce?: boolean;
    params?: { [key: string]: string };
    open?: (url: string) => unknown;
  } = {
    endpoint: 'authorize',
    responseType: NbOAuth2ResponseType.CODE,
    requireValidToken: true,
    pkce: true,
  };
  token?: {
    endpoint?: string;
    grantType?: string;
    redirectUri?: string;
    scope?: string; // used only with the password grant
    requireValidToken?: boolean;
    class: NbAuthTokenClass;
  } = {
    endpoint: 'token',
    grantType: NbOAuth2GrantType.AUTHORIZATION_CODE,
    requireValidToken: true,
    class: NbAuthOAuth2Token,
  };
  refresh?: {
    endpoint?: string;
    grantType?: string;
    scope?: string;
    requireValidToken?: boolean;
  } = {
    endpoint: 'token',
    grantType: NbOAuth2GrantType.REFRESH_TOKEN,
    requireValidToken: true,
  };
}
```

With `clientAuthMethod` `basic` the client id and secret go in a Basic authorization header, with `request-body`
in the token requests' body; both need `clientId` and `clientSecret`.

The code flow uses PKCE (RFC 7636): a random verifier per sign-in, its S256 challenge on the redirect to
`authorize`, and the verifier with the code to `token`; `authorize.pkce: false` turns it off. Every redirect sends a
state, random unless `authorize.state` sets one, and the way back is refused unless it brings the same state, so a
sign-in this browser didn't start can't complete. Both are kept in `sessionStorage` while the browser is away.

In an app built with Capacitor, Cordova or Tauri, `authorize.open` opens the sign-in page in the system browser, and
`authorize.redirectUri` is a link that opens the app, e.g. `com.example.app://auth/callback`. As the app opens, it
navigates to its callback route with the link's query or fragment, where `authenticate()` completes the sign-in:

```ts
NbOAuth2AuthStrategy.setup({
    name: 'google',
    clientId: '…',
    authorize: { redirectUri: 'com.example.app://auth/callback', open: (url) => Browser.open({ url }) }
})

App.addListener('appUrlOpen', ({ url }) => {
    const link = new URL(url)
    void Browser.close()
    void router.navigateByUrl(`/auth/callback${link.search}${link.hash}`)
})
```

### Methods

- `authenticate(data: Pick<NbAuthCredentials, 'email' | 'password'>): Observable<NbAuthResult>` — Sends the browser to sign in, or completes the sign-in it's back from; with the password grant, signs in with the email and password.
- `createToken(value: unknown, failWhenInvalidToken: boolean): NbAuthToken` — Creates a token of the options' token class from a value, e.g. a response; with `failWhenInvalidToken`, an invalid one throws.
- `getAuthorizationResult(): Observable<NbAuthResult>`
- `getName(): string`
- `getOption(key: P): NbPathValue<NbOAuth2AuthStrategyOptions | undefined, P>` — The option at a dotted path, such as `'login.redirect.success'`, typed by the strategy's options class; `undefined` before the options are set.
- `logout(): Observable<NbAuthResult>`
- `passwordToken(username: string, password: string): Observable<NbAuthResult>`
- `refreshToken(token: NbAuthRefreshableToken): Observable<NbAuthResult>`
- `register(_data: unknown): Observable<NbAuthResult>`
- `requestPassword(_data: unknown): Observable<NbAuthResult>`
- `resetPassword(_data: unknown): Observable<NbAuthResult>`
- `setOptions(options: NbAuthDeepPartial<NbOAuth2AuthStrategyOptions>): void` — Sets the options the strategy works with, over its defaults; they can be partial.
- `static setup(options: NbOAuth2AuthStrategyOptions): [NbAuthStrategyClass, NbOAuth2AuthStrategyOptions]`

This page on the web: https://liquid-js.github.io/lyra/extras/auth/nboauth2authstrategy/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
