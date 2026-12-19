# Assign multiple roles to a user

A user can have more than one role: `NbRoleProvider.getRole` returns an array of roles instead of one.

* * *

## Roles configuration

```ts
// ...

import { of } from 'rxjs';
import { NbRoleProvider, provideNbSecurity } from '@liquid-js/lyr-security';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...
    provideNbSecurity({
      // ...
    }),
    {
      provide: NbRoleProvider,
      useValue: {
        getRole: () => {
          // the roles of the current user
          return of(['guest', 'user', 'editor']);
        },
      },
    },
  ],
};
```

`isGranted` then returns `true` when at least one of the roles can access the resource.

This page on the web: https://liquid-js.github.io/lyra/extras/security/multiple-user-roles/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
