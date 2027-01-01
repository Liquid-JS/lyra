# MediaBreakpoints

## NbMediaBreakpointsService

Tells which of the configured media breakpoints a width falls in, e.g. 200px is `xs` with the defaults.

The breakpoints come from `NB_MEDIA_BREAKPOINTS`, which `provideNbTheme` sets; `DEFAULT_MEDIA_BREAKPOINTS`
otherwise.

### Methods

- `getBreakpoints(): NbMediaBreakpoint[]` — The configured breakpoints, in the order given: `getByWidth` expects them by ascending width.
- `getBreakpointsMap(): {[breakpoint: string]: number}` — The width each configured breakpoint starts at, by name.
- `getByName(name: string): NbMediaBreakpoint` — The breakpoint with the name; `unknown`, with width `NaN`, when there's none.
- `getByWidth(width: number): NbMediaBreakpoint` — The breakpoint the width falls in; `unknown`, keeping the width, when none does or there's no width.

This page on the web: https://lyra.liquid-js.io/theme/services/mediabreakpoints/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_07396f525468877340e2e259&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
