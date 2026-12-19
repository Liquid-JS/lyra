# Server Deployment

A built Lyra app is static HTML, JavaScript and CSS:

-   Build it with `ng build`.
-   Copy the output under `dist/` to a web server.

The server has to send `index.html` for every route the app handles; see Angular's
[deployment guide](https://angular.dev/tools/cli/deployment).

* * *

## Related Articles

-   [Backend configuration](https://liquid-js.github.io/lyra/docs/guides/backend-integration.md)

This page on the web: https://liquid-js.github.io/lyra/docs/guides/server-deployment/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
