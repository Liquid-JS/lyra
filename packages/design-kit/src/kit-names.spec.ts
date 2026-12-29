import { describe, expect, it } from 'vitest'

import { themeVariableOf, variableName } from '../../docs/src/design-kit-names.ts'

const statuses = ['primary', 'success', 'info', 'warning', 'danger', 'basic', 'control', 'alternative']
const states = ['default', 'hover', 'focus', 'active', 'disabled']
const tokens = [
    'outline-color',
    'divider-color',
    'shadow',
    'overlay-backdrop-background-color',
    ...['layout', 'header', 'footer', 'sidebar', 'card', 'window', 'popover', 'context-menu'].map((surface) => `${surface}-background-color`),
    ...['basic', 'heading', 'control', 'alternate', 'hint', 'disabled'].map((text) => `text-${text}-color`),
    ...statuses.flatMap((status) => [
        `color-${status}-500`,
        `color-${status}-1100`,
        `color-${status}-transparent-300`,
        `color-${status}-primary-transparent-200`,
        `background-${status}-color-2`,
        `border-${status}-color-4`,
        `text-control-${status}-color`,
        `text-${status}-color`,
        ...states.flatMap((state) => [
            `color-${status}-${state}`,
            `color-${status}-${state}-border`,
            `color-${status}-transparent-${state}`,
            `color-${status}-transparent-${state}-border`,
            ...(state === 'default' ? [] : [`text-${status}-${state}-color`])
        ])
    ])
]

describe('kit names', () => {
    it('gives each colour variable\'s theme variable back', () => {
        const names = tokens.map((token) => variableName(token))
        expect(names.every(Boolean)).toBe(true)
        expect(names.map((name) => themeVariableOf(name ?? ''))).toEqual(tokens)
    })

    it('names the page\'s surfaces', () => {
        expect(variableName('context-menu-background-color')).toBe('Surface/Context Menu')
        expect(variableName('layout-background-color')).toBe('Surface/Layout')
        expect(variableName('menu-background-color')).toBeUndefined()
    })

    it('gives a status\'s default text the status\'s text colour', () => {
        expect(themeVariableOf('Text/Primary/Default')).toBe('text-primary-color')
    })

    it('gives none for a design\'s own colour variable', () => {
        expect(themeVariableOf('Text/Brand')).toBeUndefined()
        expect(themeVariableOf('Brand/Ink')).toBeUndefined()
        expect(themeVariableOf('State/Primary')).toBeUndefined()
    })
})
