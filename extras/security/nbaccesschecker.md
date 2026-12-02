# NbAccessChecker

## NbAccessChecker

Checks what the current user may do: their roles, from the `NbRoleProvider` the app provides, against the ACL
(`NbAclService`).

### Methods

- `isGranted(permission: string, resource: string): Observable<boolean>` — Whether any of the user's roles has the permission on the resource, now and as the roles change.

This page on the web: https://liquid-js.github.io/lyra/extras/security/nbaccesschecker/
