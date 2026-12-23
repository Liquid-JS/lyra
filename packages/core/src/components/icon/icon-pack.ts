import type { NbIconStyle } from '../component-defaults'
import { NbIcon } from './icon'

/**
 * Loads an icon when it's first shown, e.g. `() => import('./icons/vegan')`: an icon or markup, or a module with either as
 * its default export.
 */
export type NbIconLoader = () => Promise<NbIcon | string | { default: NbIcon | string }>

/** Icons by name: icons, markup the pack makes icons of, or loaders of either. */
export interface NbIcons {
    [key: string]: NbIcon | string | NbIconLoader
}

export enum NbIconPackType {
    SVG = 'svg',
    FONT = 'font'
}

export interface NbIconPackParams {
    packClass?: string
    /**
     * Makes an icon of the markup a pack holds or is given (`registerSvgIcons`), e.g. one that wraps it in the pack's own
     * `<svg>`. Without it, an SVG pack's markup is a whole SVG.
     */
    createIcon?(name: string, content: string, params: NbIconPackParams): NbIcon
    /**
     * The name of an icon in a style, for `NbComponentDefaults.iconStyle` and `selectedIconStyle`, where the pack names
     * its styles otherwise than Lyra's `star` and `star-outline`, e.g. Fluent's `star_20_regular` and `star_20_filled`.
     * An SVG pack's icon is drawn in the style where the pack has the name; a font pack's always, as a font can't tell.
     */
    styledName?(name: string, style: NbIconStyle): string
    [name: string]: unknown
}

export interface NbFontIconPackParams extends NbIconPackParams {
    iconClassPrefix?: string
    /**
     * Whether the font renders an icon from its name (a ligature) rather than from a character.
     */
    ligature?: boolean
}

export interface NbIconPack {
    name: string
    type: NbIconPackType
    icons: Map<string, NbIcon | string | NbIconLoader>
    params: NbIconPackParams
}
