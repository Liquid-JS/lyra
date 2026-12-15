import { Component, ElementRef, PLATFORM_ID, viewChild, signal } from '@angular/core'
import { TestBed, ComponentFixture, ComponentFixtureAutoDetect } from '@angular/core/testing'
import type { MockInstance } from 'vitest'
import { NbListComponent, NbListItemComponent, NbListPageTrackerDirective } from '@liquid-js/lyr-core'

function waitForSpyCall(spy: MockInstance, checkInterval: number = 40, timeout: number = 1000): Promise<any> {
    const initialCallsCount = spy.mock.calls.length

    return new Promise<void>((resolve, reject) => {
        const timeoutId = setTimeout(() => {
            clearInterval(intervalId)
            reject()
        }, timeout)

        const intervalId = setInterval(() => {
            if (spy.mock.calls.length > initialCallsCount) {
                clearTimeout(timeoutId)
                clearInterval(intervalId)
                resolve()
            }
        }, checkInterval)
    })
}

const ITEMS_PER_PAGE: number = 10
const ITEM_HEIGHT: number = 100
const LIST_HEIGHT: number = 500
const PAGE_HEIGHT: number = ITEMS_PER_PAGE * ITEM_HEIGHT
let initialItemsCount = 100

@Component({
    template: `
    <nb-list
      nbListPageTracker
      [pageSize]="pageSize()"
      [startPage]="startPage()"
      (pageChange)="pageChanged($event)"
      [loadingPrevious]="loadingPrevious()"
      class="list"
    >
      @for (_ of items(); track $index) {
        <nb-list-item class="list-item" />
      }
    </nb-list>
  `,
    styles: [
        `
      .list {
        background: lightslategray;
        height: ${LIST_HEIGHT}px;
        padding: 0 5px;
        overflow: auto;
      }
      .list-item {
        background: lightblue;
        border: ${ITEM_HEIGHT * 0.01}px solid black;
        height: ${ITEM_HEIGHT * 0.98}px;
      }
    `
    ],
    imports: [NbListComponent, NbListItemComponent, NbListPageTrackerDirective]
})
class PagerTestComponent {
    readonly listElementRef = viewChild.required(NbListComponent, { read: ElementRef })

    get listElement(): Element {
        return this.listElementRef().nativeElement
    }

    readonly items = signal(new Array(initialItemsCount))
    readonly pageSize = signal(ITEMS_PER_PAGE)
    readonly startPage = signal(1)
    readonly loadingPrevious = signal(false)

    pageChanged(_page?: number) {}
}

let fixture: ComponentFixture<PagerTestComponent>
let testComponent: PagerTestComponent
let pageChangedSpy: MockInstance

describe('Directive: NbListPageTrackerDirective', () => {
    beforeEach(() => {
        fixture = TestBed.configureTestingModule({
            imports: [PagerTestComponent],
            providers: [{ provide: ComponentFixtureAutoDetect, useValue: true }]
        }).createComponent(PagerTestComponent)

        testComponent = fixture.componentInstance
        fixture.detectChanges()

        pageChangedSpy = vi.spyOn(testComponent, 'pageChanged').mockImplementation(() => undefined)
    })

    afterEach(async () => {
        fixture.destroy()
        await fixture.whenStable()
        fixture.nativeElement.remove()
    })

    describe('initial page', () => {
        it('should emit initial page change when list was prefilled', async () => {
            try {
                await waitForSpyCall(pageChangedSpy)
            } catch {
                expect.fail('Page change should be emmited')
            }

            expect(pageChangedSpy).toHaveBeenCalledTimes(1)
            expect(pageChangedSpy).toHaveBeenCalledWith(1)
        })

        describe('empty list', () => {
            let initialItemsCountBefore: number
            beforeAll(() => {
                initialItemsCountBefore = initialItemsCount
                initialItemsCount = 0
            })
            afterAll(() => (initialItemsCount = initialItemsCountBefore))

            it('should not emit initial page change when list is empty', async () => {
                try {
                    await waitForSpyCall(pageChangedSpy)
                    expect.fail('Page change should not be emmited')
                } catch {}

                expect(pageChangedSpy).not.toHaveBeenCalled()
            })

            it('should emit initial page change when items added to empty list', async () => {
                testComponent.items.set(new Array(initialItemsCountBefore))
                fixture.detectChanges()
                try {
                    await waitForSpyCall(pageChangedSpy)
                } catch {
                    expect.fail('Page change should be emmited')
                }

                expect(pageChangedSpy).toHaveBeenCalledTimes(1)
                expect(pageChangedSpy).toHaveBeenCalledWith(1)
            })
        })
    })

    describe('start page', () => {
        let initialItemsCountBefore: number
        beforeAll(() => {
            initialItemsCountBefore = initialItemsCount
            initialItemsCount = 0
        })
        afterAll(() => (initialItemsCount = initialItemsCountBefore))

        it('should take into account start page when calculating current page', async () => {
            const startPage = 5
            const { listElement } = testComponent

            testComponent.items.set(new Array(initialItemsCountBefore))
            testComponent.startPage.set(startPage)
            fixture.detectChanges()
            try {
                await waitForSpyCall(pageChangedSpy)
            } catch {
                expect.fail('pageChanged should be called after adding new items to empty list')
            }
            expect(pageChangedSpy).toHaveBeenCalledTimes(1)
            expect(pageChangedSpy).toHaveBeenCalledWith(startPage)

            const numberOfPagesToScroll = [1, 5]
            let timesPageShouldBeChanged = 1
            for (const nPagesToScroll of numberOfPagesToScroll) {
                listElement.scrollTop = PAGE_HEIGHT * nPagesToScroll
                try {
                    await waitForSpyCall(pageChangedSpy)
                    timesPageShouldBeChanged++
                } catch {
                    expect.fail(`pageChanged should be called after scrolling ${startPage + nPagesToScroll} pages down`)
                }

                expect(pageChangedSpy).toHaveBeenCalledTimes(timesPageShouldBeChanged)
                expect(pageChangedSpy).toHaveBeenCalledWith(startPage + nPagesToScroll)
            }
        })
    })

    describe('loading item', () => {
        it('should not count the list\'s loading item', async () => {
            await waitForSpyCall(pageChangedSpy)
            pageChangedSpy.mockClear()
            testComponent.loadingPrevious.set(true)
            fixture.detectChanges()
            const { listElement } = testComponent
            const spinnerHeight = listElement.firstElementChild?.getBoundingClientRect().height ?? 0
            // Items 17 to 21 in view: three of the second page, two of the third.
            listElement.scrollTop = 17 * ITEM_HEIGHT + spinnerHeight
            await waitForSpyCall(pageChangedSpy)
            expect(pageChangedSpy).toHaveBeenLastCalledWith(2)
        })
    })

    describe('page change', () => {
        beforeEach(async () => {
            try {
                await waitForSpyCall(pageChangedSpy)
            } catch {
                throw new Error('No initial page call')
            }
            // 'pageChanged' will be called once after list initialization, since list has items.
            // Reset to start counting from zero calls.
            pageChangedSpy.mockClear()
        })

        it('should not emit page change when scrolling within current page', async () => {
            const { listElement } = testComponent
            const positionBeforePageTwo = PAGE_HEIGHT - LIST_HEIGHT
            listElement.scrollTop = positionBeforePageTwo
            try {
                await waitForSpyCall(pageChangedSpy)
            } catch {
                /* Expecting to throw because 'pageChanged' shouldn't be called since page wasn't changed. */
            }

            expect(pageChangedSpy).not.toHaveBeenCalled()
        })

        it('should emit page change when scrolling to another pages', async () => {
            const { listElement } = testComponent

            const startPage = 1
            let timesPageShouldBeChanged = 0
            const lastPage = initialItemsCount / ITEMS_PER_PAGE - 1
            const numbersOfPagesToScroll = [1, 2, lastPage, 0]

            for (const pagesToScroll of numbersOfPagesToScroll) {
                listElement.scrollTop = PAGE_HEIGHT * pagesToScroll
                try {
                    await waitForSpyCall(pageChangedSpy)
                    timesPageShouldBeChanged++
                } catch {
                    expect.fail(`pageChanged should be called after scrolling to ${startPage + pagesToScroll} page`)
                }

                expect(pageChangedSpy).toHaveBeenCalledTimes(timesPageShouldBeChanged)
                expect(pageChangedSpy).toHaveBeenCalledWith(startPage + pagesToScroll)
            }
        })
    })
})

describe('Directive: NbListPageTrackerDirective on a server', () => {
    afterEach(() => vi.unstubAllGlobals())

    it('should render without an IntersectionObserver, e.g. when prerendering', () => {
        vi.stubGlobal('IntersectionObserver', undefined)
        const server = TestBed.configureTestingModule({
            imports: [PagerTestComponent],
            providers: [{ provide: PLATFORM_ID, useValue: 'server' }]
        }).createComponent(PagerTestComponent)
        server.detectChanges()

        expect(server.nativeElement.querySelectorAll('nb-list-item').length).toBeGreaterThan(0)
        server.destroy()
    })
})
