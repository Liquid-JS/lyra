import { describe, expect, it } from 'vitest'

import { drawnAsStarter } from './drawn-as.ts'
import type { Layer, Starter } from './kit.ts'

const layer = (name: string, layerStyle?: string, children: Layer[] = []): Layer => ({ name, kind: 'frame', x: 0, y: 0, width: 10, height: 10, children, ...(layerStyle ? { layerStyle } : {}) })
const starter = (name: string, status: string): Starter => ({
    name,
    symbol: 'Toast',
    inputs: { status },
    labels: { status },
    overrides: {
        'Toast': { layerStyle: `Toast/${status}` },
        'Icon Box': { layerStyle: `Toast Icon Box/${status}` },
        'Title Text': { tint: { color: '#ffffff', variable: 'Text/Control/Primary' }, follows: `toastr-${status.toLowerCase()}-text-color` }
    }
})

describe('the starter a symbol is drawn as', () => {
    it('is the one whose layer styles are the symbol\'s own, e.g. a toast\'s primary one', () => {
        const toast = { name: 'Toast', layer: layer('Toast', 'Toast/Primary', [layer('Icon Box', 'Toast Icon Box/Primary'), { ...layer('Title Text'), kind: 'text', tinted: true }]) }
        const starters = [starter('Toast/Basic', 'Basic'), starter('Toast/Primary', 'Primary')]
        expect(drawnAsStarter(toast, starters)?.name).toBe('Toast/Primary')
        expect(drawnAsStarter(toast, starters)?.overrides['Title Text']?.follows).toBe('toastr-primary-text-color')
        expect(drawnAsStarter({ ...toast, name: 'Other' }, starters)).toBeUndefined()
    })
})
