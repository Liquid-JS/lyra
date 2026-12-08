import * as ts from 'typescript'
import type { CommentTag } from './comment.ts'

/**
 * How the playground sets an input: by the values its type allows, or a doc comment's `@control` tag where the type
 * says too little, e.g. `@control color`, `@control number 0 100 5`, `@control select start, end` or `@control none`.
 */
export type DocControl =
    | { kind: 'boolean' }
    | { kind: 'select', options: Array<string | number | boolean>, free?: boolean }
    | { kind: 'text' }
    | { kind: 'number', min?: number, max?: number, step?: number }
    | { kind: 'color' }
    | { kind: 'json' }

/** A literal a default or an option can be. */
export type DocValue = string | number | boolean | null

/** What a type allows: its literals, and whether it takes any string, number or boolean, or something else. */
interface Parts {
    literals: DocValue[]
    string: boolean
    number: boolean
    boolean: boolean
    other: boolean
}

const none = (): Parts => ({ literals: [], string: false, number: false, boolean: false, other: false })

function merge(a: Parts, b: Parts): Parts {
    return {
        literals: [...a.literals, ...b.literals.filter((value) => !a.literals.includes(value))],
        string: a.string || b.string,
        number: a.number || b.number,
        boolean: a.boolean || b.boolean,
        other: a.other || b.other
    }
}

/** A type's parts by the checker, which reduces e.g. `'basic' | string` to `string`. */
function partsOfType(type: ts.Type): Parts {
    if (type.isUnion() && !(type.flags & ts.TypeFlags.Boolean)) {
        return type.types.map(partsOfType).reduce(merge, none())
    }
    const parts = none()
    if (type.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null | ts.TypeFlags.Void)) {
        return parts
    }
    if (type.isStringLiteral() || type.isNumberLiteral()) {
        parts.literals.push(type.value)
    } else if (type.flags & (ts.TypeFlags.Boolean | ts.TypeFlags.BooleanLiteral)) {
        parts.boolean = true
    } else if (type.flags & ts.TypeFlags.String) {
        parts.string = true
    } else if (type.flags & ts.TypeFlags.Number) {
        parts.number = true
    } else {
        parts.other = true
    }
    return parts
}

/**
 * A type's parts as it's written, through the aliases it names, so a union keeps the literals the checker would reduce
 * away, e.g. `NbComponentStatus | string`.
 */
function partsOfNode(node: ts.TypeNode, checker: ts.TypeChecker, seen = new Set<ts.Node>()): Parts {
    if (ts.isUnionTypeNode(node)) {
        return node.types.map((member) => partsOfNode(member, checker, seen)).reduce(merge, none())
    }
    if (ts.isParenthesizedTypeNode(node)) {
        return partsOfNode(node.type, checker, seen)
    }
    // `string & {}`, which keeps a union's literals in editors, is any string.
    if (ts.isIntersectionTypeNode(node) && node.types.some((member) => member.kind === ts.SyntaxKind.StringKeyword)) {
        return { ...none(), string: true }
    }
    if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
        let symbol = checker.getSymbolAtLocation(node.typeName)
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) {
            symbol = checker.getAliasedSymbol(symbol)
        }
        const declaration = symbol?.declarations?.[0]
        if (declaration && ts.isTypeAliasDeclaration(declaration) && !declaration.typeParameters && !seen.has(declaration)) {
            seen.add(declaration)
            return partsOfNode(declaration.type, checker, seen)
        }
    }
    return partsOfType(checker.getTypeFromTypeNode(node))
}

/** The control a type's parts give, if any. */
function controlOfParts(parts: Parts): DocControl | undefined {
    const options = [...(parts.boolean ? [true, false] : []), ...parts.literals.filter((value) => value !== null)]
    if (parts.literals.length) {
        return { kind: 'select', options, ...(parts.string || parts.number ? { free: true } : {}) }
    }
    // A string or something else, e.g. a tooltip's text or template, or an icon's name or config: its text.
    if (parts.other) {
        return parts.string && !parts.number && !parts.boolean ? { kind: 'text' } : undefined
    }
    if (parts.boolean && !parts.string && !parts.number) {
        return { kind: 'boolean' }
    }
    if (parts.string && !parts.number && !parts.boolean) {
        return { kind: 'text' }
    }
    if (parts.number && !parts.string && !parts.boolean) {
        return { kind: 'number' }
    }
    return undefined
}

/** The control of an input whose value has the given type, written as `node` where the source writes it. */
export function inferControl(type: ts.Type | undefined, node: ts.TypeNode | undefined, checker: ts.TypeChecker): DocControl | undefined {
    const written = node && !isTypeParameter(node, checker) ? partsOfNode(node, checker) : undefined
    return controlOfParts(written ?? (type ? partsOfType(type) : { ...none(), other: true }))
}

/** Whether a type mentions a type parameter anywhere, e.g. `A | undefined`, which the owner fills in. */
function isTypeParameter(node: ts.Node, checker: ts.TypeChecker): boolean {
    const declaration = ts.isTypeReferenceNode(node) ? checker.getSymbolAtLocation(node.typeName)?.declarations?.[0] : undefined
    if (declaration && ts.isTypeParameterDeclaration(declaration)) {
        return true
    }
    return !!ts.forEachChild(node, (child) => isTypeParameter(child, checker) || undefined)
}

/** A `@control` tag's control, or `null` for `@control none`; none without the tag. */
export function controlHint(tags: CommentTag[]): DocControl | null | undefined {
    const tag = tags.find((item) => item.tag === 'control')
    if (!tag) {
        return undefined
    }
    const [kind, ...rest] = tag.text.trim().split(/\s+/)
    const text = rest.join(' ')
    switch (kind) {
        case 'none':
            return null
        case 'boolean':
        case 'text':
        case 'color':
        case 'json':
            return { kind }
        case 'number': {
            const [min, max, step] = rest.map(Number)
            return { kind: 'number', ...(rest.length ? { min, max, step: step || undefined } : {}) }
        }
        case 'select':
            return { kind: 'select', options: text.split(',').map((option) => literalText(option.trim())) }
        default:
            throw new Error(`Unknown @control "${tag.text}"; use none, boolean, text, number, color, json or select`)
    }
}

function literalText(text: string): string | number | boolean {
    return text === 'true' ? true : text === 'false' ? false : /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : text
}

/** The literal an expression is, e.g. an input's initial value, through a constant it names; none otherwise. */
export function literalOf(expression: ts.Expression | undefined, checker: ts.TypeChecker): DocValue | undefined {
    if (!expression) {
        return undefined
    }
    if (ts.isStringLiteralLike(expression)) {
        return expression.text
    }
    if (ts.isNumericLiteral(expression)) {
        return Number(expression.text)
    }
    if (ts.isPrefixUnaryExpression(expression) && expression.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(expression.operand)) {
        return -Number(expression.operand.text)
    }
    if (expression.kind === ts.SyntaxKind.TrueKeyword) {
        return true
    }
    if (expression.kind === ts.SyntaxKind.FalseKeyword) {
        return false
    }
    if (expression.kind === ts.SyntaxKind.NullKeyword) {
        return null
    }
    if (ts.isAsExpression(expression) || ts.isParenthesizedExpression(expression) || ts.isSatisfiesExpression(expression)) {
        return literalOf(expression.expression, checker)
    }
    if (ts.isIdentifier(expression) || ts.isPropertyAccessExpression(expression)) {
        const type = checker.getTypeAtLocation(expression)
        if (type.isStringLiteral() || type.isNumberLiteral()) {
            return type.value
        }
    }
    return undefined
}
