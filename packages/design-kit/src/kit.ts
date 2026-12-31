/**
 * The design kit's model, the same for every design tool, and the data the Sketch scripts take from it: what
 * `model.ts` writes to `kit.json`, and what `sketch.ts` puts in each script. Types only, so the scripts that run in
 * Sketch share them with the generator.
 */

/**
 * How a measure follows theme variables. A length or a number moves with them: by `per` pixels (or units) for each
 * pixel (or unit) a part of a variable's value moves, e.g. a semi-round button's radius by 3 for each pixel of
 * `border-radius`. A keyword or a font takes a variable's value, e.g. a button's text case.
 */
export interface Binding {
    terms?: Array<{ variable: string, part: number, per: number }>
    variable?: string
}

/** A colour, with the colour variable it comes from, if any. */
export interface Paint {
    color: string
    variable?: string
}

export interface Gradient {
    /** Degrees, CSS's: 180 is top to bottom; for an angular gradient, where it starts, clockwise from the top. */
    angle: number
    stops: Array<{ paint: Paint, position: number }>
    /** Around a centre, as a CSS conic gradient, rather than along a line. */
    angular?: boolean
}

export interface Shadow {
    x: number
    y: number
    blur: number
    spread: number
    paint: Paint
    inset?: boolean
}

export interface LayerStyle {
    fills: Array<Paint | Gradient>
    border?: { width: number, paint: Paint, dashed?: boolean, gradient?: Gradient }
    shadows: Shadow[]
    opacity?: number
}

export interface TextStyle {
    font: { family: string, size: number, weight: number, lineHeight: number, letterSpacing: number, transform?: string }
    paint: Paint
    shadows: Shadow[]
    /** The theme typography it is, if it's one of the typography text styles. */
    typography?: string
    /** The name every component's part with this text shares, e.g. a card header's, wherever a card is drawn. */
    shared?: string
}

export interface Layer {
    name: string
    kind: 'frame' | 'text' | 'icon' | 'flag' | 'ref' | 'path'
    x: number
    y: number
    width: number
    height: number
    radius?: [number, number, number, number]
    layerStyle?: string
    textStyle?: string
    /** Whether the layer's style is a parameter of the symbol, chosen by its overrides. */
    styled?: boolean
    /** Whether a text's colour is a parameter of the symbol: a look's colour, kept when the symbol is swapped. */
    tinted?: boolean
    /**
     * A text's colour where a component's colour variable sets it, e.g. a chat message's `chat-message-text-color`,
     * which its text style's colour stands for at the kit's theme, e.g. `Text/Control`: the theme colours the text so.
     */
    colour?: { variable: string, swatch?: string }
    /** Whether a design sets the layer's fill colour, e.g. a swatch's: an override. */
    recolour?: boolean
    /** Whether a design shows or hides the layer, e.g. a toggle's label: an override. */
    hideable?: boolean
    /** Drawn hidden, for a design to show, e.g. an alert's title; it's `hideable` too. */
    hidden?: boolean
    text?: string
    /** A text's sizing: `fixed` wraps at its width, `auto` grows with its text. */
    textSizing?: 'fixed' | 'auto'
    /** An icon's symbol and colour, and how far it's turned, in degrees clockwise, e.g. a tree grid's toggle. */
    icon?: { symbol: string, paint: Paint, turn?: number }
    /** A flag's symbol, e.g. `Flag/US`, which a design swaps for another country's. */
    flag?: string
    /** A shape's outline, as an SVG path in the layer's box, e.g. a tooltip's arrow. */
    path?: string
    ref?: {
        component: string
        inputs: Record<string, string>
        icon?: string
        text?: string
        /** Its texts in order, where its spec reads them all, e.g. a step's number and label. */
        texts?: string[]
        /** For a component of the kit: its symbol, and the overrides that give it the captured look. */
        symbol?: string
        /** Whether its symbol sizes to its content, so the instance does too, e.g. a button with a longer label. */
        hug?: { width: boolean, height: boolean }
        overrides?: Starter['overrides']
    }
    layout?: {
        direction: 'row' | 'column'
        gap: number
        padding: [number, number, number, number]
        align: string
        justify: string
        /** How the frame sizes along its main and cross axes: to its content or as captured. */
        hug: { width: boolean, height: boolean }
        /** Keeps its size whatever its content, as a field does. */
        fixed?: boolean
        /** A table cell's, as tall as its row, which centres its content: it doesn't size to its content down the page. */
        cell?: boolean
        /**
         * Draws its last layer on top where they overlap, as the browser does, rather than its first, as a design tool's
         * stack does, e.g. a footer's line over the column above it.
         */
        lastOnTop?: boolean
    }
    /** An image the layer shows, by its key in the kit's images, stretched over it: a background or a picture. */
    image?: string
    /**
     * How the frame's corners, padding and gap follow theme variables, as the theme's values move from those it was
     * captured in: by corner and side, in the order of `radius` and the layout's `padding`.
     */
    bindings?: LayerBindings
    /** Placed where it is, outside its parent's layout. */
    absolute?: boolean
    /** A side of its parent's border, which the browser paints under the parent's content. */
    band?: boolean
    /** How it sizes in its parent's layout across the main axis. */
    fill?: boolean
    /** Takes the room its parent's layout leaves along it, as a flex item that grows does, e.g. a list item's title. */
    grow?: boolean
    /** Scales with its parent's width, which has no stack, e.g. a progress bar's value at its share of the track. */
    relative?: boolean
    /**
     * Keeps its place at the same share of its parent's width, pinned to neither side, as its parent is drawn wider or
     * narrower, e.g. a slider's thumb.
     */
    floats?: boolean
    /**
     * A box that holds its parts at a place, e.g. a slider's end label at the track's end: it keeps its size, its end
     * pinned to that edge, or its middle at its share of its parent, as its parent is drawn wider or narrower.
     */
    anchored?: { along: 'x' | 'y', at: 'end' | 'center' }
    /**
     * An overlay that hangs from another layer of its symbol, e.g. a site's open menu from its menu button: the layer's
     * names from the symbol's root down, and its offset from that layer's bottom, and from its end where it's lined up
     * with that, else from its start; the theme places it there again as the layout moves that layer.
     */
    hangs?: { from: string[], x: number, y: number, end: boolean }
    clip?: boolean
    children: Layer[]
}

export interface LayerBindings {
    radius?: Record<number, Binding>
    padding?: Record<number, Binding>
    gap?: Binding
    /** A size the styles set rather than the layout, of a layer placed on its own, e.g. an alert's accent. */
    width?: Binding
    height?: Binding
}

/** The measures of layer and text styles that follow theme variables. */
export type StyleMeasure = 'borderWidth' | 'fill' | 'borderColor' | 'shadow' | 'size' | 'lineHeight' | 'weight' | 'letterSpacing' | 'transform' | 'family'

/** How a style's measures follow theme variables, by measure. */
export type StyleBindings = Partial<Record<StyleMeasure, Binding[]>>

/**
 * A style's measures as the kit draws them, and how they follow theme variables. A style can stand for parts whose
 * measures follow different variables, e.g. a button's label in every appearance, each with a text case of its own:
 * each is listed.
 */
export interface StyleBinding {
    at: Partial<Record<StyleMeasure, number | string>>
    follows: StyleBindings
}

export interface KitSymbol {
    name: string
    inputs: Record<string, unknown>
    width: number
    height: number
    layer: Layer
}

export interface Starter {
    name: string
    symbol: string
    inputs: Record<string, unknown>
    /** How the style inputs' values read, e.g. `Disabled` for `disabled: true`. */
    labels: Record<string, string>
    /** Styles by the name of the layer they're for. */
    /**
     * By layer: `follows` is the component's colour variable a tint comes from, e.g. a toast's text from
     * `toastr-success-text-color`, which a theme can set apart from the colour variable the tint links to.
     */
    overrides: Record<string, { layerStyle?: string, textStyle?: string, tint?: Paint, follows?: string, text?: string, symbol?: string }>
}

export interface KitComponent {
    name: string
    key: string
    symbols: KitSymbol[]
    starters: Starter[]
    /**
     * The theme variables its own parts follow, as captured: corners, padding, gaps, sizes, borders, fonts and colours;
     * not those of components it holds, or of other components that share its styles.
     */
    follows: string[]
}

export interface Kit {
    theme: string
    /** The images layers show, by their keys: SVG markup, or a raster image's data URL. */
    images: Record<string, string>
    layerStyles: Record<string, LayerStyle>
    textStyles: Record<string, TextStyle>
    /** How each style's measures follow theme variables, by its name. */
    styleBindings: Record<string, StyleBinding>
    components: KitComponent[]
}

// ---- What the Sketch scripts take ----

/** A component's part of the model, for the script that builds it in a Sketch document (sketch/component.ts). */
export interface ComponentData {
    component: string
    /** The page its board goes on, and the board's name. */
    page: string
    board: string
    /** The inputs its starters are named by, e.g. appearance and status. */
    style: string[]
    symbols: KitSymbol[]
    starters: Starter[]
    /** The styles its symbols and starters use. */
    layerStyles: Record<string, LayerStyle>
    textStyles: Record<string, TextStyle>
    /** Every style the model has, of every component, so another component's aren't removed as unused. */
    allStyles: string[]
    images: Record<string, string>
    /** The parts whose fill a design colours, of every component, e.g. a user's `Picture`, also where another holds it. */
    recolour: string[]
    /** Names the kit had before, of its symbols, styles and parts, by their names now: renamed in place. */
    renamed?: Record<string, string>
}

/** A variable the Theme board shows, in its group. */
export interface ThemeKnob {
    group: string
    variable: string
    /** One of the colours a theme starts from, shown with a chip. */
    colour?: boolean
}

/** What the theme script knows of the kit (sketch/theme/apply.ts). */
export interface KitTheme {
    /** The Lyra theme the kit is drawn in, and its variables' formulas, e.g. `calc(var(--border-radius) * 3)`. */
    theme: string
    formulas: Record<string, string>
    /** Lyra's other themes, which a theme can start from: their formulas where they differ from the kit's. */
    bases: Record<string, Record<string, string>>
    /**
     * The variables that follow the brand's primary in a look's code in a way the kit can't work out, by the look's
     * base, e.g. the Windows look's text on its accent, black or white by contrast: a theme that sets the primary over
     * that base sets them itself.
     */
    brandBound: Record<string, string[]>
    /** Each colour variable's theme variable, by the colour variable's name. */
    swatches: Record<string, string>
    /** How the styles follow theme variables, by the style's name. */
    styles: Record<string, StyleBinding>
    /** The typography text styles' prefixes, e.g. `Heading/H1`, by their typography, e.g. `heading-1`. */
    typography: Record<string, string>
    /** The colours a typography's text styles are in, after its prefix, e.g. `Hint` in `Heading/H1/Hint`. */
    typographyColours: string[]
    /** What each symbol depends on, by its name. */
    symbols: Record<string, ThemedSymbol>
    knobs: ThemeKnob[]
    /**
     * The starters drawn in a control size, by name: the defaults type whose size they take and their base symbol in
     * medium, e.g. `['button', 'Button/Medium/Rectangle']`; and each look's size by type where it isn't medium, which a
     * theme on the look's base draws them in.
     */
    starterSizes: { starters: Record<string, [string, string]>, looks: Record<string, Record<string, string>> }
    /** Lyra's version the kit is made from, which its cover names. */
    version: string
    /** Changes with the kit's data, so a theme applied with other data is applied in full again. */
    stamp: string
}

/**
 * What a symbol of the kit depends on, for the theme script to change only what a theme moves: a symbol is laid out
 * again where its frames, its texts' styles or a symbol it holds change.
 */
export interface ThemedSymbol {
    /** The starters board it's on. */
    board: string
    /** The symbols it holds, e.g. a dialog's buttons, or a starter's base. */
    uses?: string[]
    /** The styles of its layers, and those its overrides choose for the symbols it holds. */
    textStyles?: string[]
    layerStyles?: string[]
    /** The variables its frames' padding, gaps and sizes follow, which lay it out, and those its corners follow. */
    layout?: string[]
    corners?: string[]
    /**
     * Its texts' and icons' colours that are overrides, by layer: the component's colour variable each comes from, and
     * the colour variable it's linked to in the kit. A starter's are by the layer's name in its base symbol; a symbol's
     * by the instance's name and the layer's, e.g. a tabset's selected tab's title, `Selected Tab/Title Text`.
     */
    tints?: Record<string, { variable: string, swatch?: string }>
    /** Its own texts' colours a component's colour variable sets, by layer name, as `tints`, e.g. a chat message's text. */
    texts?: Record<string, { variable: string, swatch?: string }>
    /**
     * A table cell, as tall as its row rather than its content, so a design can draw it as tall as the row's tallest:
     * the theme keeps the room around its content, e.g. a taller text grows it, as it grows the row in the browser.
     */
    cell?: true
}

export interface ThemeOptions {
    /** The document's path, or its ID. */
    document: string
    /** The Lyra theme the theme goes over: the recorded one, or the kit's, without one. */
    base?: string
    name?: string
    /**
     * The theme's own variables, the whole theme: the recorded ones, with what was changed on the Theme board, without
     * them. With `merge`, only those to change, over the recorded ones, and `null` for one to go back to the base's.
     */
    theme?: Record<string, string | null>
    /** Applies `theme` over the recorded theme, e.g. a few contrast fixes, rather than as the whole theme. */
    merge?: boolean
    /** Whether to update the starters boards and the Theme board, by default. */
    boards?: boolean
    board?: boolean
    /**
     * Whether to apply every variable, rather than those whose values changed since the theme was last applied, e.g.
     * after changing the kit's styles by hand.
     */
    full?: boolean
}

/** What a theme changed, as the theme script returns and records it. */
export interface ThemeOutcome {
    counts: { colours: number, layerStyles: number, textStyles: number, layers: number }
    changed: string[]
    changedStyles: string[]
    warnings: string[]
    warningCount: number
    /** How long each part of the run took, in seconds, e.g. `symbols`. */
    seconds?: Record<string, number>
}

/** What the design check knows of the kit (sketch/check.ts). */
export interface KitCheck {
    /** The component of each symbol and starter, by its name. */
    symbols: Record<string, string>
    /** The component of each style, `typography` for the theme's, by its name. */
    styles: Record<string, string>
    /** The other components whose symbols draw a style, by its name, e.g. a form field its input's. */
    usedBy: Record<string, string[]>
    swatches: Record<string, string>
    /** The kit's own pages, which aren't checked. */
    pages: string[]
    /** The names of each symbol's top layers, which a detached copy of it has. */
    parts: Record<string, string[]>
    /** The typography's text styles' names begin with these, e.g. `Heading/H4`, then a colour: the theme's own. */
    typography: string[]
    /** Those colours, e.g. `Hint` in `Heading/H4/Hint`: a design's own style of another name, e.g. `Display/Laptop`, is its own. */
    typographyColours: string[]
    /** What a part a design shows is in code, by component and layer, e.g. an alert's `Title Text`, `<nb-alert-title>`. */
    code: Record<string, Record<string, string>>
}

export interface CheckOptions {
    document: string
    /** Whether to write the Check page, by default. */
    board?: boolean
    /**
     * How many rows the result lists, as the Check page has them, e.g. a symbol's instances as one, 50 by default, so it
     * fits a tool's reply; `next` in it is the next `offset`.
     */
    limit?: number
    /** The first row the result lists, 0 by default. */
    offset?: number
    /** Lists the findings one by one, each with its layer's ID, rather than as rows. */
    each?: boolean
    /** Lists only the findings of this kind, e.g. `Own drawing`. */
    kind?: string
    /** `false` lists the last check's findings, from the document's `lyra-check` setting, without checking it again. */
    again?: boolean
}

export interface InspectOptions {
    document: string
    /**
     * The screens to read, by name or ID, or the design's own symbols, e.g. its logo: every screen of the design's pages by
     * default. A name that differs from a screen's only in punctuation finds it, e.g. an export's `Project – Home`, and
     * one that finds nothing stops the read with the screens' names.
     */
    boards?: string[]
    /** A layer to read, by ID, with what's in it, rather than whole screens, e.g. a card. */
    layer?: string
    /** How many levels of layers to read under each screen or layer; deeper ones are counted, in `more`. */
    depth?: number
    /**
     * A folder to export the design's own drawings to, e.g. a logo or an illustration, as SVG, and its pictures as PNG,
     * each named by its layer's name, e.g. `river-ribbon.svg`; each drawing's `file` names its file, and its `colours`
     * which of its colours are colour variables, as CSS, e.g. `#A8BAE8` → `var(--sodalite-wash)`. A picture a layer is
     * filled with goes there as its layer shows it, at 2×, once for each size it's shown at, and the fill reads `image
     * <file>`; without a folder, it reads how the picture covers its layer, e.g. `image, object-fit: cover`. A layer exported alone isn't clipped by what masks it: its frame says where it is on the screen.
     */
    svg?: string
    /**
     * Reads the screens as an outline, a line a layer, indented by depth, with its frame, style, symbol and text, rather
     * than JSON: a screen's structure at a glance, with a text's first 60 characters, `…` where it goes on, as the JSON has
     * it whole, e.g. for a `layer`.
     */
    outline?: boolean
    /** Gives the outline's texts whole, e.g. to take a page's copy from it. */
    fullTexts?: boolean
    /**
     * Reads a drawing's shapes too, e.g. a pattern's hundred lines: otherwise a group or frame that holds only shapes is
     * one layer, with their number in `shapes`, which `svg` exports as a whole.
     */
    shapes?: boolean
}

/** A layer of a design as `inspect.js` reads it: in its screen's coordinates, with its look by name. */
export interface InspectedLayer {
    name: string
    type: string
    frame: { x: number, y: number, width: number, height: number }
    /** Its layer or text style. */
    style?: string
    /** Its fills' colour variables, else their colours; a gradient as CSS, e.g. `linear-gradient(90deg, …)`; `image`. */
    fills?: Array<string | undefined>
    borders?: Array<{ paint?: string, width?: number }>
    radius?: number[]
    opacity?: number
    /** How far it's turned, in degrees clockwise, as CSS's `rotate`, e.g. a tilted photo's `-1.7`. */
    rotate?: number
    /** How it blends with what's under it, as CSS's `mix-blend-mode`, e.g. `multiply`; normal isn't given. */
    blend?: string
    text?: string
    color?: string
    /** A text's font as the file has it, e.g. `DMMono-Regular` at 40 px, its line height, spacing and case. */
    font?: { family: string, postscript?: string, size?: number, weight?: number, lineHeight?: number, letterSpacing?: number, transform?: string, alignment: string }
    /** An instance's symbol, the kit's component it is, and its overrides, e.g. `Label stringValue`. */
    symbol?: string
    component?: string
    overrides?: Record<string, unknown>
    /**
     * The layer styles an instance has from its symbol, where no override changes them, e.g. `Body layerStyle` →
     * `Alert/Accent/Primary` for an alert placed as it is: its look, which its overrides don't show.
     */
    looks?: Record<string, string>
    /** A frame's stack layout, and the same as CSS, e.g. `display: flex; flex-direction: column; gap: 16px`. */
    stack?: { direction: string, gap: number, padding: unknown, align: string, justify: string, css: string }
    layers?: InspectedLayer[]
    /** How many layers it holds that weren't read, beyond `depth`. */
    more?: number
    /** The drawings beyond `depth` written to the `svg` folder all the same, with their files. */
    deeper?: string[]
    /**
     * A picture placed bigger than its parent shows it, e.g. a photo cropped by an arch: its place in its parent as
     * percentages of the parent's size, as CSS takes them for an `img` in a box that clips it.
     */
    crop?: { left: number, top: number, width: number, height: number, css: string }
    /** A drawing's shapes, read as one layer: how many it holds. */
    shapes?: number
    /** The file a drawing of the design's own was exported to, with `svg`. */
    file?: string
    /** A drawing's colours that are colour variables, as its SVG writes them, e.g. `#A8BAE8`, and as CSS. */
    colours?: Record<string, string>
}

export interface MirrorOptions {
    document: string
    /** The screens to mirror, by name or ID: the selected ones by default. */
    boards?: string[]
}

export interface SwapOptions {
    document: string
    /** The boards to swap, by name or ID: the selected ones by default. */
    boards?: string[]
    /** The kit copy to swap to, e.g. the kit themed dark: its file's path, or its library's ID. */
    to: string
    /** The kit copy to swap from, by path or library's ID: what comes from it alone. Any library but `to` by default. */
    from?: string
    /**
     * Swaps a copy of each board instead, beside it, by this name: `{name}` is the board's own, e.g. `{name} · Dark`.
     * A copy an earlier run made of the board is replaced where it is.
     */
    copy?: string
}

/** What `swap-library.js` changed, by kind, and what it couldn't. */
export interface SwapOutcome {
    symbols: number
    overrides: number
    layerStyles: number
    textStyles: number
    colours: number
    /** Names the copy swapped to lacks, by name, with their kind: those layers keep what they had. */
    missing?: Record<string, 'symbols' | 'layerStyles' | 'textStyles' | 'swatches'>
    /** The design's own symbols on the boards, which every board shares: make a twin for the other scheme. */
    ownSymbols?: string[]
    /** The design's own text and layer styles on the boards, left as they are for the same reason. */
    ownStyles?: string[]
    /** Colours not linked to a colour variable, e.g. an unwrapped starter's: unwrap it again after the swap. */
    rawColours: number
    /** The copies made with `copy`: each board's, its copy's name and ID, and whether it replaced an earlier one. */
    copies?: Array<{ from: string, to: string, id: string, replaced: boolean }>
    /** What to do about the above, e.g. copies built from different kit versions. */
    note?: string
}

export interface UnwrapOptions {
    document: string
    /** The starters to unwrap, or the frames and groups that hold them, by ID: the selected ones by default. */
    layers?: string[]
    /**
     * The symbol to swap each for, with its look, e.g. `Tag/Small/Plain`; the one it holds by default. One named short of
     * a part's place, e.g. `Button Group Toggle/Large/Rectangle`, is each one's in its own place, e.g. `…/First`.
     */
    symbol?: string
    /**
     * The width to give each, e.g. a full-width button's, once Sketch has laid it out: one set in the same script
     * afterwards can be undone as Sketch lays out the overrides it restored.
     */
    width?: number
}

export interface UpdateOptions {
    document: string
}

export interface ResizeOptions {
    document: string
    /** The layer to resize, by ID, e.g. a board, a frame or an instance. */
    layer: string
    width?: number
    height?: number
}

export interface CalendarMonthOptions {
    document: string
    /** The calendar instance, by ID. */
    layer: string
    /** The month, as `2026-11`. */
    month: string
    /** The week's first day: 0, Sunday, as the kit's calendars, or 1, Monday. */
    firstDay?: 0 | 1
    /** The days of the month that are selected, today and disabled. */
    selected?: number[]
    today?: number
    disabled?: number[]
    /** The days with a dot, e.g. an event's: the default, selected or today cell's `…/Marked`. */
    marked?: number[]
    /**
     * A range calendar's chosen days, its first and last, e.g. `[12, 15]`: `Range Start`, `In Range` and `Range End`, as
     * a `Calendar/Range/…` draws them.
     */
    range?: [number, number]
}

/** Texts or text styles to set in a weight, as CSS gives it, e.g. 800, on the face of their family Sketch has. */
export interface WeightOptions {
    document: string
    /** Text layers, by ID. */
    layers?: string[]
    /** Text styles of the document's own, by name, e.g. `Hero/Laptop`. */
    styles?: string[]
    weight: number
}
/** A text style of the design's own made at another size from one it has, e.g. `Figure/Tablet` from `Figure/Laptop`. */
export interface TextStyleSizeOptions {
    document: string
    /** The style it's made from, e.g. `Figure/Laptop`. */
    from: string
    /** The new style's name, e.g. `Figure/Tablet`; one of that name is changed instead. */
    name: string
    fontSize: number
    /** Its line height, in px; by default, the style's in proportion to the size. */
    lineHeight?: number
}

/** A picture from a file, placed at its own proportions, or covering a frame, cropped, as CSS's `object-fit: cover`. */
export interface PictureOptions {
    document: string
    /** The file's path, e.g. a photo's. */
    path: string
    /** The frame or board to place it in, by ID. */
    parent: string
    /**
     * Where and how big: with a width alone or a height alone, the other follows the picture's proportions; with both,
     * the picture covers that box, cropped.
     */
    frame: { x: number, y: number, width?: number, height?: number }
    name?: string
}

export interface LogoOptions {
    document: string
    /**
     * The logo's layers, by ID, in reading order: e.g. its mark and then its wordmark, which a left-to-right design shows
     * mark first. They're copied; they stay where they are.
     */
    layers: string[]
    /** The symbol's name, e.g. `Brand/Saltwake`. */
    name: string
    /** The room between them, in px; 8 by default. */
    gap?: number
    /**
     * The logo's height, in px, its layers scaled to it, e.g. a smaller logo for a tablet's header, as an instance of a
     * logo sizes itself to its symbol: by default, the height of its tallest layer.
     */
    height?: number
}

export interface OverridesOptions {
    document: string
    /** The instance, by ID. */
    layer: string
    /**
     * The values, by the names of the layers on the override's way and its property, as `inspect.js` names them, e.g.
     * `Tabs/Tab 2/Title Text stringValue` or `Input/Body layerStyle`, or by the end of that way where only one override
     * ends so, e.g. `Label Text stringValue` for a starter's `Checkbox/Medium/Checked/Label Text`; one that names the
     * end of several is left, in the result's `ambiguous`, with theirs. A style, a symbol or a colour variable is given
     * by its name, e.g. `Tag/Filled/Warning/Default`, `Button/Large/Round` or `Text/Control/Warning`, and an image by
     * its file's path, e.g. `{ 'Image image': '/path/to/photo.jpg' }`, and a part a design shows or hides by `true` or
     * `false`, e.g. `{ 'Label isVisible': false }`. `text` sets the text of an instance with one, e.g. a button's, a
     * tag's or a starter's label, whatever its layer's name; for one with several, it's left in `ambiguous` with their
     * names.
     */
    overrides?: Record<string, string | boolean>
    /** Return the instance's overrides as they're named, with their values, e.g. to see what it has before setting any. */
    list?: boolean
    /**
     * Keeps texts' `*`, `_`, `[` and `]` as Markdown, which Sketch reads in an override as emphasis and links, e.g. for
     * a word in italics; by default they're shown as they are, e.g. a transcription's `CHOL[ERA]`.
     */
    markdown?: boolean
}

export interface PlaceOptions {
    document: string
    /** The symbol, by name, e.g. a starter, `Button/Filled/Primary/Default`, or a symbol, `Card Header/Plain`. */
    symbol: string
    /** The frame, group or board to place it in, by ID. */
    parent: string
    /** Where it goes in its parent, and its size: the symbol's own, without one. */
    frame: { x: number, y: number, width?: number, height?: number }
    /** Its overrides, as `setOverrides` takes them, e.g. `{ 'Label stringValue': 'Join' }`. */
    overrides?: Record<string, string | boolean>
    /** Keeps texts' Markdown, as `setOverrides`'s `markdown` does. */
    markdown?: boolean
    /** The kit's path, for a symbol the design doesn't use yet: found in the kit as a library. */
    kit?: string
    /** The layer's name; the symbol's, without one. */
    name?: string
}

export interface PlaceManyOptions {
    document: string
    /** The symbols to place, each as `placeSymbol` takes it, without the document and the kit. */
    items: Array<Omit<PlaceOptions, 'document' | 'kit'>>
    /** The kit's path, for symbols the design doesn't use yet. */
    kit?: string
}

export interface ActiveTabOptions {
    document: string
    /** The instance with the tabs, by ID, e.g. an Adaptive Layout's or a Route Tabset's. */
    layer: string
    /**
     * The tab to make active: its title, e.g. `Shed`, or its number from the start, from 1; `null` for none, e.g. on a
     * home page that isn't one of the sections.
     */
    tab: string | number | null
}

export interface ProgressOptions {
    document: string
    /** The progress bar's instance, or a starter's, by ID. */
    layer: string
    /** How far along, from 0 to 100, as code's `value`. */
    value: number
}

export interface PressedOptions {
    document: string
    /** The button group's instance, by ID. */
    layer: string
    /** The toggle to press: its text, e.g. `60 min`, or its number from the start, from 1. */
    toggle: string | number
}

export interface TypographyOptions {
    document: string
}

export interface FlagsOptions {
    /** The kit, by its path, open in Sketch. */
    document: string
}

/** The theme's typographies, in order, for the kit's text styles and its Typography page; see typography.ts. */
export interface TypographyData {
    /** The typography whose text styles new ones start from, in each colour, e.g. `Paragraph/P1`. */
    template: string
    /** The text colours the text styles come in, by their names' last part, e.g. `Hint`. */
    colours: string[]
    /** Each typography's text styles' prefix, e.g. `Display`, its row's name, and its font in the kit's theme, in px. */
    categories: Array<{ category: string, prefix: string, label: string, family: string, size: number, lineHeight: number, weight: number }>
}

/** The kinds of findings in the order the Check page lists them: what may be a slip, then the design's own. */
export const CHECK_KIND_ORDER: ReadonlyArray<string> = [
    'Colour',
    'Text without a style',
    'Missing text size',
    'Text by size',
    'Page padding',
    'Detached',
    'Changed symbol',
    'Instance style',
    'No name',
    'Own colour variable',
    'Own component',
    'Composed',
    'Chart',
    'Own text style',
    'Own drawing'
]

/** A check's findings as the document keeps them, in its `lyra-check` setting, with the rows its Check page lists them in. */
export interface StoredCheck {
    counts: Record<string, number>
    total: number
    rows: CheckRow[]
    findings: CheckFinding[]
    checked: string
    /** The boards checked, by ID, with their names and how many layers each held, to tell one changed since. */
    boards?: Record<string, { name: string, layers: number }>
}

/** Findings that are the same thing, e.g. a logo on every screen, as the Check page lists them once. */
export interface CheckRow {
    kind: string
    where: string
    detail: string
    app: string
    boards: string[]
    count: number
    /** The first few of its layers, by ID, e.g. to inspect one. */
    ids: string[]
}

export interface CheckFinding {
    kind: string
    layer: string
    id: string
    place: string
    detail: string
    app: string
}
