import { injectNbTexts, NbLocalize } from '@liquid-js/lyr-core/base'

/** @internal */
declare const $localize: NbLocalize

/**
 * The texts of the markdown viewer. `provideNbTexts({ markdownViewer: { ... } })` changes them, and they're translated
 * with Angular's i18n, as `$localize` messages with ids like `@@nb.markdownViewer.footnotes`.
 */
export interface NbMarkdownViewerTexts {
    /** Names the footnotes at the end of the text. */
    footnotes: string
    /** Names the link at the end of a footnote back to where the text refers to it. */
    backToText: string
    /** Names a code block's copy button, with `copyCode`. */
    copyCode: string
    /** Names the copy button, and is announced, once the code is copied. */
    codeCopied: string
    /** Names the copy button, and is announced, when the browser doesn't let the code be copied. */
    copyFailed: string
}

declare module '@liquid-js/lyr-core/base' {
    interface NbTexts {
        markdownViewer: NbMarkdownViewerTexts
    }
}

/** @internal */
export function injectNbMarkdownViewerTexts() {
    return injectNbTexts('markdownViewer', () => ({
        footnotes: $localize`:@@nb.markdownViewer.footnotes:Footnotes`,
        backToText: $localize`:@@nb.markdownViewer.backToText:Back to the text`,
        copyCode: $localize`:@@nb.markdownViewer.copyCode:Copy the code`,
        codeCopied: $localize`:@@nb.markdownViewer.codeCopied:Copied`,
        copyFailed: $localize`:@@nb.markdownViewer.copyFailed:Couldn't copy. Select the code and copy it.`
    }))
}
