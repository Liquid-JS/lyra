import{t as u}from"./chunk-DUT0pZdY.js";import"./chunk-BiwO2Dgs.js";import"./chunk-bz69Q3U5.js";import"./chunk-CB93GgzO.js";import"./chunk-BY2K_Qx-.js";import"./chunk-Dk6DHg4K.js";import{t as Q}from"./chunk-CZHTrsAM.js";import"./chunk-BpDexREk.js";import"./chunk-DBBqDBHK.js";import"./chunk-DTDLJ6C_.js";import"./chunk-EFeqVsro.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-GLHMM3XD.js";var d={type:`page`,name:`Multiple User Roles`,slag:`security_multiple-user-roles`,description:`# Assign multiple roles to a user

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

\`isGranted\` then returns \`true\` when at least one of the roles can access the resource.`,title:`Roles configuration`,fragment:`roles-configuration`}];var r=class t{constructor(){this.frame=d;this.sections0=m}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵcmp=iM({type:t,selectors:[[`ngd-extras-security-multiple-user-roles-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,o.frame),gC(),Rv(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{r as default};