import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router'
import { map } from 'rxjs'

@Component({
    selector: 'nb-route-tabset-showcase-child1',
    template: '<p>List of <strong>users</strong>.</p>',
    styles: [
        `
      :host p {
        padding: 1.25rem;
      }
    `
    ]
})
export class RouteTabsetShowcaseChild1Component {}

@Component({
    selector: 'nb-route-tabset-showcase-child2',
    template: '<p>List of <strong>orders</strong>.</p>',
    styles: [
        `
      :host p {
        padding: 1.25rem;
      }
    `
    ]
})
export class RouteTabsetShowcaseChild2Component {}

@Component({
    selector: 'nb-route-tabset-showcase-child3',
    template: '<p>The tab\'s query: <code>{{ query() }}</code>.</p>',
    styles: [
        `
      :host p {
        padding: 1.25rem;
      }
    `
    ]
})
export class RouteTabsetShowcaseChild3Component {
    readonly query = toSignal(
        inject(ActivatedRoute).queryParamMap.pipe(map((params) => params.keys.map((key) => `${key}=${params.get(key)}`).join('&')))
    )
}
