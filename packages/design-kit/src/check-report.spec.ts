import { describe, expect, it } from 'vitest'

import { changedBoards, checkJson, checkMarkdown } from './check-report.ts'
import type { StoredCheck } from './kit.ts'

const stored: StoredCheck = {
    counts: { 'Own component': 1, 'Colour': 2 },
    total: 3,
    rows: [
        { kind: 'Own component', where: 'Order card', detail: 'A group | of layers', app: 'A component of the app\'s own', boards: ['Orders'], count: 1, ids: ['C1'] },
        { kind: 'Colour', where: 'Price', detail: '#ff0000ff, not a\nvariable', app: 'text-danger-color', boards: ['Orders', 'Order'], count: 2, ids: ['A1', 'A2'] }
    ],
    findings: [],
    checked: '2026-12-23T10:20:30.456Z',
    boards: { b1: { name: 'Orders', layers: 12 }, b2: { name: 'Order', layers: 8 }, b3: { name: 'Settings', layers: 5 } }
}

describe('check report', () => {
    it('names the boards that gained or lost layers since, or went', () => {
        expect(changedBoards(stored, { b1: 12, b2: 9 })).toEqual(['Order', 'Settings'])
        expect(changedBoards(stored, { b1: 12, b2: 8, b3: 5 })).toEqual([])
        expect(changedBoards(stored, undefined)).toEqual([])
        expect(changedBoards({ ...stored, boards: undefined }, { b1: 1 })).toEqual([])
    })

    it('lists the kinds in the Check page\'s order, with each row on one line', () => {
        const markdown = checkMarkdown(stored, { design: 'Shop.sketch', theme: { name: 'Shop', id: 'shop', base: 'default' }, boardsNow: { b1: 12, b2: 8, b3: 4 } })
        expect(markdown).toContain('# Check of Shop.sketch')
        expect(markdown).toContain('Checked 2026-12-23 10:20:30 UTC, in the theme Shop (`shop`, over `default`).')
        expect(markdown).toContain('save it: Settings.')
        expect(markdown.indexOf('## Colour')).toBeLessThan(markdown.indexOf('## Own component'))
        expect(markdown).toContain('| Price | Orders, Order (2) | #ff0000ff, not a variable | text-danger-color | `A1` `A2` |')
        expect(markdown).toContain('| Order card | Orders | A group \\| of layers |')
        expect(checkMarkdown({ ...stored, rows: [{ ...stored.rows[0], ids: ['1', '2', '3', '4', '5'] }] }, { design: 'Shop.sketch' })).toContain('`1` `2` `3` and 2 more |')
    })

    it('gives the check as JSON with the design and the boards changed, without the counts of layers', () => {
        const json = JSON.parse(checkJson(stored, { design: 'Shop.sketch', boardsNow: { b1: 11, b2: 8, b3: 5 } })) as { design: string, theme?: unknown, changedBoards: string[], boards?: unknown, total: number }
        expect(json.design).toBe('Shop.sketch')
        expect(json.theme).toBeUndefined()
        expect(json.changedBoards).toEqual(['Orders'])
        expect(json.boards).toBeUndefined()
        expect(json.total).toBe(3)
    })
})
