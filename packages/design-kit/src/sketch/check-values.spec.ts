import { describe, expect, it } from 'vitest'

import { hasOwnLook } from './check-values.ts'

describe('an instance\'s own look', () => {
    it('counts a blur in the blurs Sketch\'s files and API have, as the one blur they had before', () => {
        expect(hasOwnLook({ opacity: 1, shadows: [], blurs: [{ enabled: true }] })).toBe(true)
        expect(hasOwnLook({ opacity: 1, shadows: [], blurs: [{ enabled: false }] })).toBe(false)
        expect(hasOwnLook({ opacity: 1, shadows: [], blur: { enabled: true } })).toBe(true)
        expect(hasOwnLook({ opacity: 0.5, shadows: [] })).toBe(true)
        expect(hasOwnLook({ opacity: 1, shadows: [{ enabled: false }] })).toBe(false)
    })
})
