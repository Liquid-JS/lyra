# NbAclService

## NbAclService

The access control list: which roles have which permissions on which resources, from `provideNbSecurity`'s
`accessControl` or `setAccessControl`. A role has its `parent`'s permissions too, and `*` as a resource grants a
permission on every resource.

### Methods

- `allow(role: string, permission: string, resource: string | string[]): void` — Grants a role a permission on resources, registering the role when it's new.
- `can(role: string, permission: string, resource: string): boolean` — Whether the role, or one of its ancestors, has the permission on the resource; `*` and `''` throw.
- `register(role: string, parent: string, abilities: {[permission: string]: string | string[] | undefined}): void` — Registers a role, replacing one of the same name, with its parent and the resources of each permission.
- `setAccessControl(list: NbAccessControl): void` — Registers the roles of the list with their parents and abilities, replacing those of the same names.

This page on the web: https://liquid-js.github.io/lyra/extras/security/nbaclservice/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
