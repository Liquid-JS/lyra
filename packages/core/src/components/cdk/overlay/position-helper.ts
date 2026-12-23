import { inject, Service } from '@angular/core'

import { NbLayoutDirectionService } from '../../../services/direction.service'

/** A place on the screen by the layout's direction: its start is on the left in LTR, on the right in RTL. */
export enum NbGlobalLogicalPosition {
    TOP_START = 'top-start',
    TOP_END = 'top-end',
    BOTTOM_START = 'bottom-start',
    BOTTOM_END = 'bottom-end',
    /** Centred at the top, the same in either direction, as `NbGlobalPhysicalPosition.TOP_CENTER`. */
    TOP_CENTER = 'top-center',
    /** Centred at the bottom, the same in either direction, as `NbGlobalPhysicalPosition.BOTTOM_CENTER`. */
    BOTTOM_CENTER = 'bottom-center'
}

/** A place on the screen by its sides, whatever the layout's direction. */
export enum NbGlobalPhysicalPosition {
    TOP_RIGHT = 'top-right',
    TOP_LEFT = 'top-left',
    BOTTOM_RIGHT = 'bottom-right',
    BOTTOM_LEFT = 'bottom-left',
    /** Centred at the top, as `NbGlobalLogicalPosition.TOP_CENTER`. */
    TOP_CENTER = 'top-center',
    /** Centred at the bottom, as `NbGlobalLogicalPosition.BOTTOM_CENTER`. */
    BOTTOM_CENTER = 'bottom-center'
}

/** A place on the screen: a member of either enum, or its value, e.g. `'bottom-end'`. */
export type NbGlobalPosition =
    | NbGlobalPhysicalPosition
    | NbGlobalLogicalPosition
    | `${NbGlobalPhysicalPosition}`
    | `${NbGlobalLogicalPosition}`

@Service()
export class NbPositionHelper {
    protected readonly layoutDirection = inject(NbLayoutDirectionService)

    toLogicalPosition(position: NbGlobalPosition): NbGlobalLogicalPosition {
        if (Object.values(NbGlobalLogicalPosition).includes(position as NbGlobalLogicalPosition)) {
            return position as NbGlobalLogicalPosition
        }

        if (this.layoutDirection.isLtr()) {
            return this.toLogicalPositionWhenLtr(position as NbGlobalPhysicalPosition)
        } else {
            return this.toLogicalPositionWhenRtl(position as NbGlobalPhysicalPosition)
        }
    }

    toPhysicalPosition(position: NbGlobalPosition): NbGlobalPhysicalPosition {
        if (Object.values(NbGlobalPhysicalPosition).includes(position as NbGlobalPhysicalPosition)) {
            return position as NbGlobalPhysicalPosition
        }

        if (this.layoutDirection.isLtr()) {
            return this.toPhysicalPositionWhenLtr(position as NbGlobalLogicalPosition)
        } else {
            return this.toPhysicalPositionWhenRtl(position as NbGlobalLogicalPosition)
        }
    }

    isTopPosition(position: NbGlobalPosition) {
        const logicalPosition = this.toLogicalPosition(position)

        return (
            logicalPosition === NbGlobalLogicalPosition.TOP_END ||
            logicalPosition === NbGlobalLogicalPosition.TOP_START ||
            logicalPosition === NbGlobalLogicalPosition.TOP_CENTER
        )
    }

    /** Whether the position is centred at the top or the bottom, rather than at a corner. */
    isCenterPosition(position: NbGlobalPosition) {
        const logicalPosition = this.toLogicalPosition(position)

        return logicalPosition === NbGlobalLogicalPosition.TOP_CENTER || logicalPosition === NbGlobalLogicalPosition.BOTTOM_CENTER
    }

    isRightPosition(position: NbGlobalPosition) {
        const physicalPosition = this.toPhysicalPosition(position)

        return (
            physicalPosition === NbGlobalPhysicalPosition.TOP_RIGHT ||
            physicalPosition === NbGlobalPhysicalPosition.BOTTOM_RIGHT
        )
    }

    protected toLogicalPositionWhenLtr(position: NbGlobalPhysicalPosition): NbGlobalLogicalPosition {
        switch (position) {
            case NbGlobalPhysicalPosition.TOP_RIGHT:
                return NbGlobalLogicalPosition.TOP_END
            case NbGlobalPhysicalPosition.TOP_LEFT:
                return NbGlobalLogicalPosition.TOP_START
            case NbGlobalPhysicalPosition.BOTTOM_RIGHT:
                return NbGlobalLogicalPosition.BOTTOM_END
            case NbGlobalPhysicalPosition.BOTTOM_LEFT:
                return NbGlobalLogicalPosition.BOTTOM_START
            case NbGlobalPhysicalPosition.TOP_CENTER:
                return NbGlobalLogicalPosition.TOP_CENTER
            case NbGlobalPhysicalPosition.BOTTOM_CENTER:
                return NbGlobalLogicalPosition.BOTTOM_CENTER
        }
    }

    protected toLogicalPositionWhenRtl(position: NbGlobalPhysicalPosition): NbGlobalLogicalPosition {
        switch (position) {
            case NbGlobalPhysicalPosition.TOP_RIGHT:
                return NbGlobalLogicalPosition.TOP_START
            case NbGlobalPhysicalPosition.TOP_LEFT:
                return NbGlobalLogicalPosition.TOP_END
            case NbGlobalPhysicalPosition.BOTTOM_RIGHT:
                return NbGlobalLogicalPosition.BOTTOM_START
            case NbGlobalPhysicalPosition.BOTTOM_LEFT:
                return NbGlobalLogicalPosition.BOTTOM_END
            case NbGlobalPhysicalPosition.TOP_CENTER:
                return NbGlobalLogicalPosition.TOP_CENTER
            case NbGlobalPhysicalPosition.BOTTOM_CENTER:
                return NbGlobalLogicalPosition.BOTTOM_CENTER
        }
    }

    protected toPhysicalPositionWhenLtr(position: NbGlobalLogicalPosition): NbGlobalPhysicalPosition {
        switch (position) {
            case NbGlobalLogicalPosition.TOP_START:
                return NbGlobalPhysicalPosition.TOP_LEFT
            case NbGlobalLogicalPosition.TOP_END:
                return NbGlobalPhysicalPosition.TOP_RIGHT
            case NbGlobalLogicalPosition.BOTTOM_START:
                return NbGlobalPhysicalPosition.BOTTOM_LEFT
            case NbGlobalLogicalPosition.BOTTOM_END:
                return NbGlobalPhysicalPosition.BOTTOM_RIGHT
            case NbGlobalLogicalPosition.TOP_CENTER:
                return NbGlobalPhysicalPosition.TOP_CENTER
            case NbGlobalLogicalPosition.BOTTOM_CENTER:
                return NbGlobalPhysicalPosition.BOTTOM_CENTER
        }
    }

    protected toPhysicalPositionWhenRtl(position: NbGlobalLogicalPosition): NbGlobalPhysicalPosition {
        switch (position) {
            case NbGlobalLogicalPosition.TOP_START:
                return NbGlobalPhysicalPosition.TOP_RIGHT
            case NbGlobalLogicalPosition.TOP_END:
                return NbGlobalPhysicalPosition.TOP_LEFT
            case NbGlobalLogicalPosition.BOTTOM_START:
                return NbGlobalPhysicalPosition.BOTTOM_RIGHT
            case NbGlobalLogicalPosition.BOTTOM_END:
                return NbGlobalPhysicalPosition.BOTTOM_LEFT
            case NbGlobalLogicalPosition.TOP_CENTER:
                return NbGlobalPhysicalPosition.TOP_CENTER
            case NbGlobalLogicalPosition.BOTTOM_CENTER:
                return NbGlobalPhysicalPosition.BOTTOM_CENTER
        }
    }
}
