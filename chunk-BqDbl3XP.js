import{t as u}from"./chunk-ZKbn7u-z.js";import"./chunk-BSXGn2o7.js";import"./chunk-DiQZTVkb.js";import"./chunk-42UFCTkg.js";import"./chunk-C8YKr_wo.js";import"./chunk-C1B9jZSE.js";import{t as Q}from"./chunk-BCtOm1sT.js";import"./chunk-D5Z7u1FY.js";import"./chunk-CkSN19Zf.js";import"./chunk-BjvBTwKr.js";import"./chunk-DHzq5nBK.js";import{Fr as Bs,Ga as gC,Gi as Rv,ji as Ov,po as kd,so as iM}from"./main-LJERPCEA.js";var g={type:`page`,name:`Backend integration`,slag:`guides_backend-integration`,description:`# Backend Integration

## Integration with JSON REST server

The app can call the API server directly with CORS, but a proxy is better: the API server isn't exposed under its own
address, and the browser doesn't send a preflight \`OPTIONS\` request before each call. The app is then served at, say,
\`website.com\`, and its API at \`website.com/api\`. Both the Angular CLI's dev server and production web servers proxy
like that.

## angular-cli/webpack-dev-server setup

Create \`proxy.conf.json\` in the application root, with your API server in place of \`http://localhost:3000\`
(see [Proxying to a backend server](https://angular.dev/tools/cli/serve#proxying-to-a-backend-server)):

\`\`\`json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false
  }
}
\`\`\`

Then serve with it:

\`\`\`bash
ng serve --proxy-config proxy.conf.json
\`\`\`

Requests to \`/api\` are forwarded to the API server.

## Production setup

In production a web server serves the built files and proxies \`/api\` the same way. With [nginx](https://nginx.org/en/):

\`\`\`nginx
server {
  listen 80;
  server_name website.com;

  root /yourAngularAppDistPath;
  index index.html index.htm;
  etag on;

  location / {
    index index.html;
    try_files $uri /index.html;
  }

  location /api {
    proxy_pass http://localhost:3000/;
    proxy_set_header Host $host;
  }
}
\`\`\``,toc:{selector:`.ngd-section-title`,title:`Overview`}};var h=[{source:`# Backend Integration`,title:`Backend Integration`,fragment:`backend-integration`},{source:"## Integration with JSON REST server\n\nThe app can call the API server directly with CORS, but a proxy is better: the API server isn't exposed under its own\naddress, and the browser doesn't send a preflight `OPTIONS` request before each call. The app is then served at, say,\n`website.com`, and its API at `website.com/api`. Both the Angular CLI's dev server and production web servers proxy\nlike that.",title:`Integration with JSON REST server`,fragment:`integration-with-json-rest-server`},{source:`## angular-cli/webpack-dev-server setup

Create \`proxy.conf.json\` in the application root, with your API server in place of \`http://localhost:3000\`
(see [Proxying to a backend server](https://angular.dev/tools/cli/serve#proxying-to-a-backend-server)):

\`\`\`json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false
  }
}
\`\`\`

Then serve with it:

\`\`\`bash
ng serve --proxy-config proxy.conf.json
\`\`\`

Requests to \`/api\` are forwarded to the API server.`,title:`angular-cli/webpack-dev-server setup`,fragment:`angular-cli-webpack-dev-server-setup`},{source:`## Production setup

In production a web server serves the built files and proxies \`/api\` the same way. With [nginx](https://nginx.org/en/):

\`\`\`nginx
server {
  listen 80;
  server_name website.com;

  root /yourAngularAppDistPath;
  index index.html index.htm;
  etag on;

  location / {
    index index.html;
    try_files $uri /index.html;
  }

  location /api {
    proxy_pass http://localhost:3000/;
    proxy_set_header Host $host;
  }
}
\`\`\``,title:`Production setup`,fragment:`production-setup`}];var t=class r{constructor(){this.frame=g;this.sections0=h}static{this.ɵfac=function(e){return new(e||r)}}static{this.ɵcmp=iM({type:r,selectors:[[`ngd-docs-guides-backend-integration-page`]],hostAttrs:[2,`display`,`contents`],decls:2,vars:2,consts:[[3,`frame`],[3,`sections`]],template:function(e,o){e&1&&(Bs(0,`ngd-page`,0),Ov(1,`ngd-md-block`,1),kd()),e&2&&(Rv(`frame`,o.frame),gC(),Rv(`sections`,o.sections0))},dependencies:[Q,u],encapsulation:2})}};export{t as default};