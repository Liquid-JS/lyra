import { Component, PLATFORM_ID, signal, ViewEncapsulation } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { RemarkModule } from 'ngx-remark'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'

import { NbThemeModule } from '@liquid-js/lyr-core'
import { NbMarkdownProcessor, NbMarkdownRendererComponent } from '@liquid-js/lyr-extras/markdown-renderer'

const withTables: NbMarkdownProcessor = remark().use(remarkGfm).freeze()
const plain: NbMarkdownProcessor = remark().freeze()

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr">
      <nb-markdown-renderer [markdown]="markdown()" [processor]="processor()" [copyCode]="copyCode()">
        <a *remarkTemplate="'link'; let node" class="custom" [href]="node.url"><strong [remarkNode]="node"></strong></a>
      </nb-markdown-renderer>
    </div>
  `,
    styleUrl: '../../styles/spec-theme.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMarkdownRendererComponent, RemarkModule]
})
class RendererHostComponent {
    readonly markdown = signal(
        ["It's a [link](https://example.com) -- not a dash.", '', '| a | b |', '| - | - |', '| 1 | 2 |'].join('\n')
    )
    readonly processor = signal(withTables)
    readonly copyCode = signal(false)
}

@Component({
    template: `
    <div class="nb-theme-default" dir="ltr">
      <nb-markdown-renderer [markdown]="markdown" [processor]="plain" [copyCode]="copyCode()">
        <div *remarkTemplate="'codeBlock'; let node" class="app-code"><pre><code>{{ node.value }}</code></pre></div>
      </nb-markdown-renderer>
    </div>
  `,
    styleUrl: '../../styles/spec-theme.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMarkdownRendererComponent, RemarkModule]
})
class CodeBlockHostComponent {
    readonly markdown = '```sh\nnpm install\n```'
    readonly plain = plain
    readonly copyCode = signal(true)
}

const render = async (fixture: ComponentFixture<unknown>) => {
    fixture.detectChanges()
    await fixture.whenStable()
}

describe('NbMarkdownRendererComponent', () => {
    let fixture: ComponentFixture<RendererHostComponent>
    let element: HTMLElement

    const setup = async (platform: string) => {
        TestBed.configureTestingModule({
            imports: [NbThemeModule.forRoot()],
            providers: [{ provide: PLATFORM_ID, useValue: platform }]
        })
        fixture = TestBed.createComponent(RendererHostComponent)
        element = fixture.nativeElement.querySelector('nb-markdown-renderer')
        await render(fixture)
    }

    afterEach(() => fixture.destroy());

    ['browser', 'server'].forEach((platform) => {
        it(`should render with the app's processor and templates, unstyled, in the ${platform}`, async () => {
            await setup(platform)

            // The app's processor: GitHub's tables, and the text's plain characters as they are.
            expect(element.querySelector('.uf-contents > table td')?.textContent).toBe('1')
            expect(element.querySelector('.uf-contents > p')?.textContent).toBe("It's a link -- not a dash.")
            // The app's template, with the node's content in an element of its own.
            const link = element.querySelector<HTMLAnchorElement>('a.custom')
            expect(link?.getAttribute('href')).toBe('https://example.com')
            expect(link?.querySelector('strong')?.textContent).toBe('link')
            // None of the viewer's styling.
            expect(element.classList).not.toContain('nb-markdown')
        })
    })

    it('should parse again with another processor', async () => {
        await setup('browser')
        expect(element.querySelector('table')).not.toBeNull()

        fixture.componentInstance.processor.set(plain)
        await render(fixture)

        // Without remark-gfm, the table is a paragraph of text.
        expect(element.querySelector('table')).toBeNull()
        expect(element.querySelector('.uf-contents')?.textContent).toContain('| a | b |')
    })

    it('should lay out a code block beside its copy button, with copyCode, and leave the rest to the app', async () => {
        await setup('browser')
        fixture.componentInstance.copyCode.set(true)
        fixture.componentInstance.markdown.set('```ts\nconst answer = 42;\n```')
        await render(fixture)

        const block = element.querySelector('.uf-contents > .nb-markdown-code') as HTMLElement
        expect(getComputedStyle(block).display).toBe('flex')
        expect(block.querySelector(':scope > pre')?.textContent).toBe('const answer = 42;')
        expect(block.querySelector(':scope > button.nb-markdown-copy')?.getAttribute('aria-label')).toBe('Copy the code')
        expect(getComputedStyle(block).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    })

    it('should draw the code with the app\'s codeBlock template, beside the copy button with copyCode', async () => {
        TestBed.configureTestingModule({ imports: [NbThemeModule.forRoot()] })
        const host = TestBed.createComponent(CodeBlockHostComponent)
        await render(host)
        const root = host.nativeElement as HTMLElement

        const block = root.querySelector('.uf-contents > .nb-markdown-code') as HTMLElement
        expect(block.querySelector(':scope > .app-code')?.textContent).toBe('npm install')
        expect(block.querySelector(':scope > button.nb-markdown-copy')).not.toBeNull()

        host.componentInstance.copyCode.set(false)
        await render(host)
        expect(root.querySelector('.uf-contents > .app-code')?.textContent).toBe('npm install')
        expect(root.querySelector('button.nb-markdown-copy')).toBeNull()
        host.destroy()
    })
})
