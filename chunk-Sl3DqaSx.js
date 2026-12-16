import{t as u}from"./chunk-DivhLzFT.js";import"./chunk-Tmwjjv0y.js";import"./chunk-C5u58q2B.js";import"./chunk-Dh4qTIIJ.js";import"./chunk-BqZpSsg4.js";import"./chunk-CZ4GOd2s.js";import"./chunk-CcIuaCKD.js";import"./chunk-Q7KVUWpB.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-Bh07Uhb6.js";import"./chunk--5SMPTBo.js";import"./chunk-CF7UwdS4.js";import"./chunk-8gTCoN-o.js";import"./chunk-8dw7GL5e.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-KN54QSWY.js";var p={type:`page`,name:`ACL Configuration & Usage`,slag:`security_acl-configuration-usage`,description:`# ACL

An ACL (access control list) says "who can do what against what resource". This article sets up three roles
(\`guest\`, \`user\` and \`moderator\`) with three permissions (\`view\`, \`create\`, \`remove\`) over two resources (\`news\`,
\`comments\`).

## ACL Configuration

Guests can only \`view\` \`news\` and \`comments\`; users can do what guests can and \`create\` \`comments\`; moderators can
also \`create\` \`news\` and \`remove\` both. As the \`accessControl\` of \`provideNbSecurity()\` in \`app.config.ts\`:

\`\`\`ts
provideNbSecurity({
  accessControl: {
    guest: {
      view: ['news', 'comments'],
    },
    user: {
      parent: 'guest',
      create: 'comments',
    },
    moderator: {
      parent: 'user',
      create: 'news',
      remove: '*',
    },
  },
}),
\`\`\`

Each role lists its permissions with the resources they allow, a string or an array; \`parent\` inherits another role's;
\`*\` allows a permission on any resource.

## Role Configuration

Next, Lyra Security needs the current user's role, from an \`NbRoleProvider\` whose \`getRole\` returns an
\`Observable<string>\` (or of \`string[]\`, see [multiple roles](extras/security/multiple-user-roles)). The simplest
provider is a value in the application providers:

\`\`\`ts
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
          return of('guest');
        },
      },
    },
  ],
};
\`\`\`

The role provider isn't tied to the authentication flow, so it can take the role from anywhere.

## Role Provider

In a real app the role depends on the current user. With Lyra Auth configured and a JWT token, a \`role.provider.ts\`
service reads it from the token:

\`\`\`typescript
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { NbAuthJWTToken, NbAuthService } from '@liquid-js/lyr-auth';
import { NbRoleProvider } from '@liquid-js/lyr-security';

@Injectable()
export class RoleProvider implements NbRoleProvider {
  private readonly authService = inject(NbAuthService);

  getRole(): Observable<string> {
    return this.authService.onTokenChange().pipe(
      map((token) => {
        // Claims other than the registered ones (exp, sub, \u2026) are \`unknown\` until checked.
        const role = token instanceof NbAuthJWTToken && token.isValid() ? token.getPayload()?.['role'] : undefined;
        return typeof role === 'string' ? role : 'guest';
      }),
    );
  }
}
\`\`\`

\`onTokenChange\` emits a new token on each authentication change, so the role follows it; without a role in the
token, the user is a \`guest\`. Without Lyra Auth, the same service reads the role from a service of your own.

Provide it:

\`\`\`typescript
// ...

import { RoleProvider } from './role.provider';
import { NbRoleProvider, provideNbSecurity } from '@liquid-js/lyr-security';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...
    provideNbSecurity({
      // ...
    }),
    { provide: NbRoleProvider, useClass: RoleProvider },
  ],
};
\`\`\`

## Usage

A \`Post Comment\` button should only show to users who may \`create\` \`comments\`. The \`*nbIsGranted\` directive works
like \`@if\`, with a permission and a resource:

\`\`\`typescript
import { NbIsGrantedDirective } from '@liquid-js/lyr-security';

@Component({
  // ...
  imports: [NbIsGrantedDirective],
  template: \`
    <button *nbIsGranted="['create', 'comments']">Post Comment</button>
  \`,
})
export class CommentFormComponent {
// ...
\`\`\`

For more, \`NbAccessChecker.isGranted(permission, resource)\` returns an \`Observable<boolean>\` of the check, here as a
signal in \`comment-form.component.ts\`:

\`\`\`typescript
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NbAccessChecker } from '@liquid-js/lyr-security';

@Component({
  // ...
  template: \`
    @if (canPost()) {
      <button>Post Comment</button>
    }
  \`,
})
export class CommentFormComponent {
  private readonly accessChecker = inject(NbAccessChecker);

  readonly canPost = toSignal(this.accessChecker.isGranted('create', 'comments'), { initialValue: false });
}
\`\`\`

\`isGranted\` follows the role, so the button hides when the authentication changes while the app is in use. It can be
called from anywhere, including router guards and services.`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var d=[{source:'# ACL\n\nAn ACL (access control list) says "who can do what against what resource". This article sets up three roles\n(`guest`, `user` and `moderator`) with three permissions (`view`, `create`, `remove`) over two resources (`news`,\n`comments`).',title:`ACL`,fragment:`acl`},{source:"## ACL Configuration\n\nGuests can only `view` `news` and `comments`; users can do what guests can and `create` `comments`; moderators can\nalso `create` `news` and `remove` both. As the `accessControl` of `provideNbSecurity()` in `app.config.ts`:\n\n```ts\nprovideNbSecurity({\n  accessControl: {\n    guest: {\n      view: ['news', 'comments'],\n    },\n    user: {\n      parent: 'guest',\n      create: 'comments',\n    },\n    moderator: {\n      parent: 'user',\n      create: 'news',\n      remove: '*',\n    },\n  },\n}),\n```\n\nEach role lists its permissions with the resources they allow, a string or an array; `parent` inherits another role's;\n`*` allows a permission on any resource.",title:`ACL Configuration`,fragment:`acl-configuration`},{source:`## Role Configuration

Next, Lyra Security needs the current user's role, from an \`NbRoleProvider\` whose \`getRole\` returns an
\`Observable<string>\` (or of \`string[]\`, see [multiple roles](extras/security/multiple-user-roles)). The simplest
provider is a value in the application providers:

\`\`\`ts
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
          return of('guest');
        },
      },
    },
  ],
};
\`\`\`

The role provider isn't tied to the authentication flow, so it can take the role from anywhere.`,title:`Role Configuration`,fragment:`role-configuration`},{source:`## Role Provider

In a real app the role depends on the current user. With Lyra Auth configured and a JWT token, a \`role.provider.ts\`
service reads it from the token:

\`\`\`typescript
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { NbAuthJWTToken, NbAuthService } from '@liquid-js/lyr-auth';
import { NbRoleProvider } from '@liquid-js/lyr-security';

@Injectable()
export class RoleProvider implements NbRoleProvider {
  private readonly authService = inject(NbAuthService);

  getRole(): Observable<string> {
    return this.authService.onTokenChange().pipe(
      map((token) => {
        // Claims other than the registered ones (exp, sub, \u2026) are \`unknown\` until checked.
        const role = token instanceof NbAuthJWTToken && token.isValid() ? token.getPayload()?.['role'] : undefined;
        return typeof role === 'string' ? role : 'guest';
      }),
    );
  }
}
\`\`\`

\`onTokenChange\` emits a new token on each authentication change, so the role follows it; without a role in the
token, the user is a \`guest\`. Without Lyra Auth, the same service reads the role from a service of your own.

Provide it:

\`\`\`typescript
// ...

import { RoleProvider } from './role.provider';
import { NbRoleProvider, provideNbSecurity } from '@liquid-js/lyr-security';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...
    provideNbSecurity({
      // ...
    }),
    { provide: NbRoleProvider, useClass: RoleProvider },
  ],
};
\`\`\``,title:`Role Provider`,fragment:`role-provider`},{source:`## Usage

A \`Post Comment\` button should only show to users who may \`create\` \`comments\`. The \`*nbIsGranted\` directive works
like \`@if\`, with a permission and a resource:

\`\`\`typescript
import { NbIsGrantedDirective } from '@liquid-js/lyr-security';

@Component({
  // ...
  imports: [NbIsGrantedDirective],
  template: \`
    <button *nbIsGranted="['create', 'comments']">Post Comment</button>
  \`,
})
export class CommentFormComponent {
// ...
\`\`\`

For more, \`NbAccessChecker.isGranted(permission, resource)\` returns an \`Observable<boolean>\` of the check, here as a
signal in \`comment-form.component.ts\`:

\`\`\`typescript
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NbAccessChecker } from '@liquid-js/lyr-security';

@Component({
  // ...
  template: \`
    @if (canPost()) {
      <button>Post Comment</button>
    }
  \`,
})
export class CommentFormComponent {
  private readonly accessChecker = inject(NbAccessChecker);

  readonly canPost = toSignal(this.accessChecker.isGranted('create', 'comments'), { initialValue: false });
}
\`\`\`

\`isGranted\` follows the role, so the button hides when the authentication changes while the app is in use. It can be
called from anywhere, including router guards and services.`,title:`Usage`,fragment:`usage`}];var r=class t{constructor(){this.frame=p;this.sections0=d}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-extras-security-acl-configuration-usage-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,o.frame),iC(),wv(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{r as default};