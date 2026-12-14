import {
    booleanAttribute,
    computed,
    contentChildren,
    DestroyRef,
    Directive,
    ElementRef,
    inject,
    input,
    signal,
    TemplateRef,
    viewChild,
    viewChildren
} from '@angular/core'
import { NB_DOCUMENT } from '@liquid-js/lyr-core/base'
import type { Code, Node, Root } from 'mdast'
import { RemarkTemplateDirective, RemarkTemplatesService } from 'ngx-remark'
import { NXT_HIGHLIGHT_OPTIONS } from 'nxt-highlightjs'

import { codeToCopy } from './copy-code'
import { prepareTree } from './markdown-tree'
import { injectNbMarkdownViewerTexts } from './texts'

/** A unified processor that parses markdown, with its plugins, e.g. `remark().use(remarkGfm)`. */
export interface NbMarkdownProcessor {
    parse(markdown: string): Node
    runSync(tree: Node): Node
}

/** HTML elements the markdown can use in a line of text, without their attributes. */
const htmlElements = new Set([
    'abbr',
    'b',
    'br',
    'cite',
    'code',
    'del',
    'em',
    'i',
    'ins',
    'kbd',
    'mark',
    's',
    'samp',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'var',
    'wbr'
])

const blockParents = new Set(['root', 'blockquote', 'listItem', 'footnoteDefinition'])

/** How long a copy button shows that it copied, or couldn't, in milliseconds. */
const copyFeedbackDuration = 1500

let nextId = 0

/**
 * What `nb-markdown-renderer` and `nb-markdown-viewer` share: the markdown's syntax tree and the templates that render
 * it. They differ in the processor they parse with and in their styles. Each provides its own `RemarkTemplatesService`,
 * so templates put in it, and the templates' own content, find its templates.
 */
@Directive()
export abstract class NbMarkdownRendering {
    /**
     * The markdown to show.
     *
     * @sample
     * ## Release notes
     *
     * - **Faster** start-up
     * - A _dark_ theme
     * - Fixes for `nb-select`, see [the changelog](https://example.com)
     *
     * ```sh
     * $ npm update
     * ```
     */
    readonly markdown = input('')
    /**
     * Gives each block of the document, e.g. a paragraph or a list, the direction of its own text (`dir="auto"`), for
     * text in more than one direction; `false` by default.
     */
    readonly autoDirection = input(false, { transform: booleanAttribute })
    /**
     * Gives each code block a button beside it that copies its code; `false` by default. A shell block (`sh`, `shell`,
     * `bash`, `zsh` or `console`) whose first line starts with a prompt, `$ ` or `> `, copies only its commands, without
     * the prompts and the lines of output. For a moment after a click, the button shows a check mark, or a warning
     * when the browser doesn't allow copying, and screen readers announce which. An app that draws code in its own
     * way, e.g. with a directive of its own on the `code`, gives a `codeBlock` template, which keeps the button beside
     * it, where a `code` template replaces the block and its button.
     */
    readonly copyCode = input(false, { transform: booleanAttribute })

    /** The markdown's syntax tree, as its templates render it. */
    readonly tree = computed(() => {
        const processor = this.parser()
        return prepareTree(processor.runSync(processor.parse(this.markdown())) as Root)
    })

    protected readonly id = `nb-markdown-${nextId++}`
    protected readonly texts = injectNbMarkdownViewerTexts()
    protected readonly htmlElements = htmlElements
    protected readonly blockParents = blockParents
    protected readonly element = inject<ElementRef<HTMLElement>>(ElementRef)
    /** Whether the app loads highlight.js for code, the same on the server and in the browser. */
    protected readonly highlighting = !!inject(NXT_HIGHLIGHT_OPTIONS, { optional: true })
    protected readonly defaultTemplates = viewChildren(RemarkTemplateDirective)
    protected readonly customTemplates = contentChildren(RemarkTemplateDirective)
    /** The app's `codeBlock` template, which draws a code block's code in place of the default, beside its button. */
    protected readonly appCodeBlock = computed(() => this.customTemplates().find((template) => template.nodeType() === 'codeBlock')?.template)
    protected readonly fallback = viewChild.required<TemplateRef<unknown>>('fallback')
    /** The code block copied last, and whether it was, while its button shows it. */
    protected readonly copied = signal<{ node: Code, done: boolean } | undefined>(undefined)
    /** What the live region tells screen readers about the last copy. */
    protected readonly announcement = signal('')

    private readonly document = inject(NB_DOCUMENT)
    private copiedTimeout?: ReturnType<typeof setTimeout>

    constructor() {
        inject(DestroyRef).onDestroy(() => clearTimeout(this.copiedTimeout))

        // A node without a template, e.g. of a plugin, shows its content.
        inject(RemarkTemplatesService).templates = computed(() => {
            const templates: Record<string, TemplateRef<unknown> | undefined> = {}
            for (const template of [...this.defaultTemplates(), ...this.customTemplates()]) {
                templates[template.nodeType()] = template.template
            }
            const fallback = this.fallback()
            return new Proxy(templates, { get: (target, type: string) => target[type] ?? fallback })
        })
    }

    /** The processor the markdown is parsed with. */
    protected abstract parser(): NbMarkdownProcessor

    /** `auto` for a block of the document, with `autoDirection`, which a block in a quote or a list shares. */
    protected direction(parent: Node) {
        return this.autoDirection() && parent.type === 'root' ? 'auto' : null
    }

    protected footnoteId(identifier: string, reference = false) {
        return `${this.id}-${reference ? 'fnref' : 'fn'}-${identifier}`
    }

    /** How a code block's copy button shows the last copy: `copied`, `failed`, or neither. */
    protected copyState(node: Code) {
        const copied = this.copied()
        if (copied?.node !== node) {
            return undefined
        }
        return copied.done ? 'copied' : 'failed'
    }

    protected async copy(node: Code) {
        const done = await this.writeToClipboard(codeToCopy(node.value, node.lang))
        const texts = this.texts()
        this.copied.set({ node, done })
        this.announcement.set(done ? texts.codeCopied : texts.copyFailed)
        clearTimeout(this.copiedTimeout)
        this.copiedTimeout = setTimeout(() => {
            this.copied.set(undefined)
            // Empty again, so copying once more is announced again.
            this.announcement.set('')
        }, copyFeedbackDuration)
    }

    /** Whether the text was copied: the browser may not allow it, e.g. on a page served over HTTP. */
    private async writeToClipboard(text: string) {
        const clipboard = this.document.defaultView?.navigator.clipboard
        if (!clipboard) {
            return false
        }
        try {
            await clipboard.writeText(text)
            return true
        } catch {
            return false
        }
    }

    /** Moves to a footnote in the page, whose address the document's base would otherwise change. */
    protected showFootnote(event: Event, id: string) {
        const target = this.element.nativeElement.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
        if (target) {
            event.preventDefault()
            target.scrollIntoView()
        }
    }
}
