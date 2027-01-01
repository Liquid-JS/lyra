# Keyboard Shortcuts

## NbKeysDirective

Gives an element a keyboard shortcut, written once and shown and bound as each platform does: pressing it focuses a
field and selects its text, e.g. a search's, and clicks anything else, e.g. a button, unless the element is disabled.
The element's `aria-keyshortcuts` names the keys for assistive tech, and `nbKeysLabel` shows them, e.g. as a hint in
the field. It works in the closest `nbKeysScope` around it, or anywhere on the page outside any. A text tooltip on
the element (`nbTooltip`) ends with them, e.g. `Bold (⌘B)`.

### Example: Search by its shortcut

`keys/keys-search.component.ts`:

```ts
import { Component } from '@angular/core'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbFormFieldComponent,
    NbIconComponent,
    NbInputDirective,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbPrefixDirective,
    NbSuffixDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-search',
    templateUrl: './keys-search.component.html',
    styleUrls: ['./keys-search.component.scss'],
    imports: [
        NbCardComponent,
        NbCardBodyComponent,
        NbFormFieldComponent,
        NbIconComponent,
        NbInputDirective,
        NbPrefixDirective,
        NbSuffixDirective,
        NbKeysDirective,
        NbKeysLabelDirective
    ]
})
export class KeysSearchComponent {}
```

`keys/keys-search.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-form-field>
            <nb-icon nbPrefix
                icon="search-outline" />
            <input nbInput
                fullWidth
                type="search"
                placeholder="Search documents"
                aria-label="Search documents"
                nbKeys="Mod+K" />
            <kbd nbSuffix
                nbKeysLabel="Mod+K"></kbd>
        </nb-form-field>
        <p class="hint">The shortcut focuses the search from anywhere on the page.</p>
    </nb-card-body>
</nb-card>
```

`keys/keys-search.component.scss`:

```scss
nb-card {
    max-width: 28rem;
}

kbd {
    padding: 0.125rem 0.375rem;
    border: 1px solid var(--border-basic-color-4);
    border-radius: 0.25rem;
    color: var(--text-hint-color);
    font-family: inherit;
    font-size: var(--text-caption-font-size);
    line-height: var(--text-caption-line-height);
}

.hint {
    margin: 0.75rem 0 0;
    color: var(--text-hint-color);
    font-size: var(--text-paragraph-2-font-size);
}
```

```html
<nb-form-field>
  <input nbInput type="search" aria-label="Search" nbKeys="Mod+K">
  <kbd nbSuffix nbKeysLabel="Mod+K"></kbd>
</nb-form-field>
```

### Installation

Import the directives into your standalone component; they need no providers:
```ts
@Component({
  imports: [NbKeysDirective, NbKeysLabelDirective, NbKeysScopeDirective],
})
export class PageComponent { }
```

### Writing a shortcut

A shortcut (`NbKeys`) is modifiers and a key joined by `+`, e.g. `Mod+Shift+P`. `Mod` is ⌘ on Apple's platforms and
Ctrl on the others, so `Mod+K` is ⌘K on a Mac or an iPad and Ctrl+K on Windows and Linux. `Ctrl`, `Alt` (⌥ on a
Mac), `Shift` and `Meta` (⌘, or the Windows or Super key) are those keys everywhere. The key is a letter or a digit,
a character such as `,` or `?` (`Plus` for `+`), `Space`, `F1` to `F24`, or a `KeyboardEvent.key` name, e.g. `Enter`,
`Escape`, `Delete`, `PageUp` or `ArrowLeft`, also written `Esc`, `Del`, `Return`, `Ins`, `PgUp` and `PgDn`. Several
shortcuts, separated by spaces as in `aria-keyshortcuts`, all work, and the first one shows: `Mod+Y Mod+Shift+Z`.

A letter matches the character typed, on any keyboard layout, or the key's place where it types no Latin letter,
e.g. with ⌥ on a Mac or on a Cyrillic layout. A character such as `?` matches whichever key types it, so `Mod+?`
needs no `Shift`.

### Standard actions and other platforms' keys

Some actions have different keys on each platform: Redo is ⇧⌘Z on a Mac and Ctrl+Y on Windows, Delete is ⌘⌫ and
Del, Rename Return (↩︎) and F2. A shortcut that names a standard action has each platform's established keys;
`NbKeysBinding` lists them all:

```html
<button nbButton [nbKeys]="{ action: 'redo' }" (click)="redo()">Redo</button>
```

`apple`, `windows` and `linux` give one platform keys of its own, and `null` gives it none, e.g.
`{ action: 'find', windows: 'Mod+F F3' }`. A shortcut of the app's own has `keys` for the other platforms:
`{ keys: 'Mod+K', apple: 'Mod+Shift+O', linux: null }`. An app changes a standard action's keys once, for every
shortcut that names it, in its component defaults:

```ts
provideNbComponentDefaults({
  keys: { actions: { redo: { windows: 'Mod+Shift+Z' } } },
})
```

A shortcut's keys on a platform are the first of these it has: its own for the platform; for a standard action, the
app's keys for the platform, then the action's standard keys; for any other, `keys`, or the string itself.

### Shortcuts in code

`bindNbKeys(keys, run, options)` runs a function on a shortcut, until the component or service that calls it is
destroyed, or the function it returns is called. Call it where `inject` works, e.g. in a constructor. The keys may be
a signal, `enabled` turns the shortcut off while its action isn't available, and `scope` names where it works:

```ts
constructor() {
  bindNbKeys({ action: 'save' }, () => this.save(), { enabled: () => this.dirty() });
}
```

`injectNbKeys()` gives, as a signal, the platform, whether shortcuts show, and `describe(keys)`, which writes a
shortcut's keys as the platform does (`label`, e.g. `⇧⌘Z`) and for `aria-keyshortcuts` (`aria`), e.g. for a tooltip
of your own. `describeNbKeys(keys, platform)` does the same for a platform you name, e.g. on the server.

### In a tooltip

A text tooltip ends with its host's shortcut in parentheses, as Windows and KDE write it, where shortcuts show:
`Bold (⌘B)` on a Mac and `Bold (Ctrl+B)` elsewhere. Assistive tech reads the tooltip without them, as it reads the
host's `aria-keyshortcuts`. `nbTooltipKeys` shows a shortcut bound elsewhere, e.g. by `bindNbKeys`, on an element
without `nbKeys`, and gives the element its `aria-keyshortcuts`; on one with `nbKeys`, it replaces them in the
tooltip, or leaves them out as `null`. A template tooltip shows only what it says, e.g. a `kbd` with `nbKeysLabel`.

```html
<button nbButton ghost size="small" aria-label="Bold" nbTooltip="Bold" nbKeys="Mod+B">
  <nb-icon icon="bold-outline" />
</button>
<button nbButton ghost size="small" aria-label="Undo" nbTooltip="Undo" [nbTooltipKeys]="{ action: 'undo' }">
  <nb-icon icon="undo-outline" />
</button>
```

The shortcut has the tooltip text's type and colour, in every status, unless the theme sets
`tooltip-shortcut-text-color`, `tooltip-shortcut-text-font-size`, `tooltip-shortcut-text-font-weight` or
`tooltip-shortcut-text-font-style`, as `menu-item-shortcut-text-*` do for a menu's items. A colour mixed from
`currentcolor` dims it in every status; it has less contrast than the text, so check it on the statuses you use:

```scss
$nb-themes: nb-register-theme(
  (
    tooltip-shortcut-text-color: color-mix(in srgb, currentcolor 70%, transparent),
  ),
  default,
  default
);
```

### Keys the focus keeps

The control with the focus keeps the keys it uses. A text field keeps the keys without Ctrl, ⌥ or ⌘, but the function
keys and Escape, and its editing keys: A, C, V, X, Y and Z with any modifier, e.g. ⌘C and Ctrl+Z, Backspace, Delete,
the arrows, Home and End. A button, a link or a widget, e.g. a menu item or a tab, keeps Enter, Space, the arrows,
Home, End, Page Up and Page Down. A key press that something else handled (`preventDefault`), one while an input
method composes text, and a held key's repeats run no shortcut. A shortcut that runs takes the key press from the
browser, e.g. Ctrl+K from its address bar.

### Menus

A menu item's `keys` (`NbMenuItem.keys`) shows at its end as the platform writes it, and pressing them does what a
click on the item does: it follows the item's link, checks a choice, and emits the click. An `nb-menu`'s work while
it's on the page. A context menu's work while its menu is closed too: for one a right click opens, while its host has
the focus or its menu is open, as the host is a scope of its own; for one a click opens, in the scope its host is in,
or anywhere on the page, as a menu bar's do. Hidden and disabled items' don't work. An item's `shortcut` and
`keyShortcuts` still set the text shown and the keys assistive tech reads, over `keys`', but only `keys` binds.

### Example: Standard actions in a context menu

`keys/keys-menu.component.ts`:

```ts
import { Component, DestroyRef, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { filter } from 'rxjs/operators'
import { NbCardBodyComponent, NbCardComponent, NbContextMenuDirective, NbMenuItem, NbMenuService } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-menu',
    templateUrl: './keys-menu.component.html',
    styleUrls: ['./keys-menu.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbContextMenuDirective]
})
export class KeysMenuComponent {
    // Each platform's keys for these actions, e.g. Redo is ⇧⌘Z on a Mac, Ctrl+Y on Windows and Ctrl+Shift+Z on Linux.
    readonly items: NbMenuItem[] = [
        { title: 'Undo', keys: { action: 'undo' } },
        { title: 'Redo', keys: { action: 'redo' } },
        NbMenuItem.divider(),
        { title: 'Cut', keys: { action: 'cut' } },
        { title: 'Copy', keys: { action: 'copy' } },
        { title: 'Paste', keys: { action: 'paste' } },
        NbMenuItem.divider(),
        { title: 'Rename', keys: { action: 'rename' } },
        { title: 'Delete', status: 'danger', keys: { action: 'delete' } },
        NbMenuItem.divider(),
        { title: 'Settings…', keys: { action: 'preferences' } }
    ]

    readonly lastAction = signal('Nothing yet')

    constructor() {
        inject(NbMenuService)
            .onItemClick()
            .pipe(filter(({ tag }) => tag === 'keys-document'), takeUntilDestroyed(inject(DestroyRef)))
            .subscribe(({ item }) => this.lastAction.set(item.title))
    }
}
```

`keys/keys-menu.component.html`:

```html
<nb-card>
    <nb-card-body>
        <div class="document"
            tabindex="0"
            role="group"
            aria-label="Quarterly report"
            [nbContextMenu]="items"
            nbContextMenuTrigger="contextmenu"
            nbContextMenuTag="keys-document">
            <h3>Quarterly report</h3>
            <p>Right-click here, or press the ContextMenu key, for the menu. Its shortcuts work while this has the focus.</p>
        </div>
        <p class="last"
            aria-live="polite">Last action: {{ lastAction() }}</p>
    </nb-card-body>
</nb-card>
```

`keys/keys-menu.component.scss`:

```scss
nb-card {
    max-width: 28rem;
}

.document {
    padding: 1rem;
    border: 1px dashed var(--border-basic-color-4);
    border-radius: var(--border-radius);

    h3 {
        margin: 0 0 0.5rem;
        font-size: var(--text-subtitle-font-size);
        line-height: var(--text-subtitle-line-height);
    }

    p {
        margin: 0;
    }
}

.last {
    margin: 0.75rem 0 0;
    color: var(--text-hint-color);
    font-size: var(--text-paragraph-2-font-size);
}
```

### Where shortcuts show

Shortcuts show where there's a mouse or a trackpad (`any-pointer: fine`), e.g. on a desktop or an iPad with a
trackpad, and not on a touch screen alone, where a keyboard is rare, nor on the server. They work either way, e.g.
on a phone with a keyboard. The iOS and Android looks hide them on a phone. `NbComponentDefaults.keys.show` decides
instead, e.g. `false` in an app whose own menu bar shows them, for the whole app or, with
`provideNbComponentDefaults` in a component's providers, for a part of it.

### The platform

The keys follow the device, as its keyboard decides which keys there are: `apple` on a Mac, an iPad and an iPhone,
`windows` on Windows, and `linux` on Linux, ChromeOS, Android and the rest, from `navigator.userAgentData` or
`navigator.platform`. A platform look doesn't change it: a macOS look on a PC still shows the PC's Ctrl keys, which
are the ones that work there. An app that knows better, e.g. an Electron app, or that wants its look to decide, sets
`NbComponentDefaults.keys.platform`.

### Reserved keys

Some keys never reach the page. The system keeps its own, e.g. ⌘Q, ⌘H, ⌘M, ⌘Tab and ⌘Space on a Mac, Alt+F4, Alt+Tab
and Alt+Space on Windows and Linux, and any with the Windows or Super key. A browser's tab, but not an installed
app's window, keeps the browser's: Mod+N, Mod+T and Mod+W, with or without Shift, and Ctrl+Tab, and outside Apple's
platforms Ctrl+F4, Ctrl+Page Up and Ctrl+Page Down too. In development, Lyra warns in the console of a shortcut with
such keys on the platform, and binds it all the same.

### Inputs

- `nbKeys`: `NbKeys | null | undefined` — The shortcut.
- `nbTooltipKeys`: `NbKeys | null | undefined` — The shortcut a text tooltip on the element ends with, where it's bound elsewhere, e.g. by `bindNbKeys`: it isn't bound here, and it's the element's `aria-keyshortcuts` without `nbKeys`. With `nbKeys`, `null` leaves the keys out of the tooltip.

### Properties

- `label`: `Signal<string | undefined>`

## NbKeysLabelDirective

Shows a shortcut's keys (`NbKeys`) as its platform writes them in its host, e.g. a `kbd` hint in a search field:
`⌘K` on a Mac and `Ctrl+K` elsewhere for `Mod+K`, or the first of several. The host is hidden where shortcuts don't
show (see `NbComponentDefaults.keys.show`) or the platform has no keys for the shortcut, and always hidden from
assistive tech, which reads the keys in the `aria-keyshortcuts` of the element they work on, e.g. `nbKeys`'.

```html
<button nbButton [nbKeys]="{ action: 'save' }">
  Save <kbd [nbKeysLabel]="{ action: 'save' }"></kbd>
</button>
```

It only shows the keys; `nbKeys` or `bindNbKeys` binds them.

### Inputs

- `nbKeysLabel`: `NbKeys | null | undefined` — The shortcut.

## NbKeysScopeDirective

Makes its host a scope of keyboard shortcuts, e.g. an editor's: those bound in it, by `nbKeys`, `bindNbKeys` or the
items of a menu in it, work only while it's active. Several of them beside each other, e.g. two editors that bind the
same keys, each keep their own, so the keys go to the active one alone.

A scope is active while the focus is in it, or, while nothing has the focus, after a click in it, e.g. on an editor's
text that can't take the focus. The pointer over it doesn't make it active, as keys follow the focus on every
platform. A context menu of an element in it counts as in it while it's open, though the menu isn't in its element,
so the keys typed with an editor's menu open go to that editor; `NbKeysScope.attach` counts another element of the
scope's as in it, e.g. a popover. A context menu a right click opens makes its host a scope of its own, inside the
one around it.

Scopes nest. The shortcuts of the innermost active scope come first, then those of the scopes it's in, then the
page's, so the keys a scope doesn't bind still work in it: an editor's Mod+K, e.g. for a link, wins over the page's
Mod+K for search while the editor is active, and the page's runs everywhere else. Within one scope, the shortcut
bound last wins. With no scope active, scoped shortcuts don't run, and the page's do.

### Example: Two editors with the same shortcuts

`keys/keys-scopes.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardHeaderComponent,
    NbInputDirective,
    NbKeysDirective,
    NbKeysLabelDirective,
    NbKeysScopeDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-keys-scopes',
    templateUrl: './keys-scopes.component.html',
    styleUrls: ['./keys-scopes.component.scss'],
    imports: [
        NbCardComponent,
        NbCardHeaderComponent,
        NbCardBodyComponent,
        NbButtonComponent,
        NbInputDirective,
        NbKeysDirective,
        NbKeysLabelDirective,
        NbKeysScopeDirective
    ]
})
export class KeysScopesComponent {
    // Each editor is a scope of its own, so the same shortcuts work only in the one with the focus.
    readonly editors = [
        { name: 'Summary', text: 'Sales grew in every region this quarter.', bold: signal(false), italic: signal(false) },
        { name: 'Next steps', text: 'Hire two engineers and open the London office.', bold: signal(false), italic: signal(false) }
    ]
}
```

`keys/keys-scopes.component.html`:

```html
<div class="editors">
    @for (editor of editors; track editor.name) {
    <nb-card nbKeysScope>
        <nb-card-header>{{ editor.name }}</nb-card-header>
        <nb-card-body>
            <div class="toolbar">
                <button nbButton
                    type="button"
                    size="small"
                    [status]="editor.bold() ? 'primary' : 'basic'"
                    [attr.aria-pressed]="editor.bold()"
                    nbKeys="Mod+B"
                    (click)="editor.bold.set(!editor.bold())">
                    Bold <kbd nbKeysLabel="Mod+B"></kbd>
                </button>
                <button nbButton
                    type="button"
                    size="small"
                    [status]="editor.italic() ? 'primary' : 'basic'"
                    [attr.aria-pressed]="editor.italic()"
                    nbKeys="Mod+I"
                    (click)="editor.italic.set(!editor.italic())">
                    Italic <kbd nbKeysLabel="Mod+I"></kbd>
                </button>
            </div>
            <textarea nbInput
                fullWidth
                rows="3"
                [attr.aria-label]="editor.name"
                [class.bold]="editor.bold()"
                [class.italic]="editor.italic()">{{ editor.text }}</textarea>
        </nb-card-body>
    </nb-card>
    }
</div>
```

`keys/keys-scopes.component.scss`:

```scss
.editors {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));

    nb-card {
        margin: 0;
    }
}

.toolbar {
    display: flex;
    gap: 0.5rem;
    margin-block-end: 0.75rem;
}

kbd {
    margin-inline-start: 0.5rem;
    font-family: inherit;
    font-weight: normal;
    opacity: 0.7;
    text-transform: none;
}

// The field's own weight, so that bold shows.
textarea {
    --input-medium-text-font-weight: var(--text-paragraph-font-weight);

    resize: vertical;

    &.bold {
        --input-medium-text-font-weight: bold;
    }

    &.italic {
        font-style: italic;
    }
}
```

```html
<section nbKeysScope>
  <textarea aria-label="Text"></textarea>
  <button nbButton nbKeys="Mod+B">Bold</button>
</section>
```

An editor component is a scope with the directive on its host, so the shortcuts it binds work only in the copy
that's active:

```ts
@Component({
  selector: 'app-editor',
  hostDirectives: [NbKeysScopeDirective],
})
export class EditorComponent {
  constructor() {
    bindNbKeys('Mod+B', () => this.toggleBold());
  }
}
```

`NB_KEYS_SCOPE` injects the closest scope around a component, which `bindNbKeys` binds in by default.

### Properties

- `scope`: `NbKeysScope` — The scope, e.g. to `attach` an overlay of the host's to it.

## NbKeysBinding

A shortcut with a standard action's keys, or keys of its own on some platforms, see `NbKeys`.

The standard actions' keys (`NB_STANDARD_KEYS`), as each platform writes them; where a platform has several, all of
them work and the first shows:

| Action         | Apple  | Windows              | Linux                  |
| -------------- | ------ | -------------------- | ---------------------- |
| `new`          | ⌘N     | Ctrl+N               | Ctrl+N                 |
| `open`         | ⌘O     | Ctrl+O               | Ctrl+O                 |
| `save`         | ⌘S     | Ctrl+S               | Ctrl+S                 |
| `saveAs`       | ⇧⌘S    | Ctrl+Shift+S         | Ctrl+Shift+S           |
| `print`        | ⌘P     | Ctrl+P               | Ctrl+P                 |
| `close`        | ⌘W     | Ctrl+W, Ctrl+F4      | Ctrl+W                 |
| `undo`         | ⌘Z     | Ctrl+Z               | Ctrl+Z                 |
| `redo`         | ⇧⌘Z    | Ctrl+Y, Ctrl+Shift+Z | Ctrl+Shift+Z           |
| `cut`          | ⌘X     | Ctrl+X               | Ctrl+X                 |
| `copy`         | ⌘C     | Ctrl+C               | Ctrl+C                 |
| `paste`        | ⌘V     | Ctrl+V               | Ctrl+V                 |
| `selectAll`    | ⌘A     | Ctrl+A               | Ctrl+A                 |
| `delete`       | ⌘⌫     | Del                  | Del                    |
| `rename`       | ↩︎ (Return) | F2              | F2                     |
| `find`         | ⌘F     | Ctrl+F               | Ctrl+F                 |
| `findNext`     | ⌘G     | F3                   | Ctrl+G, F3             |
| `findPrevious` | ⇧⌘G    | Shift+F3             | Ctrl+Shift+G, Shift+F3 |
| `refresh`      | ⌘R     | F5, Ctrl+R           | F5, Ctrl+R             |
| `back`         | ⌘[     | Alt+←                | Alt+←                  |
| `forward`      | ⌘]     | Alt+→                | Alt+→                  |
| `preferences`  | ⌘,     | none                 | Ctrl+,                 |
| `help`         | ⌘?     | F1                   | F1                     |

`apple`, `windows` and `linux` give the platform keys of the shortcut's own, over the action's and the app's, as
`NbKeys` writes them, or `null` for none there.

### Properties

- `action`: `NbKeysAction` — A standard action, whose keys apply on the platforms the binding gives none for: the app's (`NbComponentDefaults.keys.actions`), or else those in `NB_STANDARD_KEYS`.
- `keys`: `string` — Without an `action`, the keys on the platforms the binding gives none for; none there without it.

## NbKeysDefaults

How keyboard shortcuts show and which keys an action has, see `NbKeys`.

### Properties

- `actions`: `Partial<Record<NbKeysAction, Partial<NbPlatformKeys>>>` — The app's keys for standard actions, on the platforms it names, over `NB_STANDARD_KEYS`.
- `platform`: `NbKeysPlatform` — The platform whose keys apply, over the one the browser runs on, e.g. for an Electron app to say.
- `show`: `boolean` — Whether shortcuts show, e.g. at a menu item's end; they work either way. Unset, they show where there's a mouse or a trackpad (`any-pointer: fine`), and not on a touch screen alone, nor on the server.

## NbBindKeysOptions

Options of `bindNbKeys`.

### Properties

- `enabled`: `() => boolean` — Whether the shortcut works now, e.g. while its action is available; always without it.
- `scope`: `NbKeysScope | 'page' | () => NbKeysScope | null | undefined` — Where the shortcut works: a scope, e.g. an editor's, or `page` for anywhere on the page; the closest `[nbKeysScope]` around the caller without it, or the page.

## NbKeysContext

The keyboard shortcuts' platform and whether they show, as a component reads them, see `injectNbKeys`.

### Properties

- `platform`: `NbKeysPlatform` — The platform whose keys apply.
- `show`: `boolean` — Whether shortcuts show, e.g. at a menu item's end; they work either way.

### Methods

- `describe(keys: NbKeys | null | undefined): NbKeysLabel | undefined` — A shortcut's keys here, as people read them and as assistive tech does; `undefined` where it has none.

## NbKeysLabel

A shortcut's keys on a platform, as people read them and as assistive tech does.

### Properties

- `aria`: `string` — All of them, in `aria-keyshortcuts` syntax, e.g. `Control+Y Control+Shift+Z`.
- `combos`: `NbKeyCombo[]`
- `label`: `string` — The first shortcut, written as the platform writes it, e.g. `⇧⌘Z` or `Ctrl+Shift+Z`.

## NbKeysScope

Where keyboard shortcuts work: an element, e.g. an editor, while the focus is in it, or in an overlay it opened, e.g.
its context menu, or, with nothing focused, after a click in it. `[nbKeysScope]` makes one; shortcuts bound in it
belong to it.

### Properties

- `element`: `Element` — The scope's element.
- `parent`: `NbKeysScope` — The scope it's in, if any.
- `depth`: `number` — How deep in scopes it is: 1 in none, as the page's shortcuts, outside any, are at 0.

### Methods

- `attach(element: Element): () => void` — Counts an element outside the scope's, e.g. an overlay it opened, as in it, and in the scopes it's in, until the returned function is called.
- `contains(node: Node): boolean` — Whether a node is in the scope: in its element, or in an element attached to it or to a scope in it.

This page on the web: https://liquid-js.github.io/lyra/components/navigation/keyboard-shortcuts/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
