import{t as u}from"./chunk-DUT0pZdY.js";import"./chunk-BiwO2Dgs.js";import"./chunk-bz69Q3U5.js";import"./chunk-CB93GgzO.js";import"./chunk-BY2K_Qx-.js";import"./chunk-Dk6DHg4K.js";import{t as Q}from"./chunk-CZHTrsAM.js";import"./chunk-BpDexREk.js";import"./chunk-DBBqDBHK.js";import"./chunk-DTDLJ6C_.js";import"./chunk-EFeqVsro.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-GLHMM3XD.js";var g={type:`page`,name:`Installation`,slag:`security_installation`,description:`# Installation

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