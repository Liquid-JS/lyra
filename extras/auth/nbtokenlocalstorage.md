# NbTokenLocalStorage

## NbTokenLocalStorage

Keeps the token in `localStorage` when it's remembered, and in `sessionStorage` when it isn't, so it's gone when the
browser closes. Tabs share a session token over a `BroadcastChannel`: a new tab asks the open ones for it, and a
new, refreshed or cleared token reaches them all.

### Methods

- `clear(): void` — Removes the token from both storages, and from the other tabs.
- `get(): NbAuthToken` — The stored token, the session's over the remembered one; an empty token of the fallback class without one.
- `set(token: NbAuthToken, options: NbTokenStorageOptions): void` — Keeps the token: in `localStorage` when it's remembered, in `sessionStorage`, shared with the other tabs, when it isn't.

This page on the web: https://liquid-js.github.io/lyra/extras/auth/nbtokenlocalstorage/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
