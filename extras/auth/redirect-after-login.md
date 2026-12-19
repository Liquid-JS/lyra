# Redirect user

## Redirecting user after login/registration

By default, a strategy redirects to `/` on success, and stays on the same page on failure (`failure: null`).

## Changing redirect path

`NbOAuth2AuthStrategy` has one `redirect` setting:

```typescript
provideNbAuth({
  strategies: [
    NbOAuth2AuthStrategy.setup({
      name: 'oauth',

      redirect: {
        success: '/welcome/', // welcome page path
        failure: null, // stay on the same page
      },
    }),
  ],
  forms: {},
}),
```

`NbPasswordAuthStrategy` has one per action:

```typescript
provideNbAuth({
  strategies: [
    NbPasswordAuthStrategy.setup({
      name: 'email',

      login: {
        redirect: {
          success: '/dashboard/',
          failure: null, // stay on the same page
        },
      },

      register: {
        redirect: {
          success: '/welcome/',
          failure: null, // stay on the same page
        },
      }
    }),
  ],
  forms: {},
}),
```

## Related Articles

-   Receiving [user token after authentication](https://liquid-js.github.io/lyra/extras/auth/getting-user-token.md)
-   [Custom Auth Components](https://liquid-js.github.io/lyra/extras/auth/custom-auth-components.md)

This page on the web: https://liquid-js.github.io/lyra/extras/auth/redirect-after-login/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
