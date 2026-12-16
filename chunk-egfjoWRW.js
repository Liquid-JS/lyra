import{t as u}from"./chunk-CMcX-CH1.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-267S7MZB.js";var g={type:`page`,name:`Installation`,slag:`security_installation`,description:`# Installation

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

- Roles & Permissions [Configuration & Usage](extras/security/acl-configuration-usage)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var m=[{source:`# Installation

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

- Roles & Permissions [Configuration & Usage](extras/security/acl-configuration-usage)`,title:`Related Articles`,fragment:`related-articles`}];var n=class i{constructor(){this.frame=g;this.sections0=m}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=Y_({type:i,selectors:[[`ngd-extras-security-installation-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,o.frame),iC(),wv(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};