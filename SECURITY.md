# Security policy

## Supported versions

Security fixes go into the latest release of Lyra's current major version, 22, for every package: `@liquid-js/lyra`
and the `@liquid-js/lyr-*` libraries. Earlier releases, including the 22.0.0 prereleases, don't get fixes; upgrade to
the latest release instead.

## Reporting a vulnerability

Please don't open a public issue for a vulnerability. Report it privately through GitHub: on the repository's
[Security tab](https://github.com/Liquid-JS/lyra/security), choose **Report a vulnerability**. Say which package and
version it affects, how to reproduce it, and what an attacker could do with it.

You'll get a reply within a week. Once a fix is released, the advisory is published with credit to you, unless you'd
rather not be named.

## Scope

Reports about Lyra's own code are in scope, e.g. markup a component renders unescaped, a token the auth package stores
or sends where it shouldn't, or a redirect it follows without checking. Vulnerabilities in a dependency belong with that
project, unless Lyra uses it in an unsafe way.

`@liquid-js/lyr-security` controls what the interface shows; it doesn't protect data. The same rules must be enforced on
the server, so a way around a front-end check isn't a vulnerability in Lyra.
