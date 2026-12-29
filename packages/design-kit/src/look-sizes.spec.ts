import { describe, expect, it } from 'vitest'

import { lookSizes } from './look-sizes.ts'

describe('look sizes', () => {
    it('gives each look its controls\' default size, a type\'s own first', () => {
        const sizes = lookSizes()
        expect(sizes['macos']?.['button']).toBe('tiny')
        expect(sizes['windows']?.['checkbox']).toBe('small')
        expect(sizes['android']).toEqual({ input: 'large', select: 'large' })
        expect(sizes['ios']).toEqual({})
    })
})
