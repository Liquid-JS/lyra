# LayoutScrollService

## NbLayoutScrollService

The layout's scroll: its position, its scroll events, and `scrollTo`.

The `nb-layout` on the page answers through it, since it scrolls on the body by default and in an element of its
own with `withScroll`; code that uses the service needn't know which.

### Methods

- `fireScrollChange(event: Event): void` — Called by `nb-layout` with its scroll events.
- `getPosition(): Observable<NbScrollPosition>` — The scroll position, once the layout answers; it never emits without a layout on the page.
- `onGetPosition(): Subject<{listener: Subject<NbScrollPosition>}>` — The position requests `nb-layout` answers.
- `onManualScroll(): Observable<{x: number, y: number}>` — The `scrollTo` requests `nb-layout` carries out.
- `onScroll(): Observable<Event>` — The layout's scroll events.
- `onScrollableChange(): Observable<boolean>` — Whether the layout may scroll: the block scroll strategy turns it off while a modal overlay is open.
- `scrollable(scrollable: boolean): void` — Blocks or frees the layout's scrolling; `NbBlockScrollStrategyAdapter` calls it.
- `scrollTo(x: number, y: number): void` — Scrolls the layout; a coordinate left out keeps its current value.

## NbScrollPosition

How far the layout is scrolled, in pixels.

### Properties

- `x`: `number` — From the left.
- `y`: `number` — From the top.

This page on the web: https://liquid-js.github.io/lyra/components/services/layoutscrollservice/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
