import{t as u}from"./chunk-C46gRfJh.js";import"./chunk-BpXZE8K8.js";import"./chunk-BR5w6lC_.js";import"./chunk-tMtokVdH.js";import"./chunk-v8-LCRz9.js";import"./chunk-n3_qUoy8.js";import{t as Q}from"./chunk-DeTl81Sy.js";import"./chunk-DiKhICZZ.js";import"./chunk-BDIFB-Vr.js";import"./chunk-C7vUft8h.js";import"./chunk-VYdym0Dj.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-JXIVM3XD.js";var h={type:`page`,name:`Introduction`,slag:`security_introduction`,description:`# Security

Where \`Lyra Auth\` _authenticates_ a user, \`Lyra Security\` _authorizes_ one: it says which roles may do what with which
resources, and lets the app show and hide accordingly.

<div class="note note-warning">
  <div class="note-title">Warning</div>
  <div class="note-body">
    Front-end ACL only improves the user experience; it doesn't secure anything. The same rules must be enforced on the back-end.
  </div>
</div>

## What's included

-   ACL roles/permissions/resources configuration
-   \`NbRoleProvider\` - tells the current user's role, whatever the authentication
-   \`NbAccessChecker\` - a service that checks whether access is granted
-   \`*nbIsGranted\` - a conditional directive that shows content when access is granted

## Related Articles

-   Security Module [Installation](extras/security/installation)`,toc:{selector:`.ngd-section-title`,title:`Overview`}};var m=[{source:`# Security

Where \`Lyra Auth\` _authenticates_ a user, \`Lyra Security\` _authorizes_ one: it says which roles may do what with which
resources, and lets the app show and hide accordingly.

<div class="note note-warning">
  <div class="note-title">Warning</div>
  <div class="note-body">
    Front-end ACL only improves the user experience; it doesn't secure anything. The same rules must be enforced on the back-end.
  </div>
</div>`,title:`Security`,fragment:`security`},{source:"## What's included\n\n-   ACL roles/permissions/resources configuration\n-   `NbRoleProvider` - tells the current user's role, whatever the authentication\n-   `NbAccessChecker` - a service that checks whether access is granted\n-   `*nbIsGranted` - a conditional directive that shows content when access is granted",title:`What's included`,fragment:`what-s-included`},{source:`## Related Articles

-   Security Module [Installation](extras/security/installation)`,title:`Related Articles`,fragment:`related-articles`}];var n=class s{constructor(){this.frame=h;this.sections0=m}static{this.ɵfac=function(e){return new(e||s)}}static{this.ɵcmp=iM({type:s,selectors:[[`ngd-extras-security-introduction-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,r.frame),gC(),Rv(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};