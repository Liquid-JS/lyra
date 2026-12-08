/** The themes an example in a docs page can show in; the default one's variables come with the page. */
export const EXAMPLE_THEMES = ['default', 'dark', 'cosmic', 'corporate', 'material-light', 'material-dark'] as const

export type NgdExampleTheme = (typeof EXAMPLE_THEMES)[number]

/** The themes' stylesheets loading or loaded, which a theme's examples share. */
const loads = new Map<NgdExampleTheme, Promise<boolean>>()

/**
 * Links a theme's stylesheet, `example-theme-<name>.css`, once, and resolves whether its variables apply. One that
 * fails to load is linked again next time.
 */
export function loadExampleTheme(document: Document, theme: NgdExampleTheme): Promise<boolean> {
    if (theme === 'default') {
        return Promise.resolve(true)
    }
    const id = `example-theme-${theme}`
    const linked = document.getElementById(id) as HTMLLinkElement | null
    if (linked?.sheet) {
        return Promise.resolve(true)
    }
    let load = loads.get(theme)
    if (!load) {
        linked?.remove()
        const link = document.createElement('link')
        link.id = id
        link.rel = 'stylesheet'
        link.href = `${id}.css`
        load = new Promise<boolean>((resolve) => {
            link.addEventListener('load', () => resolve(true), { once: true })
            link.addEventListener('error', () => {
                link.remove()
                loads.delete(theme)
                resolve(false)
            }, { once: true })
        })
        loads.set(theme, load)
        document.head.appendChild(link)
    }
    return load
}
