import{t as u}from"./chunk-nt2aHXMw.js";import"./chunk-B_-neZwf.js";import"./chunk-C_k_DqhE.js";import"./chunk-Bb_cr59a.js";import"./chunk-BVuTp-8N.js";import"./chunk-Cr9yl_r9.js";import{t as Q}from"./chunk-3qkw5Z3l.js";import"./chunk-DCr8IEQj.js";import"./chunk-CB9iAwWT.js";import"./chunk-D6qyS8gh.js";import"./chunk-BGayqx7o.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-E4ET6HKP.js";var g={type:`page`,name:`Installation`,slag:`security_installation`,description:`# Installation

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