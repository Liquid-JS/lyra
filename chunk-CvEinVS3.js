import{t as u}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var d={type:`page`,name:`Protecting application routes`,slag:`auth_protecting-application-routes`,description:`# Protecting application based on user authentication

Take an app with two areas:

- \`/pages/*\` - available only to authenticated users
- \`/auth/*\` - login, register, etc.

A [route guard](https://angular.dev/guide/routing/route-guards) with \`NbAuthService\` keeps anonymous users out of
\`/pages/*\`.

## Create a guard

Create \`auth.guard.ts\` next to \`app.routes.ts\`:

\`\`\`ts
import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  return true;
};
\`\`\`

## Complete the guard

\`NbAuthService.isAuthenticated()\` returns an \`Observable<boolean>\`, which a guard can return as is:

\`\`\`ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { NbAuthService } from '@liquid-js/lyr-auth';

export const authGuard: CanActivateFn = () => {
  return inject(NbAuthService).isAuthenticated();
};
\`\`\`

\`isAuthenticated()\` checks the stored token; \`isAuthenticatedOrRefresh()\` first refreshes one that has expired with
its strategy.

## Register the guard

A functional guard runs in the route's injection context, so there is nothing to register: \`inject()\` gets
\`NbAuthService\` from the application providers, where \`provideNbAuth()\` put it.

## Add guard to routes

Reference the guard in \`app.routes.ts\`:

\`\`\`ts
import { authGuard } from './auth.guard';

// ...

export const routes: Routes = [
  {
    path: 'pages',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/pages.routes').then((m) => m.routes),
  },
  {
    path: 'auth',
    component: NbAuthComponent,
    children: [
      // ...
    ],
  },
  // ...
];
\`\`\`

## Redirect non-authenticated to the login page

To send a user who isn't authenticated to \`auth/login\` instead of refusing the route, return a \`UrlTree\`:

\`\`\`ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { NbAuthService } from '@liquid-js/lyr-auth';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  return inject(NbAuthService).isAuthenticated()
    .pipe(
      map((authenticated) => authenticated || router.createUrlTree(['auth/login'])),
    );
};
\`\`\`

## Related Articles

- [NbAuthService](extras/auth/nbauthservice)
- [NbTokenService](extras/auth/nbtokenservice)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var g=[{source:`# Protecting application based on user authentication

Take an app with two areas:

- \`/pages/*\` - available only to authenticated users
- \`/auth/*\` - login, register, etc.

A [route guard](https://angular.dev/guide/routing/route-guards) with \`NbAuthService\` keeps anonymous users out of
\`/pages/*\`.`,title:`Protecting application based on user authentication`,fragment:`protecting-application-based-on-user-authentication`},{source:`## Create a guard

Create \`auth.guard.ts\` next to \`app.routes.ts\`:

\`\`\`ts
import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  return true;
};
\`\`\``,title:`Create a guard`,fragment:`create-a-guard`},{source:`## Complete the guard

\`NbAuthService.isAuthenticated()\` returns an \`Observable<boolean>\`, which a guard can return as is:

\`\`\`ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { NbAuthService } from '@liquid-js/lyr-auth';

export const authGuard: CanActivateFn = () => {
  return inject(NbAuthService).isAuthenticated();
};
\`\`\`

\`isAuthenticated()\` checks the stored token; \`isAuthenticatedOrRefresh()\` first refreshes one that has expired with
its strategy.`,title:`Complete the guard`,fragment:`complete-the-guard`},{source:"## Register the guard\n\nA functional guard runs in the route's injection context, so there is nothing to register: `inject()` gets\n`NbAuthService` from the application providers, where `provideNbAuth()` put it.",title:`Register the guard`,fragment:`register-the-guard`},{source:`## Add guard to routes

Reference the guard in \`app.routes.ts\`:

\`\`\`ts
import { authGuard } from './auth.guard';

// ...

export const routes: Routes = [
  {
    path: 'pages',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/pages.routes').then((m) => m.routes),
  },
  {
    path: 'auth',
    component: NbAuthComponent,
    children: [
      // ...
    ],
  },
  // ...
];
\`\`\``,title:`Add guard to routes`,fragment:`add-guard-to-routes`},{source:`## Redirect non-authenticated to the login page

To send a user who isn't authenticated to \`auth/login\` instead of refusing the route, return a \`UrlTree\`:

\`\`\`ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { NbAuthService } from '@liquid-js/lyr-auth';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  return inject(NbAuthService).isAuthenticated()
    .pipe(
      map((authenticated) => authenticated || router.createUrlTree(['auth/login'])),
    );
};
\`\`\``,title:`Redirect non-authenticated to the login page`,fragment:`redirect-non-authenticated-to-the-login-page`},{source:`## Related Articles

- [NbAuthService](extras/auth/nbauthservice)
- [NbTokenService](extras/auth/nbtokenservice)`,title:`Related Articles`,fragment:`related-articles`}];var n=class r{constructor(){this.frame=d;this.sections0=g}static{this.ɵfac=function(t){return new(t||r)}}static{this.ɵcmp=Y_({type:r,selectors:[[`ngd-extras-auth-protecting-application-routes-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(t,a){t&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),t&2&&(wv(`frame`,a.frame),iC(),wv(`sections`,a.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};