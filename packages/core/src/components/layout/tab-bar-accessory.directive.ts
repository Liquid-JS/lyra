import { Directive } from '@angular/core'

/**
 * A bar above a phone's tab bar, shown on every tab, e.g. a walk or a song in progress, as iOS's tab bar accessory
 * (`tabViewBottomAccessory`) and an Android app's mini player are. Put it in the fixed footer before the
 * `appearance="bar"` route tabset, and the footer stacks the two, the accessory as wide as the bar:
 *
 * ```html
 * <nb-layout-footer fixed>
 *   @if (walk.active()) {
 *     <a nbTabBarAccessory routerLink="/walk" aria-label="Back to your walk">Turn left onto Park Lane</a>
 *   }
 *   <nb-route-tabset [tabs]="tabs" outlet="false" appearance="bar" />
 * </nb-layout-footer>
 * ```
 *
 * It's a row of what it holds, its items centred across it, at least `tab-bar-accessory-min-height` high, in the
 * footer's colours by default with a divider between it and the bar. The footer's height counts it, so the page still
 * scrolls clear of both, toasts at the bottom show above it, and `--nb-layout-footer-height` takes it in, as it comes
 * and goes. A platform look draws it as its platform does: iOS's as a glass capsule as wide as the floating tab bar,
 * Android's as a strip on the navigation bar's surface.
 *
 * @stacked-example(Tab Bar Accessory, layout/layout-tab-bar-accessory.component)
 * @playground Tab bar accessory
 * ```ts
 * import { NbRouteTab } from '@liquid-js/lyr-core'
 *
 * readonly tabs: NbRouteTab[] = [
 *   { title: 'Walk', icon: 'navigation-2-outline', route: '.', queryParams: { tab: 'walk' } },
 *   { title: 'Album', icon: 'grid-outline', route: '.', queryParams: { tab: 'album' } },
 *   { title: 'Letters', icon: 'email-outline', route: '.', queryParams: { tab: 'letters' } }
 * ]
 * ```
 * ```html
 * <nb-layout>
 *   <nb-layout-column>The page's content.</nb-layout-column>
 *   <nb-layout-footer fixed>
 *     <a nbTabBarAccessory href="#walk">Turn 4 · in 120 m, left onto Park Lane</a>
 *     <nb-route-tabset outlet="false" appearance="bar" [tabs]="tabs" />
 *   </nb-layout-footer>
 * </nb-layout>
 * ```
 * @styles
 *
 * tab-bar-accessory-background-color:
 * tab-bar-accessory-text-color:
 * tab-bar-accessory-min-height:
 * tab-bar-accessory-padding:
 * tab-bar-accessory-margin:
 * tab-bar-accessory-border-radius:
 * tab-bar-accessory-divider-width:
 */
@Directive({ selector: '[nbTabBarAccessory]' })
export class NbTabBarAccessoryDirective {}
