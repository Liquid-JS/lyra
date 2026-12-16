import{t as u}from"./chunk-BByomC3H.js";import"./chunk-DemmfvCv.js";import"./chunk-dZemhqyv.js";import"./chunk-DtTQqJsW.js";import"./chunk-y8QdoH1R.js";import"./chunk-DvZoLc6K.js";import"./chunk-D8tYIw9p.js";import"./chunk-CpUhAgn7.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-tUNzT9IK.js";import"./chunk-Bb3kt5jQ.js";import"./chunk-DdjgyVpB.js";import"./chunk-Wecxin-B.js";import"./chunk-Ch1F_fjE.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-E2WJMBTF.js";var d={type:`page`,name:`Multiple User Roles`,slag:`security_multiple-user-roles`,description:`# Assign multiple roles to a user

A user can have more than one role: \`NbRoleProvider.getRole\` returns an array of roles instead of one.

## Roles configuration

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
          // the roles of the current user
          return of(['guest', 'user', 'editor']);
        },
      },
    },
  ],
};
\`\`\`

\`isGranted\` then returns \`true\` when at least one of the roles can access the resource.`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var m=[{source:`# Assign multiple roles to a user

A user can have more than one role: \`NbRoleProvider.getRole\` returns an array of roles instead of one.`,title:`Assign multiple roles to a user`,fragment:`assign-multiple-roles-to-a-user`},{source:`## Roles configuration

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
          // the roles of the current user
          return of(['guest', 'user', 'editor']);
        },
      },
    },
  ],
};
\`\`\`

\`isGranted\` then returns \`true\` when at least one of the roles can access the resource.`,title:`Roles configuration`,fragment:`roles-configuration`}];var r=class t{constructor(){this.frame=d;this.sections0=m}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=Y_({type:t,selectors:[[`ngd-extras-security-multiple-user-roles-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,o.frame),iC(),wv(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{r as default};