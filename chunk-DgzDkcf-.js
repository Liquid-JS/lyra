import{t as u}from"./chunk-CMcX-CH1.js";import"./chunk-DGd6XKJz.js";import"./chunk-yXLIz2-1.js";import"./chunk-LWOA64-B.js";import"./chunk-aBtEfnu7.js";import"./chunk-H4sK4ACL.js";import"./chunk-b9TdtO3j.js";import"./chunk-DEKEsCN1.js";import"./chunk-DhmPxRDo.js";import{t as Q}from"./chunk-DNaQurM-.js";import"./chunk-B30yNQDl.js";import"./chunk-BfH_OTVO.js";import"./chunk-C5d6gwte.js";import"./chunk-CUT9T6r3.js";import{Na as iC,Vo as wv,Wi as Y_,ji as Us,mi as Od,oa as bv}from"./main-267S7MZB.js";var p={type:`page`,name:`Changing Theme`,slag:`customization_changing-theme`,description:"# Change Current Theme\n\nLyra has 6 built-in themes - `default`, `dark`, `corporate`, `cosmic`, `material-light` and `material-dark`. The theme\nis set at startup and can be changed at run time.\n\n## Set the Theme\n\nChange the `name` setting of your `provideNbTheme` call:\n\n```ts\nbootstrapApplication(AppComponent, {\n  providers: [\n    // ...\n    provideNbTheme({ name: 'default' }),\n  ],\n});\n```\n\n## Runtime Theme Switch\n\nTo change the theme from code, e.g. by a user's role, call `NbThemeService.changeTheme`:\n\n```ts\nexport class AppComponent {\n  private readonly themeService = inject(NbThemeService);\n\n  constructor() {\n    this.themeService.changeTheme('corporate');\n  }\n}\n```\n\n## Follow the System and Remember the User's Choice\n\nDeclare the app's themes with what each is for, and Lyra picks the one that fits the system's colour scheme and\ncontrast (`prefers-color-scheme`, `prefers-contrast`) until the user chooses one. With `preferences`, the choice is\nkept, in `localStorage` by default:\n\n```ts\nprovideNbTheme({\n  name: 'default',\n  themes: [\n    { name: 'default', scheme: 'light' },\n    { name: 'dark', scheme: 'dark' },\n    { name: 'contrast', scheme: 'dark', contrast: 'more', label: 'High contrast' },\n  ],\n  preferences: true,\n}),\n```\n\n`<nb-theme-select />` lets the user choose a theme or \"System\", and `<nb-content-size-switcher />` how large the content\nis, which scales the root font size. In code, `NbThemeService` has `theme()`, `themePreference()`,\n`setThemePreference()`, `contentSize()` and `setContentSize()`. To keep the preferences elsewhere, e.g. in the user's\nprofile on a server, provide `NB_PREFERENCE_STORAGE`; its `get` and `set` may return promises.\n\n## Listen to Theme Change\n\n`NbThemeService.onThemeChange()` emits each change, with the new and the previous theme's names:\n\n```ts\nexport class AppComponent {\n  private readonly themeService = inject(NbThemeService);\n\n  constructor() {\n    this.themeService.onThemeChange()\n      .pipe(takeUntilDestroyed())\n      .subscribe((theme: NbThemeChange) => {\n        console.log(`Theme changed to ${theme.name}`);\n      });\n  }\n}\n```\n\nThe current theme is also a signal, `themeService.theme()`, which templates, `computed()` and `effect()` can read.\n\n## Related Articles\n\n- [Enable Theme Customization](theme/customization/enable-customizable-theme)\n- [Create Custom Theme](theme/customization/create-custom-theme)",toc:{selector:`.ngd-section-title`,title:`Overview`}};var d=[{source:"# Change Current Theme\n\nLyra has 6 built-in themes - `default`, `dark`, `corporate`, `cosmic`, `material-light` and `material-dark`. The theme\nis set at startup and can be changed at run time.\n\n## Set the Theme\n\nChange the `name` setting of your `provideNbTheme` call:\n\n```ts\nbootstrapApplication(AppComponent, {\n  providers: [\n    // ...\n    provideNbTheme({ name: 'default' }),\n  ],\n});\n```",title:`Change Current Theme`,fragment:`change-current-theme`},{source:`## Runtime Theme Switch

To change the theme from code, e.g. by a user's role, call \`NbThemeService.changeTheme\`:

\`\`\`ts
export class AppComponent {
  private readonly themeService = inject(NbThemeService);

  constructor() {
    this.themeService.changeTheme('corporate');
  }
}
\`\`\``,title:`Runtime Theme Switch`,fragment:`runtime-theme-switch`},{source:"## Follow the System and Remember the User's Choice\n\nDeclare the app's themes with what each is for, and Lyra picks the one that fits the system's colour scheme and\ncontrast (`prefers-color-scheme`, `prefers-contrast`) until the user chooses one. With `preferences`, the choice is\nkept, in `localStorage` by default:\n\n```ts\nprovideNbTheme({\n  name: 'default',\n  themes: [\n    { name: 'default', scheme: 'light' },\n    { name: 'dark', scheme: 'dark' },\n    { name: 'contrast', scheme: 'dark', contrast: 'more', label: 'High contrast' },\n  ],\n  preferences: true,\n}),\n```\n\n`<nb-theme-select />` lets the user choose a theme or \"System\", and `<nb-content-size-switcher />` how large the content\nis, which scales the root font size. In code, `NbThemeService` has `theme()`, `themePreference()`,\n`setThemePreference()`, `contentSize()` and `setContentSize()`. To keep the preferences elsewhere, e.g. in the user's\nprofile on a server, provide `NB_PREFERENCE_STORAGE`; its `get` and `set` may return promises.",title:`Follow the System and Remember the User's Choice`,fragment:`follow-the-system-and-remember-the-user-s-choice`},{source:`## Listen to Theme Change

\`NbThemeService.onThemeChange()\` emits each change, with the new and the previous theme's names:

\`\`\`ts
export class AppComponent {
  private readonly themeService = inject(NbThemeService);

  constructor() {
    this.themeService.onThemeChange()
      .pipe(takeUntilDestroyed())
      .subscribe((theme: NbThemeChange) => {
        console.log(\`Theme changed to \${theme.name}\`);
      });
  }
}
\`\`\`

The current theme is also a signal, \`themeService.theme()\`, which templates, \`computed()\` and \`effect()\` can read.`,title:`Listen to Theme Change`,fragment:`listen-to-theme-change`},{source:`## Related Articles

- [Enable Theme Customization](theme/customization/enable-customizable-theme)
- [Create Custom Theme](theme/customization/create-custom-theme)`,title:`Related Articles`,fragment:`related-articles`}];var n=class a{constructor(){this.frame=p;this.sections0=d}static{this.ɵfac=function(e){return new(e||a)}}static{this.ɵcmp=Y_({type:a,selectors:[[`ngd-theme-customization-changing-theme-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,r){e&1&&(Us(0,`ngd-page`,0),bv(1,`ngd-md-block`,1),Od()),e&2&&(wv(`frame`,r.frame),iC(),wv(`sections`,r.sections0))},dependencies:[Q,u],encapsulation:2})}};export{n as default};