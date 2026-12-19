# NbAuthService

## NbAuthService

Signs in, up and out with a named strategy, and keeps the token it gets in the token storage; the auth components
go through it rather than a strategy.

### Methods

- `authenticate(strategyName: string, data: unknown): Observable<NbAuthResult>` — Signs in with the strategy, and keeps the token it gets. A `rememberMe` in `data`, as the login form sends, tells whether the token outlives the browser session; without it the token stays where the current one is, or is remembered.
  - `data`: what the strategy takes, such as the login form's `NbAuthCredentials`
- `getToken(): Observable<NbAuthToken>` — The stored token; an empty one of the fallback class when there's none.
- `isAuthenticated(): Observable<boolean>` — Whether the stored token is valid.
- `isAuthenticatedOrRefresh(): Observable<boolean>` — Whether the stored token is valid, after refreshing it with its strategy when it has a value but isn't valid, e.g. has expired.
- `logout(strategyName: string): Observable<NbAuthResult>` — Signs out with the strategy, and clears the token when that succeeds.
- `onAuthenticationChange(): Observable<boolean>` — Whether the token is valid, now and whenever it changes.
- `onTokenChange(): Observable<NbAuthToken>` — The token, now and whenever it's set or cleared, also from another tab.
- `refreshToken(strategyName: string, data: unknown): Observable<NbAuthResult>` — Refreshes the token with the strategy, e.g. given the current token, and keeps the one it gets.
- `register(strategyName: string, data: unknown): Observable<NbAuthResult>` — Registers with the strategy, and keeps the token it gets.
- `requestPassword(strategyName: string, data: unknown): Observable<NbAuthResult>` — Asks the strategy to send the password reset instructions, e.g. to the email in `data`.
- `resetPassword(strategyName: string, data: unknown): Observable<NbAuthResult>` — Sets a new password with the strategy, from `data`, e.g. the reset password form's.

This page on the web: https://liquid-js.github.io/lyra/extras/auth/nbauthservice/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
