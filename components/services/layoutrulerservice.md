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
