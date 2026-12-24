import { createHash } from 'node:crypto'

import { COMPONENTS } from './components.ts'
import type { ComponentData, Kit, Layer } from './kit.ts'

/** The images a component's symbols show. */
function imagesOf(component: Kit['components'][number]): Set<string> {
    const keys = new Set<string>()
    const collect = (layer: Layer) => {
        if (layer.image) {
            keys.add(layer.image)
        }
        layer.children.forEach(collect)
    }
    component.symbols.forEach((symbol) => collect(symbol.layer))
    return keys
}

/** What a component's build in Sketch draws from: its symbols, starters, the styles they use and their images. */
export function componentData(kit: Kit, component: Kit['components'][number]): ComponentData {
    const spec = COMPONENTS[component.key]
    const layerStyles = new Set<string>()
    const textStyles = new Set<string>()
    const choose = (choice: { layerStyle?: string, textStyle?: string }) => {
        if (choice.layerStyle) {
            layerStyles.add(choice.layerStyle)
        }
        if (choice.textStyle) {
            textStyles.add(choice.textStyle)
        }
    }
    // Its layers' styles, and those its instances of other symbols are given, e.g. a large field's input's value,
    // which no input symbol of its own draws.
    const collect = (layer: Layer) => {
        choose(layer)
        Object.values(layer.ref?.overrides ?? {}).forEach(choose)
        layer.children.forEach(collect)
    }
    component.symbols.forEach((symbol) => collect(symbol.layer))
    for (const starter of component.starters) {
        Object.values(starter.overrides).forEach(choose)
    }
    return {
        component: component.name,
        page: spec.page,
        board: spec.board,
        style: spec.style,
        symbols: component.symbols,
        starters: component.starters,
        layerStyles: Object.fromEntries([...layerStyles].map((name) => [name, kit.layerStyles[name]])),
        textStyles: Object.fromEntries([...textStyles].map((name) => [name, kit.textStyles[name]])),
        allStyles: [...Object.keys(kit.layerStyles), ...Object.keys(kit.textStyles)],
        images: Object.fromEntries([...imagesOf(component)].map((key) => [key, kit.images[key]])),
        recolour: [...new Set(Object.values(COMPONENTS).flatMap((other) => other.recolour ?? []))],
        ...(spec.renamed ? { renamed: spec.renamed } : {})
    }
}

/**
 * What a component's build drew, for telling a kit built from an earlier model: its own data, not the lists of every
 * component's styles and recoloured parts, which change with any component.
 */
export function fingerprintOf(data: ComponentData): string {
    const { allStyles: _allStyles, recolour: _recolour, ...own } = data
    return createHash('sha256').update(JSON.stringify(own)).digest('hex').slice(0, 12)
}
