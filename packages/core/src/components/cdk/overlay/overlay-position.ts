import { ElementRef, inject, Service } from '@angular/core'
import { FlexibleConnectedPositionStrategyOrigin, GlobalPositionStrategy } from '@angular/cdk/overlay'

import { map } from 'rxjs/operators'
import { Observable } from 'rxjs'

import { NbOverlayContainerAdapter } from '../adapter/overlay-container-adapter'
import { NbOverlayPositionBuilder } from '../adapter/adapted-overlay'
import { NbViewportRulerAdapter } from '../adapter/viewport-ruler-adapter'
import { NB_DOCUMENT } from '../../../theme.options'
import { NbPlatform } from '../platform/platform-service'
import { NbLayoutDirection } from '../../../services/direction.service'
import { NbGlobalLogicalPosition } from './position-helper'
import {
    NbConnectedOverlayPositionChange,
    NbConnectedPosition,
    NbConnectionPositionPair,
    NbFlexibleConnectedPositionStrategy,
    NbOverlayRef,
    NbPositionStrategy
} from './mapping'

export type NbAdjustmentValues = 'noop' | 'clockwise' | 'counterclockwise' | 'vertical' | 'horizontal'
export enum NbAdjustment {
    NOOP = 'noop',
    CLOCKWISE = 'clockwise',
    COUNTERCLOCKWISE = 'counterclockwise',
    VERTICAL = 'vertical',
    HORIZONTAL = 'horizontal'
}

export type NbPositionValues =
    | 'top'
    | 'bottom'
    | 'left'
    | 'right'
    | 'start'
    | 'end'
    | 'top-end'
    | 'top-start'
    | 'bottom-end'
    | 'bottom-start'
    | 'end-top'
    | 'end-bottom'
    | 'start-top'
    | 'start-bottom'
export enum NbPosition {
    TOP = 'top',
    BOTTOM = 'bottom',
    LEFT = 'left',
    RIGHT = 'right',
    START = 'start',
    END = 'end',
    TOP_END = 'top-end',
    TOP_START = 'top-start',
    BOTTOM_END = 'bottom-end',
    BOTTOM_START = 'bottom-start',
    END_TOP = 'end-top',
    END_BOTTOM = 'end-bottom',
    START_TOP = 'start-top',
    START_BOTTOM = 'start-bottom'
}

/** The connected position for each position, at the given offset from the host. */
type NbPositionGrid = Record<NbPosition, (offset: number) => NbConnectedPosition>

const POSITIONS: NbPositionGrid = {
    [NbPosition.RIGHT]: (offset: number) => ({ originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: offset }),
    [NbPosition.BOTTOM]: (offset: number) => ({ originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: offset }),
    [NbPosition.LEFT]: (offset: number) => ({ originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -offset }),
    [NbPosition.TOP]: (offset: number) => ({ originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -offset }),
    [NbPosition.START](offset: number) {
        return this[NbPosition.LEFT](offset)
    },
    [NbPosition.END](offset: number) {
        return this[NbPosition.RIGHT](offset)
    },
    [NbPosition.END_BOTTOM]: (offset: number) => ({ originX: 'end', originY: 'bottom', overlayX: 'start', overlayY: 'bottom', offsetX: offset }),
    [NbPosition.END_TOP]: (offset: number) => ({ originX: 'end', originY: 'top', overlayX: 'start', overlayY: 'top', offsetX: offset }),
    [NbPosition.BOTTOM_END]: (offset: number) => ({ originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: offset }),
    [NbPosition.BOTTOM_START]: (offset: number) => ({ originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: offset }),
    [NbPosition.START_BOTTOM]: (offset: number) => ({ originX: 'start', originY: 'bottom', overlayX: 'end', overlayY: 'bottom', offsetX: -offset }),
    [NbPosition.START_TOP]: (offset: number) => ({ originX: 'start', originY: 'top', overlayX: 'end', overlayY: 'top', offsetX: -offset }),
    [NbPosition.TOP_END]: (offset: number) => ({ originX: 'end', originY: 'top', overlayX: 'end', overlayY: 'bottom', offsetY: -offset }),
    [NbPosition.TOP_START]: (offset: number) => ({ originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -offset })
}

const RTL_PHYSICAL_POSITIONS: NbPositionGrid = {
    ...POSITIONS,
    [NbPosition.RIGHT]: (offset: number) => ({ originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: offset }),
    [NbPosition.LEFT]: (offset: number) => ({ originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: -offset }),
    [NbPosition.START](offset: number) {
        return this[NbPosition.RIGHT](offset)
    },
    [NbPosition.END](offset: number) {
        return this[NbPosition.LEFT](offset)
    }
}

const COUNTER_CLOCKWISE_POSITIONS = [
    NbPosition.TOP,
    NbPosition.TOP_START,
    NbPosition.TOP_END,
    NbPosition.START,
    NbPosition.START_BOTTOM,
    NbPosition.START_TOP,
    NbPosition.BOTTOM,
    NbPosition.BOTTOM_END,
    NbPosition.BOTTOM_START,
    NbPosition.END,
    NbPosition.END_TOP,
    NbPosition.END_BOTTOM
]
const CLOCKWISE_POSITIONS = [
    NbPosition.TOP,
    NbPosition.TOP_END,
    NbPosition.TOP_START,
    NbPosition.END,
    NbPosition.END_BOTTOM,
    NbPosition.END_TOP,
    NbPosition.BOTTOM,
    NbPosition.BOTTOM_START,
    NbPosition.BOTTOM_END,
    NbPosition.START,
    NbPosition.START_TOP,
    NbPosition.START_BOTTOM
]
const VERTICAL_POSITIONS = [NbPosition.BOTTOM, NbPosition.TOP]
const HORIZONTAL_POSITIONS = [NbPosition.START, NbPosition.END]

// A corner's mirror image above or below the host's middle, for the `vertical` adjustment: it keeps the side the
// overlay lines up with.
const VERTICAL_MIRRORS: Partial<Record<NbPosition, NbPosition>> = {
    [NbPosition.TOP_START]: NbPosition.BOTTOM_START,
    [NbPosition.TOP_END]: NbPosition.BOTTOM_END,
    [NbPosition.BOTTOM_START]: NbPosition.TOP_START,
    [NbPosition.BOTTOM_END]: NbPosition.TOP_END,
    [NbPosition.START_TOP]: NbPosition.START_BOTTOM,
    [NbPosition.START_BOTTOM]: NbPosition.START_TOP,
    [NbPosition.END_TOP]: NbPosition.END_BOTTOM,
    [NbPosition.END_BOTTOM]: NbPosition.END_TOP
}
// The corners above and below the host, which `vertical` keeps an overlay to.
const VERTICAL_CORNERS = [NbPosition.TOP_START, NbPosition.TOP_END, NbPosition.BOTTOM_START, NbPosition.BOTTOM_END]
// A side above or below the host, for the `vertical` adjustment: its middle and corners, then the other side's.
const VERTICAL_SIDE_POSITIONS: Partial<Record<NbPosition, NbPosition[]>> = {
    [NbPosition.BOTTOM]: [
        NbPosition.BOTTOM,
        NbPosition.BOTTOM_START,
        NbPosition.BOTTOM_END,
        NbPosition.TOP,
        NbPosition.TOP_START,
        NbPosition.TOP_END
    ],
    [NbPosition.TOP]: [
        NbPosition.TOP,
        NbPosition.TOP_START,
        NbPosition.TOP_END,
        NbPosition.BOTTOM,
        NbPosition.BOTTOM_START,
        NbPosition.BOTTOM_END
    ]
}
// A corner's mirror image at the host's other side, for the `horizontal` adjustment.
const HORIZONTAL_MIRRORS: Partial<Record<NbPosition, NbPosition>> = {
    [NbPosition.TOP_START]: NbPosition.TOP_END,
    [NbPosition.TOP_END]: NbPosition.TOP_START,
    [NbPosition.BOTTOM_START]: NbPosition.BOTTOM_END,
    [NbPosition.BOTTOM_END]: NbPosition.BOTTOM_START,
    [NbPosition.START_TOP]: NbPosition.END_TOP,
    [NbPosition.END_TOP]: NbPosition.START_TOP,
    [NbPosition.START_BOTTOM]: NbPosition.END_BOTTOM,
    [NbPosition.END_BOTTOM]: NbPosition.START_BOTTOM
}

function comparePositions(p1: NbConnectedPosition, p2: NbConnectedPosition): boolean {
    return (
        p1.originX === p2.originX && p1.originY === p2.originY && p1.overlayX === p2.overlayX && p1.overlayY === p2.overlayY
    )
}

/**
 * A connected position strategy with Lyra's named positions: the overlay takes `position`, or with an `adjustment`
 * the first of the positions it tries, in order, that fits. `positionChange` tells which one was applied.
 *
 * `left` and `right` are physical; `start` and `end` and the adjustments follow the layout `direction`. A corner names
 * the side of the host the overlay opens on, then the edge it lines up with, as Floating UI and CSS anchor positioning
 * do: `bottom-start` is below the host, lined up with its start, and `end-top` past its end, lined up with its top.
 * The `vertical` and `horizontal` adjustments try a corner's mirror image next, e.g. `top-start` or `bottom-end` for
 * `bottom-start`; `vertical` keeps the overlay above or below the host, trying the other edge, and a side's corners,
 * before it gives up.
 */
export class NbAdjustableConnectedPositionStrategy
    extends NbFlexibleConnectedPositionStrategy
    implements NbPositionStrategy {
    protected _position = NbPosition.TOP
    protected _offset = 15
    protected _adjustment = NbAdjustment.NOOP
    protected _direction?: NbLayoutDirection

    protected appliedPositions = new Array<{ key: NbPosition, connectedPosition: NbConnectedPosition }>()

    // Set while the base class constructs, which calls setOrigin(); a declared field isn't reset after it.
    protected declare originElementValue?: Element

    /** The element the overlay is placed against, when it's an element rather than a point. */
    get originElement(): Element | undefined {
        return this.originElementValue
    }

    override setOrigin(origin: FlexibleConnectedPositionStrategyOrigin): this {
    // An ElementRef, or an object like one.
        const element: unknown = typeof origin === 'object' && 'nativeElement' in origin ? origin.nativeElement : origin
        this.originElementValue = typeof Element !== 'undefined' && element instanceof Element ? element : undefined
        return super.setOrigin(origin)
    }

    readonly positionChange: Observable<NbPosition> = this.positionChanges.pipe(
        map((positionChange: NbConnectedOverlayPositionChange) => positionChange.connectionPair),
        map((connectionPair: NbConnectionPositionPair) => {
            const applied = this.appliedPositions.find(({ connectedPosition }) => comparePositions(connectedPosition, connectionPair))
            if (!applied) {
                throw new Error('NbAdjustableConnectedPositionStrategy: the overlay moved to a position it wasn\'t given.')
            }
            return applied.key
        })
    )

    // The overlay attached and not placed yet.
    protected unplaced?: HTMLElement

    override attach(overlayRef: NbOverlayRef) {
    // Before super.attach(), which throws without positions.
        this.applyPositions()
        super.attach(overlayRef)
        // Until it's placed, after the next render, the overlay fills the window from its corner, and a frame drawn in
        // between would move it from there: a layout shift.
        this.unplaced = overlayRef.hostElement
        this.unplaced.style.visibility = 'hidden'
    }

    direction(direction: NbLayoutDirection): this {
        this._direction = direction
        return this
    }

    override apply() {
        this.applyPositions()
        // Shown before it's placed, in the same task, since what it holds may take focus as it's placed.
        this.unplaced?.style.removeProperty('visibility')
        this.unplaced = undefined
        super.apply()
    }

    position(position: NbPosition): this {
        this._position = position
        return this
    }

    adjustment(adjustment: NbAdjustment): this {
        this._adjustment = adjustment
        return this
    }

    offset(offset: number): this {
        this._offset = offset
        return this
    }

    protected applyPositions() {
        const positions: NbPosition[] = this.createPositions()
        this.persistChosenPositions(positions)
        this.withPositions(this.appliedPositions.map(({ connectedPosition }) => connectedPosition))
    }

    protected createPositions(): NbPosition[] {
        switch (this._adjustment) {
            case NbAdjustment.NOOP:
                return [this._position]
            case NbAdjustment.CLOCKWISE:
                return this.reorderPreferredPositions(CLOCKWISE_POSITIONS)
            case NbAdjustment.COUNTERCLOCKWISE:
                return this.reorderPreferredPositions(COUNTER_CLOCKWISE_POSITIONS)
            case NbAdjustment.HORIZONTAL:
                return this.mirroredPositions(HORIZONTAL_MIRRORS) ?? this.reorderPreferredPositions(HORIZONTAL_POSITIONS)
            case NbAdjustment.VERTICAL:
                return this.verticalPositions()
                    ?? this.mirroredPositions(VERTICAL_MIRRORS)
                    ?? this.reorderPreferredPositions(VERTICAL_POSITIONS)
        }
    }

    /**
     * For `vertical`, above or below the host only, never beside it: a position on its top or bottom, then the same on
     * the other side, e.g. `bottom-end` then `top-end`, so a corner keeps the edge it lines up with; then, for an
     * overlay that doesn't fit lined up that way, the other edge (`bottom-start`, `top-start`). A side tries its corners
     * before the other side, e.g. `bottom`, `bottom-start`, `bottom-end`, then `top`..., so it stays below where it fits
     * there lined up with an edge. Undefined for a position beside the host.
     */
    protected verticalPositions(): NbPosition[] | undefined {
        const position = this._position
        const side = VERTICAL_SIDE_POSITIONS[position]
        if (side) {
            return side
        }
        const mirror = VERTICAL_MIRRORS[position]
        const other = HORIZONTAL_MIRRORS[position]
        if (!VERTICAL_CORNERS.includes(position) || !mirror || !other) {
            return undefined
        }
        const otherMirror = VERTICAL_MIRRORS[other]
        return otherMirror && [position, mirror, other, otherMirror]
    }

    // A corner, then its mirror image; a side has none.
    protected mirroredPositions(mirrors: Partial<Record<NbPosition, NbPosition>>): NbPosition[] | undefined {
        const mirror = mirrors[this._position]
        return mirror && [this._position, mirror]
    }

    protected mapToLogicalPosition(position: NbPosition): NbPosition {
        if (position === NbPosition.LEFT) {
            return this._direction === NbLayoutDirection.LTR ? NbPosition.START : NbPosition.END
        }
        if (position === NbPosition.RIGHT) {
            return this._direction === NbLayoutDirection.LTR ? NbPosition.END : NbPosition.START
        }
        return position
    }

    protected persistChosenPositions(positions: NbPosition[]) {
        const positionGrid = this._direction === NbLayoutDirection.RTL ? RTL_PHYSICAL_POSITIONS : POSITIONS

        this.appliedPositions = positions.map((position) => ({
            key: position,
            connectedPosition: positionGrid[position](this._offset)
        }))
    }

    protected reorderPreferredPositions(positions: NbPosition[]): NbPosition[] {
    // Physical positions should be mapped to logical as adjustments use logical positions.
        const startPosition = this.mapToLogicalPosition(this._position)
        const startPositionIndex = positions.indexOf(startPosition)
        const firstPart = positions.slice(startPositionIndex)
        const secondPart = positions.slice(0, startPositionIndex)
        return firstPart.concat(secondPart)
    }
}

/**
 * Places the overlay at a point, e.g. where the pointer opened a context menu: below it and towards the end, or where
 * that doesn't fit, above it, towards the start, or both, as a desktop's context menus do.
 */
export class NbPointPositionStrategy extends NbAdjustableConnectedPositionStrategy {
    protected override createPositions(): NbPosition[] {
        return [NbPosition.BOTTOM_START, NbPosition.TOP_START, NbPosition.BOTTOM_END, NbPosition.TOP_END]
    }
}

export class NbGlobalPositionStrategy extends GlobalPositionStrategy {
    // `start()` and `end()`, not `left()` and `right()`, which are physical: the overlay resolves them for its direction.
    position(position: NbGlobalLogicalPosition): this {
        switch (position) {
            case NbGlobalLogicalPosition.TOP_START:
                return this.top().start()

            case NbGlobalLogicalPosition.TOP_END:
                return this.top().end()

            case NbGlobalLogicalPosition.BOTTOM_START:
                return this.bottom().start()

            case NbGlobalLogicalPosition.BOTTOM_END:
                return this.bottom().end()

            case NbGlobalLogicalPosition.TOP_CENTER:
                return this.top().centerHorizontally()

            case NbGlobalLogicalPosition.BOTTOM_CENTER:
                return this.bottom().centerHorizontally()
        }
    }
}

@Service()
export class NbPositionBuilderService {
    protected readonly document = inject(NB_DOCUMENT)
    protected readonly viewportRuler = inject(NbViewportRulerAdapter)
    protected readonly platform = inject(NbPlatform)
    protected readonly positionBuilder = inject(NbOverlayPositionBuilder)
    protected readonly overlayContainer = inject(NbOverlayContainerAdapter)

    global(): NbGlobalPositionStrategy {
        return new NbGlobalPositionStrategy()
    }

    connectedTo(elementRef: ElementRef): NbAdjustableConnectedPositionStrategy {
        return new NbAdjustableConnectedPositionStrategy(
            elementRef,
            this.viewportRuler,
            this.document,
            this.platform,
            this.overlayContainer
        )
            .withFlexibleDimensions(false)
            .withPush(false)
    }

    /**
     * Places the overlay at a point in the viewport, e.g. the pointer's, beside it where it fits, and moved into the
     * viewport where it fits on no side, e.g. a menu at a finger in the middle of a phone's screen.
     */
    atPoint(point: { x: number, y: number }): NbPointPositionStrategy {
        return new NbPointPositionStrategy(point, this.viewportRuler, this.document, this.platform, this.overlayContainer)
            .withFlexibleDimensions(false)
            .withPush(true)
            .position(NbPosition.BOTTOM_START)
            .offset(0)
    }
}
