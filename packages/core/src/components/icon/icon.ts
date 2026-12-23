import { NbFontIconPackParams, NbIconPackParams } from './icon-pack'

/** Options an icon pack renders an icon with, as the pack reads them. */
export interface NbIconOptions {
    [name: string]: unknown
}

export interface NbIcon {
    getClasses(options?: NbIconOptions): string[]
    getContent(options?: NbIconOptions): string
}

export class NbFontIcon implements NbIcon {

    constructor(protected name: string, protected content: string, protected params: NbFontIconPackParams = {}) {}

    getClasses(_options?: NbIconOptions): string[] {
        const classes = new Array<string>()

        if (this.params.packClass) {
            classes.push(this.params.packClass)
        }

        const name = this.params.iconClassPrefix ? `${this.params.iconClassPrefix}-${this.name}` : this.name
        classes.push(name)
        return classes
    }

    // A ligature font's name, e.g. "edit", or a character, hidden from screen readers so it doesn't join the name of the
    // button or item the icon is in; the icon element itself keeps whatever role and label the app gives it.
    getContent(_options?: NbIconOptions): string {
        return this.content ? `<span aria-hidden="true">${this.content}</span>` : ''
    }
}

/** The first `<svg>` tag of some markup, attribute values and all. */
const SVG_TAG = /<svg\b(?:[^>"']|"[^"]*"|'[^']*')*>/i

/**
 * An SVG file's markup, made to fit its icon: its root fills the icon's box whatever its own `width` and `height`,
 * scaling from them where it has no `viewBox`, and takes the text colour where it doesn't set a fill. Its children's
 * colours stay, and the app's CSS still overrides all of it.
 */
function fitSvg(markup: string): string {
    return markup.replace(SVG_TAG, (tag) => {
        const attribute = (name: string) => new RegExp(`(\\s)${name}\\s*=\\s*("[^"]*"|'[^']*'|[^\\s"'>/]+)`, 'i')
        const value = (name: string) => tag.match(attribute(name))?.[2].replace(/^["']|["']$/g, '')
        const set = (name: string, to: string) => {
            tag = attribute(name).test(tag)
                ? tag.replace(attribute(name), `$1${name}="${to}"`)
                : tag.replace(/\s*\/?>$/, ` ${name}="${to}"$&`)
        }
        const size = [value('width'), value('height')].map((length) => length?.match(/^\s*([\d.]+)(px)?\s*$/)?.[1])
        if (value('viewBox') === undefined && size[0] && size[1]) {
            set('viewBox', `0 0 ${size[0]} ${size[1]}`)
        }
        set('width', '100%')
        set('height', '100%')
        if (value('fill') === undefined && !/(^|[\s;"'])fill\s*:/i.test(value('style') ?? '')) {
            set('fill', 'currentColor')
        }
        return tag
    })
}

/** An icon of an SVG file's markup, which it fits to the icon's box and colour. */
export class NbSvgIcon implements NbIcon {

    constructor(protected name: string, protected content: string, protected params: NbIconPackParams = {}) {}

    getClasses(_options?: NbIconOptions): string[] {
        const classes = new Array<string>()

        if (this.params.packClass) {
            classes.push(this.params.packClass)
        }
        return classes
    }

    getContent(_options?: NbIconOptions): string {
        return fitSvg(this.content)
    }
}
