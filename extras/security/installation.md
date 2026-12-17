# Installation

The Security package doesn't depend on the Auth or Core packages, though they go well together.

```bash
npm i @liquid-js/lyr-security
```

* * *

## Register it

Add `provideNbSecurity` to the application providers:

```ts
import { provideNbSecurity } from '@liquid-js/lyr-security';

bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbSecurity(),
  ],
});
```

An app bootstrapped with an NgModule adds `provideNbSecurity()` to its root module's `providers`.
Components that use the `*nbIsGranted` directive import `NbIsGrantedDirective`.

* * *

## Related Articles

-   Roles & Permissions [Configuration & Usage](https://liquid-js.github.io/lyra/extras/security/acl-configuration-usage.md)

This page on the web: https://liquid-js.github.io/lyra/extras/security/installation/
