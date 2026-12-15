import { Component } from '@angular/core'
import { delay, Observable, of } from 'rxjs'
import {
    nbInfiniteItems,
    NbInfiniteItemsQuery,
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbListItemTitleComponent,
    NbListItemDescriptionComponent,
    NbListItemActionsComponent,
    NbInfiniteListDirective
} from '@liquid-js/lyr-core'

interface Order {
    id: number
    customer: string
    total: string
}

const CUSTOMERS = ['Alex Smith', 'Sam Taylor', 'Jordan Lee', 'Casey Brown', 'Morgan Davis', 'Jamie Wilson']

/** Example orders, the same every time. */
const ORDERS: Order[] = Array.from({ length: 36 }, (_, index) => ({
    id: 1042 + index,
    customer: CUSTOMERS[(index * 5) % CUSTOMERS.length],
    total: `$${(18 + ((index * 37) % 240)).toFixed(2)}`
}))

/** A server's orders endpoint, here answered in the browser after a moment. */
function fetchOrders({ page, pageSize }: NbInfiniteItemsQuery): Observable<Order[]> {
    return of(ORDERS.slice(page * pageSize, (page + 1) * pageSize)).pipe(delay(800))
}

@Component({
    selector: 'nb-infinite-list-loading',
    template: `
    <nb-card size="small">
      <nb-card-header>Orders</nb-card-header>
      <nb-list nbInfiniteList [threshold]="100" [loading]="orders.loading()" (bottomThreshold)="orders.loadMore()">
        @for (order of orders.items(); track order.id) {
          <nb-list-item>
            <nb-list-item-title>
              Order {{ order.id }}
              <nb-list-item-description>{{ order.customer }}</nb-list-item-description>
            </nb-list-item-title>
            <nb-list-item-actions>{{ order.total }}</nb-list-item-actions>
          </nb-list-item>
        }
      </nb-list>
    </nb-card>
  `,
    imports: [NbCardComponent, NbCardHeaderComponent, NbListComponent, NbListItemComponent, NbListItemTitleComponent, NbListItemDescriptionComponent, NbListItemActionsComponent, NbInfiniteListDirective]
})
export class InfiniteListLoadingComponent {
    readonly orders = nbInfiniteItems({ load: fetchOrders, pageSize: 10 })
}
