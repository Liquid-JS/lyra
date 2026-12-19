# NbDummyAuthStrategy

## NbDummyAuthStrategy

A strategy without a backend, for setting up the auth before there is one: every action succeeds after `delay`
milliseconds with a simple token and a redirect to `/`, or fails when `alwaysFail` is set.

Strategy settings:

```ts
export class NbDummyAuthStrategyOptions extends NbAuthStrategyOptions {
  name = '';
  token?: NbStrategyToken = {
    class: NbAuthSimpleToken,
  };
  delay?: number = 1000;
  alwaysFail?: boolean = false;
}
```

### Methods

- `authenticate(data: unknown): Observable<NbAuthResult<HttpResponse<unknown>>>`
- `createToken(value: unknown, failWhenInvalidToken: boolean): NbAuthToken` — Creates a token of the options' token class from a value, e.g. a response; with `failWhenInvalidToken`, an invalid one throws.
- `getName(): string`
- `getOption(key: P): NbPathValue<NbDummyAuthStrategyOptions | undefined, P>` — The option at a dotted path, such as `'login.redirect.success'`, typed by the strategy's options class; `undefined` before the options are set.
- `logout(data: unknown): Observable<NbAuthResult<HttpResponse<unknown>>>`
- `refreshToken(data: unknown): Observable<NbAuthResult<HttpResponse<unknown>>>`
- `register(data: unknown): Observable<NbAuthResult<HttpResponse<unknown>>>`
- `requestPassword(data: unknown): Observable<NbAuthResult<HttpResponse<unknown>>>`
- `resetPassword(data: unknown): Observable<NbAuthResult<HttpResponse<unknown>>>`
- `setOptions(options: NbAuthDeepPartial<NbDummyAuthStrategyOptions>): void` — Sets the options the strategy works with, over its defaults; they can be partial.
- `static setup(options: NbDummyAuthStrategyOptions): [NbAuthStrategyClass, NbDummyAuthStrategyOptions]`

This page on the web: https://liquid-js.github.io/lyra/extras/auth/nbdummyauthstrategy/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
