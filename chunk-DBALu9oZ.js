import{t as u}from"./chunk-d4bioLBY.js";import"./chunk-qf73khXb.js";import"./chunk-Jxv_Mwyq.js";import"./chunk-Xnm7CJDe.js";import"./chunk-C19KN1QY.js";import"./chunk-Cj2KZvj1.js";import{t as Q}from"./chunk-vUiqjpco.js";import"./chunk-BEILVOSk.js";import"./chunk-BHVvIq3H.js";import"./chunk-BI6w5yOs.js";import"./chunk-DESmS_Cc.js";import{To as kd,Ui as Ov,qr as Bs,ra as Rv,ro as gC,yo as iM}from"./main-WMIVNJSZ.js";var g={type:`page`,name:`Installation`,slag:`security_installation`,description:`# Installation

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

-   Roles & Permissions [Configuration & Usage](extras/security/acl-configuration-usage)`,title:`Related Articles`,fragment:`related-articles`}];var n=class i{constructor(){this.frame=g;this.sections0=m}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=iM({type:i,selectors:[[`ngd-extras-security-installation-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,o.frame),gC(),Rv(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};