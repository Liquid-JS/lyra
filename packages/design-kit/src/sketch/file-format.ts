/**
 * What the scripts read of a layer as Sketch's file format keeps it, from `sketch.export(layer, { formats: 'json' })`:
 * one call for a layer and everything in it. Sketch checks every property a script reads through the API, taking a
 * stack trace each time, so reading a symbol's measures from this is many times faster. The file format's published
 * typings predate stacks, so these are the kit's own.
 */

export interface FileColour {
    red: number
    green: number
    blue: number
    alpha: number
    swatchID?: string
}

export interface FilePaint {
    isEnabled?: boolean
    /** 0 for a colour, 1 for a gradient, 4 for an image. */
    fillType: number
    color?: FileColour
    /** A gradient's: 0 linear, 1 radial, 2 angular, with its stops. */
    gradient?: { gradientType: number, stops: Array<{ position: number, color: FileColour }> }
}

export interface FileStyle {
    fills?: FilePaint[]
    borders?: FilePaint[]
    /** Its corners' radii, where it has any: a layer without them has no `corners`. */
    corners?: { radii?: number[] }
    /** How the layer blends with what's under it: `blendMode` 0 is normal, e.g. 2 multiply. */
    contextSettings?: { blendMode?: number, opacity?: number }
    textStyle?: {
        encodedAttributes: {
            MSAttributedStringFontAttribute?: { attributes: { name: string, size: number } }
            MSAttributedStringColorAttribute?: FileColour
            MSAttributedStringTextTransformAttribute?: number
            paragraphStyle?: { minimumLineHeight?: number }
            kerning?: number
        }
    }
}

export interface FileLayer {
    _class: string
    do_objectID: string
    name: string
    isVisible: boolean
    frame: { x: number, y: number, width: number, height: number }
    /** How far it's turned, in degrees anticlockwise: CSS's `rotate` is its negative. */
    rotation?: number
    layers?: FileLayer[]
    style?: FileStyle
    /** A stack's, as `MSImmutableFlexGroupLayout`: its direction, 0 a row and 1 a column, and the gap between parts. */
    groupLayout?: { _class: string, flexDirection?: number, allGuttersGap?: number }
    flexItem?: { ignoreLayout?: boolean }
    horizontalSizing?: number
    /** How it sizes down a stack or across one, as `FlexSizing`: fixed, to its content, or to its parent. */
    verticalSizing?: number
    topPadding?: number
    rightPadding?: number
    bottomPadding?: number
    /** An instance's symbol. */
    symbolID?: string
    /** The shared style it has. */
    sharedStyleID?: string
    /** A text's content. */
    attributedString?: { string: string }
    /** A path's points, e.g. a line's two. */
    points?: unknown[]
    /** How a part of a combined shape joins the parts before it: -1 none, 0 union, 1 subtract, 2 intersect. */
    booleanOperation?: number
    /** Layer settings, by the plugin or script that wrote them. */
    userInfo?: Record<string, Record<string, unknown> | undefined>
}
