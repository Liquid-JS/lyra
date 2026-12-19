# NbAccessChecker

## NbAccessChecker

Checks what the current user may do: their roles, from the `NbRoleProvider` the app provides, against the ACL
(`NbAclService`).

### Methods

- `isGranted(permission: string, resource: string): Observable<boolean>` — Whether any of the user's roles has the permission on the resource, now and as the roles change.

This page on the web: https://liquid-js.github.io/lyra/extras/security/nbaccesschecker/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
