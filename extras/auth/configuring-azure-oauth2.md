# Configuring Azure OAuth2 with Lyra Auth

`NbOAuth2AuthStrategy` signs in with OAuth2 providers such as Azure, with no backend of your own: see
[Configuring Google OAuth2](https://lyra.liquid-js.io/extras/auth/configuring-google-oauth2.md) for the steps, which are the same.

## Complete example

A complete code example is on [GitHub](https://github.com/Liquid-JS/lyra/tree/master/packages/playground/src/playground/without-layout/azure).
The [playground example](/example/azure) signs in once its `azure.routes.ts` has your own tenant, application ID and
policy in place of the placeholders.

* * *

## Related Articles

-   [NbAuthService](https://lyra.liquid-js.io/extras/auth/nbauthservice.md)
-   [NbTokenService](https://lyra.liquid-js.io/extras/auth/nbtokenservice.md)
-   Receiving [user token after authentication](https://lyra.liquid-js.io/extras/auth/getting-user-token.md)
-   [NbOAuth2AuthStrategy](https://lyra.liquid-js.io/extras/auth/nboauth2authstrategy.md)

This page on the web: https://lyra.liquid-js.io/extras/auth/configuring-azure-oauth2/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_07396f525468877340e2e259&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
