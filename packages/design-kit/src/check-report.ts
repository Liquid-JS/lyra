import { CHECK_KIND_ORDER, type StoredCheck } from './kit.ts'

/** What a check report says about the design besides its findings. */
export interface CheckReportMeta {
    /** The design's file name. */
    design: string
    /** The theme the design records, if it has one. */
    theme?: { name: string, id: string, base: string }
    /** The checked boards a saved file holds, by ID, with how many layers each holds now. */
    boardsNow?: Record<string, number>
}

/**
 * The checked boards with layers added or removed since the check, or gone, by name: their layers counted again in the
 * saved file. A board whose layers only changed, e.g. a text edited, keeps its count.
 */
export function changedBoards(stored: StoredCheck, boardsNow: Record<string, number> | undefined): string[] {
    if (!stored.boards || !boardsNow) {
        return []
    }
    return Object.entries(stored.boards)
        .filter(([id, board]) => boardsNow[id] !== board.layers)
        .map(([, board]) => board.name)
}

/** A table cell's text: on one line, its pipes escaped. */
const cell = (text: string) => text.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|')

/** A row's layers' IDs, the first few, as the JSON lists them all. */
const layerIds = (ids: string[]) => `${ids.slice(0, 3).map((id) => `\`${id}\``).join(' ')}${ids.length > 3 ? ` and ${ids.length - 3} more` : ''}`

/**
 * A design's check as Markdown, for whoever builds it without Sketch: the counts, the boards changed since, and every
 * row the Check page lists, of each kind in the page's order, with what to use in the app.
 */
export function checkMarkdown(stored: StoredCheck, meta: CheckReportMeta): string {
    const lines = [`# Check of ${meta.design}`, '']
    lines.push(`Checked ${stored.checked.replace('T', ' ').replace(/\.\d+Z$/, ' UTC')}${meta.theme ? `, in the theme ${meta.theme.name} (\`${meta.theme.id}\`, over \`${meta.theme.base}\`)` : ''}.`)
    const changed = changedBoards(stored, meta.boardsNow)
    if (changed.length) {
        lines.push('', `These boards gained or lost layers after the check, so what it says of them may be out of date; check the design again and save it: ${changed.join(', ')}.`)
    }
    const rank = (kind: string) => (CHECK_KIND_ORDER.includes(kind) ? CHECK_KIND_ORDER.indexOf(kind) : CHECK_KIND_ORDER.length)
    const kinds = Object.keys(stored.counts).sort((a, b) => rank(a) - rank(b))
    lines.push('', '| What | Findings |', '| --- | --- |', ...kinds.map((kind) => `| ${kind} | ${stored.counts[kind]} |`))
    for (const kind of kinds) {
        const rows = stored.rows.filter((row) => row.kind === kind)
        lines.push('', `## ${kind}`, '', '| Where | On | What | In the app | Layers |', '| --- | --- | --- | --- | --- |')
        for (const row of rows) {
            const on = `${row.boards.join(', ')}${row.count > 1 ? ` (${row.count})` : ''}`
            lines.push(`| ${cell(row.where || row.boards[0] || '')} | ${cell(on)} | ${cell(row.detail)} | ${cell(row.app)} | ${layerIds(row.ids)} |`)
        }
    }
    return `${lines.join('\n')}\n`
}

/** A design's check as JSON, the stored check with the design, its theme and the boards changed since. */
export function checkJson(stored: StoredCheck, meta: CheckReportMeta): string {
    const { boards: _boards, ...check } = stored
    return `${JSON.stringify({ design: meta.design, ...(meta.theme ? { theme: meta.theme } : {}), changedBoards: changedBoards(stored, meta.boardsNow), ...check }, null, 2)}\n`
}
