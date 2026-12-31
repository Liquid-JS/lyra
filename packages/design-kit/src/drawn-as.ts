import type { Layer, Starter } from './kit.ts'

/**
 * The starter a symbol is drawn as: one of its own whose layer styles are those of the symbol's layers of their names,
 * e.g. `Toast/Primary` for `Toast`, which is drawn as a primary toast.
 */
export function drawnAsStarter(symbol: { name: string, layer: Layer }, starters: Starter[]): Starter | undefined {
    const styles = new Map<string, string | undefined>()
    const collect = (layer: Layer) => {
        styles.set(layer.name, layer.layerStyle)
        layer.children.forEach(collect)
    }
    collect(symbol.layer)
    return starters.find((starter) => {
        const chosen = Object.entries(starter.overrides).filter(([, choice]) => choice.layerStyle)
        return starter.symbol === symbol.name && chosen.length > 0 && chosen.every(([layer, choice]) => styles.get(layer) === choice.layerStyle)
    })
}
