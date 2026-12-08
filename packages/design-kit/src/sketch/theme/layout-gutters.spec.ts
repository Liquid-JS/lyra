import { describe, expect, it } from 'vitest'

import { withLayoutGutters } from '../../../../docs/src/app/blocks/components/theme-editor-block/layout-gutters.ts'

describe('withLayoutGutters', () => {
    it('gives a padding of several values its side as the gutter, as CSS reads it', () => {
        expect(withLayoutGutters({ 'layout-padding': '2rem 4rem 1rem', 'layout-medium-padding': '1rem 2rem', 'layout-small-padding': '1rem 1rem 0 0.5rem' })).toEqual({
            'layout-padding': '2rem 4rem 1rem',
            'layout-medium-padding': '1rem 2rem',
            'layout-small-padding': '1rem 1rem 0 0.5rem',
            'layout-gutter': '4rem',
            'layout-medium-gutter': '2rem',
            'layout-small-gutter': '0.5rem'
        })
    })

    it('leaves a padding of one value, and a gutter the theme sets, as they are', () => {
        expect(withLayoutGutters({ 'layout-padding': 'calc(1rem + 2px)', 'layout-medium-padding': '1rem 2rem', 'layout-medium-gutter': '3rem' })).toEqual({
            'layout-padding': 'calc(1rem + 2px)',
            'layout-medium-padding': '1rem 2rem',
            'layout-medium-gutter': '3rem'
        })
    })
})
