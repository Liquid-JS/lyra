import{t as u}from"./chunk-CIEytaXQ.js";import"./chunk-BsyDEE_A.js";import"./chunk-mVOY3t4H.js";import"./chunk-CaenU3de.js";import"./chunk-BauGXuFP.js";import"./chunk-BHrGKhR7.js";import{t as Q}from"./chunk-BZ6M6WIN.js";import"./chunk-BGv-c9SK.js";import"./chunk-CqMDnWuA.js";import"./chunk-DUNmIWlr.js";import"./chunk-DsceC0cn.js";import{Hi as _v,Ii as X_,Qr as Mv,Va as lC,ai as Od,fr as Bs}from"./main-KEHKS4RA.js";var g={type:`page`,name:`Installation`,slag:`security_installation`,description:`# Installation

The Security package doesn't depend on the Auth or Core packages, though they go well together.

\`\`\`bash
npm i @liquid-js/lyr-security
\`\`\`

## Register it

Add \`provideNbSecurity\` to the application providers:

\`\`\`ts
import { provideNbSecurity } from '@liquid-js/lyr-security';

bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbSecurity(),
  ],
});
\`\`\`

An app bootstrapped with an NgModule adds \`provideNbSecurity()\` to its root module's \`providers\`.
Components that use the \`*nbIsGranted\` directive import \`NbIsGrantedDirective\`.

## Related Articles

-   Roles & Permissions [Configuration & Usage](extras/security/acl-configuration-usage)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var m=[{source:`# Installation

The Security package doesn't depend on the Auth or Core packages, though they go well together.

\`\`\`bash
npm i @liquid-js/lyr-security
\`\`\``,title:`Installation`,fragment:`installation`},{source:`## Register it

Add \`provideNbSecurity\` to the application providers:

\`\`\`ts
import { provideNbSecurity } from '@liquid-js/lyr-security';

bootstrapApplication(AppComponent, {
  providers: [
    // ...
    provideNbSecurity(),
  ],
});
\`\`\`

An app bootstrapped with an NgModule adds \`provideNbSecurity()\` to its root module's \`providers\`.
Components that use the \`*nbIsGranted\` directive import \`NbIsGrantedDirective\`.`,title:`Register it`,fragment:`register-it`},{source:`## Related Articles

-   Roles & Permissions [Configuration & Usage](extras/security/acl-configuration-usage)`,title:`Related Articles`,fragment:`related-articles`}];var n=class i{constructor(){this.frame=g;this.sections0=m}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=X_({type:i,selectors:[[`ngd-extras-security-installation-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Bs(0,`ngd-page`,0),Mv(1,`ngd-md-block`,1),Od()),e&2&&(_v(`frame`,o.frame),lC(),_v(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};