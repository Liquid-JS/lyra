import { describe, expect, it } from 'vitest'

import { sizedBand } from './css-values.ts'

describe('a background image at a size of its own', () => {
    it('draws a tabset\'s divider as a band of its thickness at its place, e.g. 2px up from the bottom', () => {
        expect(sizedBand('100% 1px', 'left 0px bottom 2px', 'no-repeat', 576, 50)).toEqual({ band: { side: 'bottom', size: 1, offset: 2 } })
        expect(sizedBand('100% 1px', '0px calc(100% - 2px)', 'no-repeat', 576, 50)).toEqual({ band: { side: 'bottom', size: 1, offset: 2 } })
        expect(sizedBand('100% 2px', '0% 0%', 'no-repeat', 576, 50)).toEqual({ band: { side: 'top', size: 2 } })
        expect(sizedBand('3px 100%', 'right 0px top 0px', 'no-repeat no-repeat', 200, 40)).toEqual({ band: { side: 'right', size: 3 } })
    })

    it('draws nothing for one without width or height, e.g. a divider 0px thick', () => {
        expect(sizedBand('100% 0px', 'left 0px bottom 2px', 'no-repeat', 576, 50)).toEqual({})
    })

    it('leaves one that fills its box, or repeats, to be drawn as a fill', () => {
        expect(sizedBand(undefined, undefined, undefined, 100, 100)).toBeUndefined()
        expect(sizedBand('100% 100%', '0% 0%', 'no-repeat', 100, 100)).toBeUndefined()
        expect(sizedBand('480px 100%', '0% 0%', 'repeat', 100, 100)).toBeUndefined()
        expect(sizedBand('cover', '0% 0%', 'no-repeat', 100, 100)).toBeUndefined()
    })
})
