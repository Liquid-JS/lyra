import { TestBed } from '@angular/core/testing'
import { Observable, of, Subject, throwError } from 'rxjs'

import { nbInfiniteItems, NbInfiniteItemsQuery } from '@liquid-js/lyr-core'

const create = <T>(factory: () => T) => TestBed.runInInjectionContext(factory)

describe('nbInfiniteItems', () => {
    it('should load the first page at once, and append the next ones until a short page', () => {
        const queries = new Array<NbInfiniteItemsQuery>()
        const items = create(() =>
            nbInfiniteItems({
                load: (query) => {
                    queries.push(query)
                    return of([1, 2, 3, 4, 5].slice(query.page * 2, query.page * 2 + 2))
                },
                pageSize: 2
            })
        )
        expect(queries).toEqual([{ page: 0, pageSize: 2 }])
        expect(items.items()).toEqual([1, 2])
        items.loadMore()
        expect(items.items()).toEqual([1, 2, 3, 4])
        expect(items.done()).toBe(false)
        items.loadMore()
        expect(items.items()).toEqual([1, 2, 3, 4, 5])
        expect(items.done()).toBe(true)
        items.loadMore()
        expect(queries.length).toBe(3)
    })

    it('should load one page at a time, and try a failed page again', () => {
        const pages = new Array<Subject<number[]>>()
        let fail = false
        const items = create(() =>
            nbInfiniteItems({
                load: (): Observable<number[]> => {
                    if (fail) {
                        return throwError(() => new Error('Offline'))
                    }
                    const page = new Subject<number[]>()
                    pages.push(page)
                    return page
                },
                pageSize: 1
            })
        )
        expect(items.loading()).toBe(true)
        items.loadMore()
        expect(pages.length).toBe(1)
        pages[0].next([1])
        expect(items.loading()).toBe(false)

        fail = true
        items.loadMore()
        expect(items.error()).toEqual(new Error('Offline'))
        expect(items.loading()).toBe(false)
        fail = false
        items.loadMore()
        pages[1].next([2])
        expect(items.error()).toBeUndefined()
        expect(items.items()).toEqual([1, 2])
    })

    it('should take a loader that throws for a failed load, and try it again', () => {
        let fail = true
        const items = create(() =>
            nbInfiniteItems({
                load: (): Observable<number[]> => {
                    if (fail) {
                        throw new Error('No connection')
                    }
                    return of([1, 2])
                },
                pageSize: 2
            })
        )
        expect(items.error()).toEqual(new Error('No connection'))
        expect(items.loading()).toBe(false)
        fail = false
        items.loadMore()
        expect(items.items()).toEqual([1, 2])
    })

    it('should append the app\'s own items, and reload from the first page', () => {
        const pages = new Array<number>()
        const items = create(() =>
            nbInfiniteItems({
                load: ({ page }) => {
                    pages.push(page)
                    return of([page * 10, page * 10 + 1])
                },
                pageSize: 2
            })
        )
        items.append(99)
        expect(items.items()).toEqual([0, 1, 99])
        items.loadMore()
        expect(items.items()).toEqual([0, 1, 99, 10, 11])
        items.reload()
        expect(items.items()).toEqual([0, 1])
        expect(pages).toEqual([0, 1, 0])
    })

    it('should start from a later page, and prepend the ones before it until page 0', () => {
        const pages = new Array<Subject<number[]>>()
        const items = create(() =>
            nbInfiniteItems({
                load: ({ page }): Observable<number[]> => {
                    const next = new Subject<number[]>()
                    pages[page] = next
                    return next
                },
                pageSize: 2,
                startPage: 2
            })
        )
        expect(items.firstPage()).toBe(2)
        // Not before the page it starts from is there.
        items.loadPrevious()
        expect(pages[1]).toBeUndefined()
        pages[2].next([4, 5])

        items.loadPrevious()
        expect(items.loadingPrevious()).toBe(true)
        items.loadPrevious()
        pages[1].next([2, 3])
        expect(items.items()).toEqual([2, 3, 4, 5])
        expect(items.firstPage()).toBe(1)
        expect(items.atStart()).toBe(false)

        items.loadPrevious()
        pages[0].next([0, 1])
        expect(items.items()).toEqual([0, 1, 2, 3, 4, 5])
        expect(items.atStart()).toBe(true)
        items.loadPrevious()
        expect(pages.length).toBe(3)

        items.loadMore()
        pages[3].next([6])
        expect(items.items()).toEqual([0, 1, 2, 3, 4, 5, 6])
        expect(items.done()).toBe(true)
    })
})
