/**
 * The parts of Sketch's JavaScript API (https://developer.sketch.com/reference/api/) the kit's scripts use, as Sketch
 * 2025 has them. No maintained typings cover stacks, swatches or flex sizing, so these are the kit's own: checked
 * against the API's behaviour in Sketch, with what the reference doesn't say noted where it matters.
 */

/** The global the scripts run in: Sketch's JavaScriptCore, with CommonJS modules and timers. */
declare function require(id: string): unknown
declare function setTimeout(callback: () => void, delay?: number): unknown
declare const console: { log(...values: unknown[]): void }

declare module 'sketch' {
    export interface Rectangle {
        x: number
        y: number
        width: number
        height: number
    }

    /** A colour as `#rrggbbaa`, the way Sketch gives and takes it. */
    export type Colour = string

    export interface Swatch {
        readonly id: string
        name: string
        color: Colour
        getLibrary(): Library | null
        /** Takes its library's colour; the layers that use it keep theirs until they're given it again. */
        syncWithLibrary(): boolean
    }

    export interface Library {
        readonly id: string
        readonly name: string
        /** Whether it's on in Sketch's settings: an app's library may be added and off. */
        readonly enabled: boolean
        /** Where it comes from: `Internal`, Sketch's own, `LocalUser`, a file on the Mac, or one of the `Remote…` kinds. */
        readonly libraryType: string
        getImportableSymbolReferencesForDocument(document: Document): Array<{ readonly name: string, import(): SymbolMaster }>
        getImportableLayerStyleReferencesForDocument(document: Document): Array<{ readonly name: string, import(): SharedStyle }>
        getImportableTextStyleReferencesForDocument(document: Document): Array<{ readonly name: string, import(): SharedStyle }>
        getImportableSwatchReferencesForDocument(document: Document): Array<{ readonly name: string, import(): Swatch }>
        /** The library's document, as Sketch has read it, e.g. to compare a copy of its style with its own. */
        getDocument(): Document
    }

    export interface GradientStop {
        position: number
        color: Colour
        swatch?: Swatch
    }

    export interface Gradient {
        gradientType: string
        from: { x: number, y: number }
        to: { x: number, y: number }
        stops: GradientStop[]
    }

    export interface Fill {
        /** `Color`, `Gradient` or `Pattern`, an image. */
        fillType: string
        enabled?: boolean
        color?: Colour
        gradient?: Gradient
        swatch?: Swatch
        /** An image fill's image and how it covers the layer: `Tile`, `Fill`, `Stretch` or `Fit`. */
        pattern?: { patternType: string, image: FillImage | { base64: string } | null }
    }

    /** An image fill's picture, as the API gives it: an ID that's the same wherever the picture is used. */
    export interface FillImage {
        id: string
    }

    export interface Border extends Fill {
        thickness?: number
        position?: string
    }

    export interface Shadow {
        color: Colour
        x: number
        y: number
        blur: number
        spread: number
        enabled?: boolean
        swatch?: Swatch
    }

    export interface Blur {
        /** `Gaussian`, `Motion`, `Zoom`, `Background` or `Glass`. */
        blurType?: string
        radius?: number
        enabled?: boolean
    }

    export interface Style {
        fills: Fill[]
        borders: Border[]
        borderOptions: { dashPattern: number[] }
        shadows: Shadow[]
        innerShadows: Shadow[]
        opacity: number
        /** How the layer blends with what's under it, e.g. `Normal` or `Multiply`. */
        blendingMode?: string
        /** Its blurs, e.g. a background blur: Sketch's API takes several, and `blur` does nothing. */
        blurs?: Blur[]
        /** Its one blur, as Sketch's API had it before `blurs`. */
        blur?: { enabled: boolean }
        corners: { radii: number[] }
        /** An icon's colour: a colour variable, or a colour. */
        tint?: { swatch: Swatch } | { color: Colour }
        fontFamily: string
        fontSize: number
        /** Sketch's weight index: 5 is regular, 9 bold. */
        fontWeight: number
        lineHeight: number | null
        kerning: number | null
        textTransform: 'none' | 'uppercase' | 'lowercase'
        alignment: string
        verticalAlignment: string
        textColor: Colour
        textSwatch?: Swatch
        syncWithSharedStyle(shared: SharedStyle): void
        /** Whether the layer's style differs from its shared style's, e.g. a text style with its size overridden. */
        isOutOfSyncWithSharedStyle(shared: SharedStyle): boolean
    }

    export interface SharedStyle {
        readonly id: string
        name: string
        /** A copy of the style: set it again to change the shared style. */
        style: Style
        getLibrary(): Library | null
        getAllInstancesLayers(): Layer[]
        /**
         * Updates a library's style from its library, in the document whose window is Sketch's main one; throws
         * where there's none, e.g. while Sketch is behind another app.
         */
        syncWithLibrary(): boolean
    }

    export interface StackLayout {
        direction: number
        alignItems: number
        justifyContent: number
        /** A number where it's the same all round. */
        padding: number | { top: number, right: number, bottom: number, left: number }
        gap: number
        /** Which of its layers is drawn on top where they overlap: the first's, by default, or the last's. */
        stackingOrder: number
        /** Lays out the stack, by processing the document's pending changes: the whole document's, not this stack's. */
        apply(): void
    }

    export interface StackLayoutInit {
        direction: number
        alignItems?: number
        justifyContent?: number
        padding?: number | { top: number, right: number, bottom: number, left: number }
        gap?: number
        stackingOrder?: number
    }

    export type LayerType = 'Page' | 'Artboard' | 'SymbolMaster' | 'SymbolInstance' | 'Group' | 'Text' | 'ShapePath' | 'Shape' | 'Image' | 'HotSpot' | 'Slice'

    export interface Layer {
        readonly id: string
        readonly type: LayerType
        name: string
        parent: Group | Page
        index: number
        frame: Rectangle
        hidden: boolean
        style: Style
        sharedStyle: SharedStyle | null
        transform: { rotation: number }
        horizontalSizing: number
        verticalSizing: number
        ignoresStackLayout: boolean
        horizontalPins: number
        verticalPins: number
        /** Only on a group, frame or symbol with a stack. */
        stackLayout?: StackLayout
        remove(): void
        moveToBack(): void
        /** A copy beside it, with layers and a symbol's ID of its own; a library's symbol's copy is the document's. */
        duplicate(): Layer
    }

    export interface Group extends Layer {
        layers: Layer[]
        clipsContents: boolean
        /** A frame, which keeps its size, rather than a group, which fits what's in it. */
        readonly isFrame: boolean
        /** A graphic, a frame whose layers scale with it. */
        readonly isGraphicFrame: boolean
        /** Fits the group to its layers, which keep where they are on the page. */
        adjustToFit(): void
    }

    export interface Page {
        readonly id: string
        readonly type: 'Page'
        name: string
        layers: Layer[]
        parent: Document
    }

    export interface Background {
        enabled: boolean
        includedInExport?: boolean
        color?: Colour
    }

    export interface Artboard extends Group {
        background: Background
    }

    export interface Override {
        readonly path: string
        readonly property: string
        readonly affectedLayer: Layer
        readonly isDefault: boolean
        value: unknown
        swatchValue?: Swatch
        editable: boolean
    }

    export interface SymbolMaster extends Artboard {
        readonly symbolId: string
        readonly overrides: Override[]
        createNewInstance(): SymbolInstance
        getLibrary(): Library | null
        /** Updates a library's symbol from its library. */
        syncWithLibrary(): boolean
    }

    export interface SymbolInstance extends Layer {
        /** Set it to swap the instance's symbol: Sketch keeps its overrides on layers the new symbol has by name. */
        symbolId: string
        readonly master: SymbolMaster | undefined
        readonly overrides: Override[]
        /** Sizes the instance to its symbol's content again, as Sketch does when it changes. */
        resizeWithSmartLayout(): void
    }

    export interface Text extends Layer {
        text: string
        fixedWidth: boolean
        adjustToFit(): void
    }

    export interface Document {
        readonly id: string
        /** The file's path, URL-encoded, e.g. spaces as `%20`; none before it's saved. */
        readonly path: string | undefined
        pages: Page[]
        selectedPage: Page
        selectedLayers: { layers: Layer[] }
        swatches: Swatch[]
        sharedLayerStyles: SharedStyle[]
        sharedTextStyles: SharedStyle[]
        getSymbols(): SymbolMaster[]
        getSharedLayerStyleWithID(id: unknown): SharedStyle | undefined
        getSharedTextStyleWithID(id: unknown): SharedStyle | undefined
        getSymbolMasterWithID(id: string): SymbolMaster | undefined
        getLayerWithID(id: string): Layer | undefined
        /** Lays out what changed: stacks, and instances of changed symbols. */
        processPendingChanges(): void
        /** Saves it where it is; the callback has the error, if it failed. */
        save(callback?: (error: unknown) => void): void
        close(): void
    }

    interface Parented {
        parent?: Group | Page | Document
        name?: string
        frame?: Rectangle
    }

    export function getDocuments(): Document[]
    /** The app's libraries, each named after its document's file. */
    export function getLibraries(): Library[]
    /** The libraries, e.g. one a document at a path is: added to the app's if it isn't yet. */
    export const Library: { getLibraryForDocumentAtPath(path: string): Library }
    export function getSelectedDocument(): Document | undefined
    /** The layers a selector finds in a document or a layer, e.g. `SymbolMaster, [name="Button/Medium"]`, wrapping those alone. */
    export function find(selector: string, scope?: Document | Layer): Layer[]
    /** Opens a file, or brings an open one's window forward, and calls back with it. */
    export const Document: { open(path: string, callback: (error: unknown, document: Document) => void): void }
    /** A layer as the file format keeps it, read in one call; see file-format.ts. */
    export function fromSketchJSON(json: unknown): Layer
    export function createLayerFromData(data: string, type: 'svg'): Layer

    function exportLayer(layer: Layer, options: { formats: 'json', output: false }): unknown
    /** The layer as a picture, e.g. a PNG at `scales`, in memory. */
    function exportLayer(layer: Layer, options: { formats: 'png', output: false, scales?: string }): { toString(encoding: 'base64'): string }
    /** Writes the layer to files in `output`, named by its ID with `use-id-for-name`. */
    function exportLayer(layer: Layer, options: { 'formats': string, 'output': string, 'use-id-for-name'?: boolean, 'overwriting'?: boolean, 'scales'?: string, 'filename'?: string }): void
    export { exportLayer as export }

    export const Page: {
        new (init: { name: string, parent: Document }): Page
        getSymbolsPage(document: Document): Page
    }
    export const Artboard: new (init: Parented) => Artboard
    export const SymbolMaster: new (init: Parented) => SymbolMaster
    export const ShapePath: {
        new (init: Parented & { name?: string }): Layer
        fromSVGPath(path: string): Layer
    }
    export const Text: new (init: Parented & { text: string }) => Text
    export const Group: { Frame: new (init: Parented) => Group }
    /** A combined shape: its layers' outlines drawn as one, with its own style; Sketch starts it with a rectangle. */
    export const Shape: new (init: Parented) => Group
    /** An image layer, from a file's path or its data; its `image` is what an image override takes. */
    export const Image: new (init: { image: string | { base64: string }, name?: string, parent?: Group | Page, frame?: Partial<Rectangle> }) => Layer & { image: unknown }
    export const SharedStyle: { fromStyle(init: { name: string, style: Style, document: Document }): SharedStyle }

    export const Style: {
        FillType: { Color: string, Gradient: string, Pattern: string }
        /** How an image fill covers its layer: `Fill` covers it, cropped, as CSS's `cover`. */
        PatternFillType: { Tile: string, Fill: string, Stretch: string, Fit: string }
        GradientType: { Linear: string, Radial: string, Angular: string }
        BorderPosition: { Center: string, Inside: string, Outside: string }
    }
    export const StackLayout: {
        Direction: { Row: number, Column: number }
        AlignItems: { Start: number, Center: number, End: number, Stretch: number }
        JustifyContent: { Start: number, Center: number, End: number, Between: number }
        StackingOrder: { FirstOnTop: number, LastOnTop: number }
    }
    export const FlexSizing: { Fixed: number, Fit: number, Fill: number, Relative: number }
    export const Pin: { None: number, Min: number, Max: number, All: number }

    export const Settings: {
        documentSettingForKey(document: Document, key: string): unknown
        setDocumentSettingForKey(document: Document, key: string, value: unknown): void
        layerSettingForKey(layer: Layer, key: string): unknown
        setLayerSettingForKey(layer: Layer, key: string, value: unknown): void
        globalSettingForKey(key: string): unknown
        setGlobalSettingForKey(key: string, value: unknown): void
    }

    export const UI: {
        message(text: string): void
        alert(title: string, text: string): void
        /** Asks for a value, e.g. one of `possibleValues` with `type: INPUT_TYPE.selection`; the callback has an error where it's cancelled. */
        getInputFromUser(message: string, options: { type: string, possibleValues?: string[], initialValue?: string }, callback: (error: unknown, value?: string) => void): void
        INPUT_TYPE: { string: string, selection: string }
    }
}
