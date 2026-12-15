import type { NgdDocMember, NgdPreparedComponent, NgdTabs } from '../docs.model'

/**
 * What the docs pages' generator (scripts/docs/pages.ts) and the app share: what a page's frame shows, and which of a
 * component page's tabs a class has something for. Node runs it there, so it imports nothing decorated.
 */

/** A part of an article or an overview's text, between its rules, `---`, with the heading it's linked by. */
export interface NgdMdSection {
    fragment: string
    source: string
    title: string
}

/** What a page's frame shows around its blocks: its heading, tabs, table of contents and pager. */
export interface NgdPageFrame {
    type: 'page' | 'tabs'
    name: string
    /** Its route after the area, as `forms_button`, which the pager finds it by. */
    slag: string
    /** For search engines and link previews: a component's summary, or an article's text. */
    description?: string
    /** A component page's tabs, each shown or not. */
    tabs?: NgdTabs
    /** The table of contents beside the page, if it has one: what it lists, and its heading. */
    toc?: { selector: string, title: string }
}

/**
 * Whether a member is part of the API the docs show. Inherited members are: a component's inputs often come from a
 * base class, e.g. the button's, which has no page of its own. The generator leaves out protected and private ones.
 */
export function isPublic(member: NgdDocMember): boolean {
    return !member.isDocsPrivate
}

export function hasOverview(component: Pick<NgdPreparedComponent, 'overview'>): boolean {
    return component.overview.length > 0
}

export function hasExamples(component: Pick<NgdPreparedComponent, 'liveExamples'>): boolean {
    return component.liveExamples.length > 0
}

export function hasTheme(component: Pick<NgdPreparedComponent, 'styles'>): boolean {
    return component.styles.length > 0
}

export function hasProps(component: Pick<NgdPreparedComponent, 'props'>): boolean {
    return component.props.some(isPublic)
}

/** Whether it has a public method the docs describe. */
export function hasMethods(component: Pick<NgdPreparedComponent, 'methods'>): boolean {
    return component.methods.filter(isPublic).some((method) => method.shortDescription || method.description)
}

export function hasApi(component: Pick<NgdPreparedComponent, 'props' | 'methods'>): boolean {
    return hasMethods(component) || hasProps(component)
}

/** A component page's tabs, each shown where one of its classes has something for it. */
export function pageTabs(source: NgdPreparedComponent[]): NgdTabs {
    return {
        overview: source.some(hasOverview),
        api: source.some(hasApi),
        theme: source.some(hasTheme),
        examples: source.some(hasExamples)
    }
}
