const layoutStart = `<nb-layout>

  <nb-layout-header fixed>
  <!-- Insert header here -->
  </nb-layout-header>

  <nb-layout-column>`

const layoutEnd = `  </nb-layout-column>

  <nb-layout-footer fixed>
  <!-- Insert footer here -->
  </nb-layout-footer>

</nb-layout>`

export function wrapInlineTemplateInLayout(template: string): string {
    return ` \`
${paddNotEmpty(layoutStart, 4)}
${padd(template, 4)}
${paddNotEmpty(layoutEnd, 4)}
    \``
}

export function wrapHtmlFileTemplateInLayout(template: string): string {
    return `${layoutStart}
${paddNotEmpty(withoutPlaceholder(template), 4)}
${layoutEnd}
`
}

/**
 * A new app's template without the page Angular puts in it as a placeholder, which it says can be replaced: what
 * follows it, e.g. the `router-outlet`, stays.
 */
export function withoutPlaceholder(template: string): string {
    const end = /<!--[ *]*End of Placeholder[ *]*-->\s*(<!--[ *]*-->\s*)?/.exec(template)
    if (!end || !template.includes('is only a placeholder')) {
        return template
    }
    return template.slice(end.index + end[0].length).trimEnd()
}

/** Indents each line of the text. */
function padd(text: string, paddLen: number): string {
    return text
        .split('\n')
        .map((line) => `${' '.repeat(paddLen)}${line}`)
        .join('\n')
}

/** Like `padd`, leaving empty lines empty. */
function paddNotEmpty(text: string, paddLen: number): string {
    return padd(text, paddLen).replace(/^ +$/gm, '')
}
