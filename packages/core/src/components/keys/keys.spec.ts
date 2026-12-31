import { Component, inject, InjectionToken, input, signal } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'

import {
    bindNbKeys,
    describeNbKeys,
    injectNbKeys,
    NbContextMenuDirective,
    NbKeysDefaults,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbKeysScopeDirective,
    NbMenuComponent,
    NbMenuItem,
    NbMenuService,
    provideNbComponentDefaults,
    provideNbMenu,
    provideNbTheme
} from '@liquid-js/lyr-core'

const press = (key: string, init: KeyboardEventInit = {}, target: EventTarget = document.activeElement ?? document.body) => {
    const code = /^[a-z]$/i.test(key) ? `Key${key.toUpperCase()}` : key
    const event = new KeyboardEvent('keydown', { key, code, bubbles: true, cancelable: true, ...init })
    target.dispatchEvent(event)
    return event
}

describe('describeNbKeys', () => {
    it('should write Mod as each platform does', () => {
        expect(describeNbKeys('Mod+K', 'apple')).toEqual(expect.objectContaining({ label: '⌘K', aria: 'Meta+K' }))
        expect(describeNbKeys('Mod+K', 'windows')).toEqual(expect.objectContaining({ label: 'Ctrl+K', aria: 'Control+K' }))
        expect(describeNbKeys('Mod+Alt+Shift+Ctrl+K', 'apple')?.label).toBe('⌃⌥⇧⌘K')
        expect(describeNbKeys('Alt+Shift+Mod+K', 'linux')?.label).toBe('Ctrl+Alt+Shift+K')
    })

    it('should name keys as each platform does', () => {
        expect(describeNbKeys('Mod+Backspace', 'apple')?.label).toBe('⌘⌫')
        expect(describeNbKeys('Delete', 'apple')?.label).toBe('⌦')
        expect(describeNbKeys('Delete', 'windows')).toEqual(expect.objectContaining({ label: 'Del', aria: 'Delete' }))
        expect(describeNbKeys('Shift+Enter', 'apple')?.label).toBe('⇧↩')
        expect(describeNbKeys('Mod+Plus', 'windows')).toEqual(expect.objectContaining({ label: 'Ctrl+Plus', aria: 'Control+Plus' }))
    })

    it('should give a standard action its established keys on each platform', () => {
        expect(describeNbKeys({ action: 'redo' }, 'apple')?.label).toBe('⇧⌘Z')
        expect(describeNbKeys({ action: 'redo' }, 'windows')).toEqual(
            expect.objectContaining({ label: 'Ctrl+Y', aria: 'Control+Y Control+Shift+Z' })
        )
        expect(describeNbKeys({ action: 'findNext' }, 'windows')?.label).toBe('F3')
        expect(describeNbKeys({ action: 'delete' }, 'apple')?.label).toBe('⌘⌫')
        expect(describeNbKeys({ action: 'preferences' }, 'windows')).toBeUndefined()
    })

    it('should take a platform\'s own keys first, then the app\'s for the action, the action\'s, then the binding\'s', () => {
        const app = { find: { windows: 'Mod+E' } }
        // Per use, over the app's.
        expect(describeNbKeys({ action: 'find', windows: 'Mod+F F3' }, 'windows', app)?.aria).toBe('Control+F F3')
        // The app's, over the action's.
        expect(describeNbKeys({ action: 'find' }, 'windows', app)?.label).toBe('Ctrl+E')
        // The action's, where the app gives none.
        expect(describeNbKeys({ action: 'find' }, 'apple', app)?.label).toBe('⌘F')
        // The binding's neutral keys, but its own on a platform, or none there.
        const search = { keys: 'Mod+K', apple: 'Mod+Shift+O', linux: null }
        expect(describeNbKeys(search, 'apple')?.label).toBe('⇧⌘O')
        expect(describeNbKeys(search, 'windows')?.label).toBe('Ctrl+K')
        expect(describeNbKeys(search, 'linux')).toBeUndefined()
    })
})

@Component({
    template: `
    <div class="nb-theme-default">
      <input id="search" type="search" nbKeys="Mod+K" aria-label="Search">
      <kbd [nbKeysLabel]="'Mod+K'"></kbd>
      <button type="button" id="save" [nbKeys]="{ action: 'save' }" [disabled]="saveDisabled()" (click)="saves = saves + 1">Save</button>
      <nb-menu [items]="items" />
      <div id="area" tabindex="0" [nbContextMenu]="areaItems" nbContextMenuTrigger="contextmenu" nbContextMenuTag="area">Area</div>
      <button type="button" id="other">Other</button>
    </div>`,
    imports: [NbKeysDirective, NbKeysLabelDirective, NbMenuComponent, NbContextMenuDirective]
})
class KeysHostComponent {
    readonly saveDisabled = signal(false)
    saves = 0
    readonly keys = injectNbKeys()
    readonly items: NbMenuItem[] = [
        { title: 'Undo', keys: { action: 'undo' } },
        { title: 'Redo', keys: { action: 'redo' } },
        { title: 'Archive', keys: 'Mod+Shift+A', disabled: true },
        { title: 'Old', shortcut: 'Ctrl+O' }
    ]

    readonly areaItems: NbMenuItem[] = [{ title: 'Rename', keys: { action: 'rename' } }]
}

describe('keyboard shortcuts', () => {
    const setUp = async (keys: NbKeysDefaults) => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([]), provideNbComponentDefaults({ keys })]
        })
        const fixture = TestBed.createComponent(KeysHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const clicks = new Array<string>()
        TestBed.inject(NbMenuService).onItemClick().subscribe(({ item, tag }) => clicks.push(`${tag ?? ''}:${item.title}`))
        const element = (selector: string) => fixture.nativeElement.querySelector(selector) as HTMLElement
        return { fixture, clicks, element }
    }

    afterEach(() => document.querySelectorAll('[ng-version]').forEach((element) => element.remove()))

    it('should show and run shortcuts as the platform does', async () => {
        const { fixture, clicks, element } = await setUp({ platform: 'windows', show: true })
        expect(element('kbd').textContent).toBe('Ctrl+K')
        expect(element('kbd').getAttribute('aria-hidden')).toBe('true')
        expect(element('#search').getAttribute('aria-keyshortcuts')).toBe('Control+K')

        element('#other').focus()
        expect(press('k', { ctrlKey: true }).defaultPrevented).toBe(true)
        expect(document.activeElement).toBe(element('#search'))

        // A text field keeps its own keys, e.g. Ctrl+Z, but Ctrl+S isn't one of them.
        expect(press('z', { ctrlKey: true }).defaultPrevented).toBe(false)
        press('s', { ctrlKey: true })
        expect(fixture.componentInstance.saves).toBe(1)

        element('#other').focus()
        press('y', { ctrlKey: true })
        press('z', { ctrlKey: true, shiftKey: true })
        expect(clicks).toEqual([':Redo', ':Redo'])
        // ⌘Y isn't Ctrl+Y.
        expect(press('y', { metaKey: true }).defaultPrevented).toBe(false)
        // A disabled item's and button's don't work.
        press('a', { ctrlKey: true, shiftKey: true })
        fixture.componentInstance.saveDisabled.set(true)
        fixture.detectChanges()
        press('s', { ctrlKey: true })
        expect(clicks).toEqual([':Redo', ':Redo'])
        expect(fixture.componentInstance.saves).toBe(1)

        const shortcuts = Array.from(fixture.nativeElement.querySelectorAll('nb-menu .menu-shortcut'), (span: Element) => span.textContent?.trim())
        expect(shortcuts).toEqual(['Ctrl+Z', 'Ctrl+Y', 'Ctrl+Shift+A', 'Ctrl+O'])
        const redo = element('nb-menu a[title="Redo"]')
        expect(redo.getAttribute('aria-keyshortcuts')).toBe('Control+Y Control+Shift+Z')
    })

    it('should run a context menu\'s item\'s shortcut while its host has the focus', async () => {
        const { clicks, element } = await setUp({ platform: 'windows', show: true })
        element('#other').focus()
        press('F2')
        expect(clicks).toEqual([])
        element('#area').focus()
        press('F2')
        expect(clicks).toEqual(['area:Rename'])
    })

    it('should write the keys Apple\'s way, and hide them where shortcuts don\'t show', async () => {
        const { fixture, element } = await setUp({ platform: 'apple', show: false })
        expect(element('kbd').hidden).toBe(true)
        expect(element('#search').getAttribute('aria-keyshortcuts')).toBe('Meta+K')
        const shortcuts = Array.from(fixture.nativeElement.querySelectorAll('nb-menu .menu-shortcut'), (span: Element) => span.textContent?.trim())
        // The app's own text shows wherever the item does.
        expect(shortcuts).toEqual(['Ctrl+O'])
        element('#other').focus()
        press('k', { metaKey: true })
        expect(document.activeElement).toBe(element('#search'))
    })

    it('should take the app\'s keys for a standard action', async () => {
        const { fixture, clicks, element } = await setUp({ platform: 'windows', show: true, actions: { redo: { windows: 'Mod+Shift+Z' } } })
        expect(element('nb-menu a[title="Redo"]').getAttribute('aria-keyshortcuts')).toBe('Control+Shift+Z')
        element('#other').focus()
        expect(press('y', { ctrlKey: true }).defaultPrevented).toBe(false)
        press('z', { ctrlKey: true, shiftKey: true })
        expect(clicks).toEqual([':Redo'])
        expect(fixture.componentInstance.keys().describe({ action: 'redo', windows: 'Mod+Y' })?.label).toBe('Ctrl+Y')
    })
})

@Component({
    template: `
    <div class="nb-theme-default">
      <input id="search" type="search" nbKeys="Mod+K" aria-label="Search">
      <button type="button" id="save" [nbKeys]="{ action: 'save' }" (click)="log.push('save')">Save</button>
      <section id="editor" nbKeysScope>
        <textarea id="text" aria-label="Text"></textarea>
        <button type="button" id="bold" nbKeys="Mod+B" (click)="log.push('bold')">Bold</button>
        <button type="button" id="link" nbKeys="Mod+K" (click)="log.push('link')">Link</button>
        <button type="button" id="more" [nbContextMenu]="editorItems" nbContextMenuTag="editor">More</button>
        <p id="words">Words, which can't take the focus.</p>
      </section>
      <section id="notes" nbKeysScope>
        <textarea id="note" aria-label="Note"></textarea>
      </section>
      <button type="button" id="other">Other</button>
    </div>`,
    imports: [NbKeysDirective, NbKeysScopeDirective, NbContextMenuDirective]
})
class ScopesHostComponent {
    readonly log = new Array<string>()
    readonly editorItems: NbMenuItem[] = [{ title: 'Format', keys: 'Mod+Shift+F' }]
}

describe('keyboard shortcut scopes', () => {
    let fixture: ComponentFixture<ScopesHostComponent>
    let clicks: string[]
    const element = (selector: string) => document.querySelector(selector) as HTMLElement
    const log = () => fixture.componentInstance.log

    beforeEach(async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbMenu(), provideRouter([]), provideNbComponentDefaults({ keys: { platform: 'windows', show: true } })]
        })
        fixture = TestBed.createComponent(ScopesHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        clicks = []
        TestBed.inject(NbMenuService).onItemClick().subscribe(({ item, tag }) => clicks.push(`${tag ?? ''}:${item.title}`))
    })

    afterEach(() => (fixture.nativeElement as HTMLElement).remove())

    it('should run an editor\'s shortcuts only with the focus in it, and the page\'s anywhere', () => {
        element('#other').focus()
        press('b', { ctrlKey: true })
        press('f', { ctrlKey: true, shiftKey: true })
        expect(log()).toEqual([])
        expect(clicks).toEqual([])

        // In the editor, typing: its keys and its menu's work, as do the page's it doesn't bind.
        element('#text').focus()
        press('b', { ctrlKey: true })
        press('f', { ctrlKey: true, shiftKey: true })
        press('s', { ctrlKey: true })
        expect(log()).toEqual(['bold', 'save'])
        expect(clicks).toEqual(['editor:Format'])

        // A scope beside it doesn't see its keys.
        element('#note').focus()
        press('b', { ctrlKey: true })
        expect(log()).toEqual(['bold', 'save'])
    })

    it('should let an editor\'s keys win over the page\'s', () => {
        element('#other').focus()
        press('k', { ctrlKey: true })
        expect(document.activeElement).toBe(element('#search'))
        expect(log()).toEqual([])

        element('#text').focus()
        press('k', { ctrlKey: true })
        expect(log()).toEqual(['link'])
        expect(document.activeElement).toBe(element('#text'))
    })

    it('should count a click on what can\'t take the focus, and the editor\'s open menu, as in it', async () => {
        element('#words').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
        ;(document.activeElement as HTMLElement | null)?.blur()
        press('b', { ctrlKey: true }, document.body)
        expect(log()).toEqual(['bold'])

        element('#more').click()
        fixture.detectChanges()
        await fixture.whenStable()
        const menuItem = document.querySelector<HTMLElement>('nb-context-menu a[title="Format"]')
        expect(menuItem).toBeTruthy()
        menuItem?.focus()
        press('b', { ctrlKey: true })
        expect(log()).toEqual(['bold', 'bold'])
    })
})

const EDITOR_LOG = new InjectionToken<string[]>('editor log')

/** An editor that's a scope of its own, as an app's editor component would be, binding the same keys in each copy. */
@Component({
    selector: 'nb-test-editor',
    template: '<textarea [attr.aria-label]="name()"></textarea><button type="button" class="more" [nbContextMenu]="items" [nbContextMenuTag]="name()">More</button>',
    hostDirectives: [NbKeysScopeDirective],
    imports: [NbContextMenuDirective]
})
class TestEditorComponent {
    readonly name = input('')
    readonly log = inject(EDITOR_LOG)
    readonly items: NbMenuItem[] = [{ title: 'Format', keys: 'Mod+Shift+F' }]

    constructor() {
        bindNbKeys('Mod+B', () => this.log.push(`${this.name()}:bold`))
    }
}

@Component({
    template: `
    <div class="nb-theme-default">
      <nb-test-editor id="first" name="first" />
      <nb-test-editor id="second" name="second" />
      <button type="button" id="other">Other</button>
    </div>`,
    imports: [TestEditorComponent]
})
class EditorsHostComponent {
    readonly log = inject(EDITOR_LOG)

    constructor() {
        bindNbKeys('Mod+K', () => this.log.push('search'))
    }
}

describe('keyboard shortcuts of several editors', () => {
    it('should run only the active editor\'s, and the page\'s with none active', async () => {
        const log = new Array<string>()
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme(), provideNbMenu(), provideRouter([]), { provide: EDITOR_LOG, useValue: log },
                provideNbComponentDefaults({ keys: { platform: 'windows' } })
            ]
        })
        const fixture = TestBed.createComponent(EditorsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const clicks = new Array<string>()
        TestBed.inject(NbMenuService).onItemClick().subscribe(({ item, tag }) => clicks.push(`${tag ?? ''}:${item.title}`))
        const element = (selector: string) => document.querySelector(selector) as HTMLElement

        // None active: theirs don't run, the page's does.
        element('#other').focus()
        press('b', { ctrlKey: true })
        press('f', { ctrlKey: true, shiftKey: true })
        press('k', { ctrlKey: true })
        expect(log).toEqual(['search'])
        expect(clicks).toEqual([])

        // The focus in the second: only the second's, for its keys and its menu's, and the page's still.
        element('#second textarea').focus()
        press('b', { ctrlKey: true })
        press('f', { ctrlKey: true, shiftKey: true })
        press('k', { ctrlKey: true })
        expect(log).toEqual(['search', 'second:bold', 'search'])
        expect(clicks).toEqual(['second:Format'])

        // The first's menu open, with the focus in it: the first's.
        element('#first .more').click()
        fixture.detectChanges()
        await fixture.whenStable()
        document.querySelector<HTMLElement>('nb-context-menu a[title="Format"]')?.focus()
        press('b', { ctrlKey: true })
        expect(log).toEqual(['search', 'second:bold', 'search', 'first:bold'])
        ;(fixture.nativeElement as HTMLElement).remove()
    })
})

@Component({ template: '<textarea aria-label="Text"></textarea>' })
class LayoutsHostComponent {
    readonly log = new Array<string>()

    constructor() {
        bindNbKeys('Mod+B', () => this.log.push('bold'))
        bindNbKeys('Mod+1', () => this.log.push('heading'))
        bindNbKeys('Alt+K', () => this.log.push('link'))
    }
}

describe('keyboard shortcuts on other keyboard layouts', () => {
    it('should match a letter by its character, and by its key\'s place only where that types none', async () => {
        TestBed.configureTestingModule({
            providers: [provideNbTheme(), provideNbComponentDefaults({ keys: { platform: 'windows' } })]
        })
        const fixture = TestBed.createComponent(LayoutsHostComponent)
        document.body.appendChild(fixture.nativeElement)
        fixture.detectChanges()
        await fixture.whenStable()
        const log = fixture.componentInstance.log
        const other = document.createElement('button')
        document.body.appendChild(other)
        other.focus()

        // Dvorak's X is where QWERTY's B is: Ctrl+X there is X, not B.
        expect(press('x', { ctrlKey: true, code: 'KeyB' }).defaultPrevented).toBe(false)
        // AZERTY's 1 needs Shift: Ctrl and the key it's on, which types &, is Ctrl+1.
        press('&', { ctrlKey: true, code: 'Digit1' })
        // A Cyrillic layout types no Latin letter, so the key's place says it; so does ⌥ on a Mac.
        press('и', { ctrlKey: true, code: 'KeyB' })
        press('˚', { altKey: true, code: 'KeyK' })
        expect(log).toEqual(['heading', 'bold', 'link'])
        other.remove()
        ;(fixture.nativeElement as HTMLElement).remove()
    })
})
