# NbTokenService

## NbTokenService

Gets, sets and clears the token in the `NbTokenStorage`, and tells when it changes, also from another tab.

### Methods

- `clear(): Observable<void>` — Removes the token.
- `get(): Observable<NbAuthToken>` — The stored token.
- `set(token: NbAuthToken, options: NbTokenStorageOptions): Observable<void>` — Stores the token, as `NbAuthService` does with the one a strategy gets.
- `tokenChange(): Observable<NbAuthToken>` — The token, now and whenever it's set or cleared.

## NbAuthSimpleToken

A token that is a plain string; valid while it isn't empty.

### Methods

- `getCreatedAt(): Date` — When the token was made, or when the storage says it was.
- `getName(): string`
- `getOwnerStrategyName(): string`
- `getPayload(): unknown`
- `getValue(): string` — The token's text; empty when it isn't a string.
- `isValid(): boolean` — Whether the token isn't empty.
- `toString(): string` — The token as text, for the storage; empty without one.

## NbAuthJWTToken

A JWT: its payload is decoded, it's created at its `iat` claim, and it's valid until its `exp` claim.

### Methods

- `getCreatedAt(): Date` — When the token was made, or when the storage says it was.
- `getName(): string`
- `getOwnerStrategyName(): string`
- `getPayload(): NbAuthJWTPayload | undefined` — The token's claims, or `undefined` without a token.
- `getTokenExpDate(): Date | undefined` — The `exp` claim as a date, or `undefined` without one.
- `getValue(): string` — The token's text; empty when it isn't a string.
- `isValid(): boolean` — Whether the token isn't empty and hasn't expired.
- `toString(): string` — The token as text, for the storage; empty without one.

This page on the web: https://liquid-js.github.io/lyra/extras/auth/nbtokenservice/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
