# LayoutRulerService

## NbLayoutRulerService

Measures the layout's scroll container: `documentElement` by default, or the layout's own `.scrollable-container`
with `withScroll`.

The `nb-layout` on the page answers the requests, so there's nothing to measure without one.

### Methods

- `getDimensions(): Observable<NbLayoutDimensions>` — The dimensions, once the layout answers; it never emits without a layout on the page.
- `onGetDimensions(): Subject<{listener: Subject<NbLayoutDimensions>}>` — The requests `nb-layout` answers.

## NbLayoutDimensions

The client and scroll size of the layout's scroll container: `documentElement`, or the layout's own
`.scrollable-container` with `withScroll`.

This page on the web: https://liquid-js.github.io/lyra/components/services/layoutrulerservice/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
