import { Component, Service, viewChild, ViewEncapsulation } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { assert } from 'vitest'

import {
    NbConfirmDialogOptions,
    NbContextMenuDirective,
    NbDialogService,
    NbIconComponent,
    NbIconLibraries,
    NbMenuComponent,
    NbMenuItem,
    NbOverlayContainerAdapter,
    NbTagComponent,
    NbThemeService,
    NbToast,
    NbToastrContainerRegistry,
    NbToastrService,
    NbViewportRulerAdapter,
    provideNbConfirmDialog,
    provideNbDialog,
    provideNbMenu,
    provideNbTheme,
    provideNbToastr
} from '@liquid-js/lyr-core'
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome'
import { NbLookIconDirective, NbPlatformLookService, provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

// A tag and the icons by role, in the GNOME look's themes (gnome.spec.scss).
@Component({
    template: `
    <nb-tag text="On track" #tag />
    <nb-icon nbLookIcon="back" class="back" />
    <nb-icon nbLookIcon="more" class="more" />
    <nb-icon nbLookIcon="close" class="close" />
  `,
    styleUrl: './gnome.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbTagComponent, NbIconComponent, NbLookIconDirective]
})
class GnomeHostComponent {
    readonly tag = viewChild.required('tag', { read: NbTagComponent })
}

@Service({ autoProvided: false })
class ViewportRulerMockAdapter extends NbViewportRulerAdapter {
    override getViewportSize(): Readonly<{ width: number, height: number }> {
        return { width: 1600, height: 900 }
    }
    override getViewportScrollPosition(): { left: number, top: number } {
        return { left: 0, top: 0 }
    }
}

describe('nbGnomeLook', () => {
    let overlayContainer: HTMLElement
    const shown = new Array<NbToast>()

    function render(providers: unknown[] = []) {
        shown.length = 0
        TestBed.configureTestingModule({
            imports: [GnomeHostComponent],
            providers: [
                provideNbTheme({ name: 'default' }),
                provideNbDialog(),
                provideNbToastr(),
                provideNbPlatformLooks(nbGnomeLook),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                {
                    provide: NbToastrContainerRegistry,
                    useValue: { get: () => ({ attach: (toast: NbToast) => void shown.push(toast) }) }
                },
                ...(providers as [])
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'arrow-back-outline': '<svg><path d="lyra-back"/></svg>',
            'chevron-left-outline': '<svg><path d="chevron-left"/></svg>',
            'more-horizontal-outline': '<svg><path d="more-horizontal"/></svg>',
            'more-vertical-outline': '<svg><path d="more-vertical"/></svg>',
            'close-outline': '<svg><path d="close"/></svg>'
        })
        libraries.setDefaultPack('test')
        overlayContainer = document.createElement('div')
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)

        const fixture = TestBed.createComponent(GnomeHostComponent)
        fixture.detectChanges()
        const host = fixture.nativeElement as HTMLElement
        const show = (name: string) => {
            TestBed.inject(NbThemeService).changeTheme(name)
            fixture.detectChanges()
        }
        const icon = (name: string) => {
            const element = host.querySelector(`nb-icon.${name}`)
            assert(element, `no ${name} icon`)
            return element.querySelector('path')?.getAttribute('d')
        }
        const confirm = async (options: Partial<NbConfirmDialogOptions> = { destructive: true }) => {
            void TestBed.inject(NbDialogService).confirm({ title: 'Delete the project?', confirmText: 'Delete', ...options })
            return read()
        }
        const ask = async () => {
            void TestBed.inject(NbDialogService).ask({
                title: 'Save the changes?',
                responses: [
                    { value: 'save', text: 'Save', role: 'confirm' },
                    { value: 'discard', text: 'Discard', role: 'destructive' },
                    { value: 'cancel', text: 'Cancel', role: 'cancel' }
                ]
            })
            return read()
        }
        const read = async () => {
            TestBed.tick()
            await Promise.resolve()
            // The dialog opened last.
            const footer = [...overlayContainer.querySelectorAll('nb-dialog-container nb-card-footer')].at(-1)
            const buttons = [...(footer?.querySelectorAll('button') ?? [])]
            return {
                order: buttons.map((button) => button.textContent?.trim()),
                layout: [...(footer?.classList ?? [])].find((name) => name.startsWith('layout-')),
                focused: buttons.find((button) => button.hasAttribute('cdkFocusInitial'))?.textContent?.trim(),
                cancel: [...(buttons[0]?.classList ?? [])].filter((name) => /^(appearance|status)-/.test(name)),
                statuses: buttons.map((button) => [...button.classList].find((name) => name.startsWith('status-')))
            }
        }
        return { fixture, show, icon, confirm, ask, tag: () => fixture.componentInstance.tag() }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should apply in its light and dark themes', () => {
        const page = render()
        const looks = TestBed.inject(NbPlatformLookService)
        page.show('gnome')
        expect(looks.look()).toBe(nbGnomeLook)
        page.show('gnome-dark')
        expect(looks.look()).toBe(nbGnomeLook)
        page.show('default')
        expect(looks.look()).toBeUndefined()
    })

    it('should give tags their tinted appearance, and the app\'s own appearance should win', () => {
        const page = render()
        page.show('gnome')
        expect(page.tag().appearance()).toBe('outline')
        page.show('default')
        expect(page.tag().appearance()).toBe('filled')
    })

    it('should draw the icons GNOME\'s look like, and Lyra\'s for the roles it leaves', () => {
        const page = render()
        page.show('gnome')
        expect([page.icon('back'), page.icon('more'), page.icon('close')]).toEqual(['chevron-left', 'more-vertical', 'close'])
        page.show('default')
        expect([page.icon('back'), page.icon('more')]).toEqual(['lyra-back', 'more-horizontal'])
    })

    it('should ask as an alert: Cancel first and focused, both responses sharing the width', async () => {
        const page = render()
        page.show('gnome')
        expect(await page.confirm()).toEqual({
            order: ['Cancel', 'Delete'],
            layout: 'layout-fill',
            focused: 'Cancel',
            cancel: ['appearance-filled', 'status-basic'],
            statuses: ['status-basic', 'status-danger']
        })
    })

    it('should focus the action unless it\'s destructive', async () => {
        const page = render()
        page.show('gnome')
        expect(await page.confirm({ confirmText: 'Publish' })).toEqual(expect.objectContaining({
            focused: 'Publish',
            statuses: ['status-basic', 'status-primary']
        }))
    })

    it('should order three responses as AdwAlertDialog: as added in a row, the last on top when they stack', async () => {
        const page = render()
        page.show('gnome')
        expect(await page.ask()).toEqual(expect.objectContaining({
            order: ['Cancel', 'Discard', 'Save'],
            focused: 'Save',
            statuses: ['status-basic', 'status-danger', 'status-primary']
        }))
        TestBed.inject(NbThemeService).changeWindowWidth(402)
        page.fixture.detectChanges()
        expect((await page.ask()).order).toEqual(['Save', 'Discard', 'Cancel'])
    })

    it('should let the app\'s own confirm defaults win', async () => {
        const page = render([provideNbConfirmDialog({ buttonLayout: 'end' })])
        page.show('gnome-dark')
        expect(await page.confirm()).toEqual(expect.objectContaining({ order: ['Cancel', 'Delete'], layout: 'layout-end' }))
    })

    it('should show toasts at the bottom centre, one at a time, without an icon and with a close button', () => {
        const page = render()
        const toastr = TestBed.inject(NbToastrService)
        page.show('gnome')
        toastr.show('Saved')
        expect(shown.map(({ config }) => config)).toEqual([
            expect.objectContaining({
                position: 'bottom-center',
                duration: 5000,
                icon: '',
                closeButton: true,
                destroyByClick: false,
                limit: 1
            })
        ])
    })

    it('should not close dialogs on a click outside them, and show them as sheets on a phone', () => {
        const page = render()
        const looks = TestBed.inject(NbPlatformLookService)
        page.show('gnome')
        expect(looks.dialogDefaults()).toEqual({ closeOnBackdropClick: false, anchored: false })
        TestBed.inject(NbThemeService).changeWindowWidth(402)
        page.fixture.detectChanges()
        expect(looks.dialogDefaults()).toEqual({ closeOnBackdropClick: false, anchored: false, sheet: true, sheetHandle: true })
        expect(looks.confirmDefaults()).toEqual(expect.objectContaining({ buttonOrder: 'confirm-first', buttonLayout: 'stack' }))
    })
})

// A sidebar's menu and a context menu, each with a submenu, in the GNOME look's theme (gnome-menus.spec.scss).
@Component({
    template: `
    <div class="nb-theme-gnome">
      <nb-menu class="sidebar" tag="gnome-sidebar" [items]="sidebarItems" />
      <button type="button" class="trigger" [nbContextMenu]="menuItems" nbContextMenuTag="gnome-context">Actions</button>
    </div>
  `,
    styleUrl: './gnome-menus.spec.scss',
    encapsulation: ViewEncapsulation.None,
    imports: [NbMenuComponent, NbContextMenuDirective]
})
class GnomeMenusHostComponent {
    readonly sidebarItems: NbMenuItem[] = [{ title: 'Projects', children: [{ title: 'Website' }, { title: 'Mobile app' }] }]
    readonly menuItems: NbMenuItem[] = [{ title: 'Rename' }, { title: 'Move to', children: [{ title: 'Archive' }, { title: 'Trash' }] }]
}

describe('nbGnomeLook\'s menus', () => {
    let overlayContainer: HTMLElement

    async function render(providers: unknown[] = []) {
        TestBed.configureTestingModule({
            providers: [
                provideNbTheme({ name: 'gnome' }),
                provideNbMenu(),
                provideRouter([]),
                provideNbPlatformLooks(nbGnomeLook),
                { provide: NbViewportRulerAdapter, useClass: ViewportRulerMockAdapter },
                ...(providers as [])
            ]
        })
        const libraries = TestBed.inject(NbIconLibraries)
        libraries.registerSvgPack('test', {
            'chevron-left-outline': '<svg><path d="chevron-left"/></svg>',
            'chevron-down-outline': '<svg><path d="chevron-down"/></svg>'
        })
        libraries.setDefaultPack('test')
        overlayContainer = document.createElement('div')
        // The context menu's overlay, in the look's theme.
        overlayContainer.className = 'nb-theme-gnome'
        document.body.appendChild(overlayContainer)
        TestBed.inject(NbOverlayContainerAdapter).setContainer(overlayContainer)
        const fixture = TestBed.createComponent(GnomeMenusHostComponent)
        document.body.appendChild(fixture.nativeElement)
        const settle = async () => {
            fixture.detectChanges()
            await fixture.whenStable()
            fixture.detectChanges()
            await new Promise((resolve) => setTimeout(resolve))
            fixture.detectChanges()
        }
        await settle()
        expect(TestBed.inject(NbPlatformLookService).look()).toBe(nbGnomeLook)
        const host = fixture.nativeElement as HTMLElement
        const open = async () => {
            const trigger = host.querySelector<HTMLElement>('.trigger')
            trigger?.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }))
            await settle()
            const menu = overlayContainer.querySelector('nb-context-menu')
            assert(menu, 'the context menu is closed')
            return menu
        }
        const click = async (within: Element, title: string) => {
            within.querySelector<HTMLElement>(`a[title="${title}"]`)?.click()
            await settle()
        }
        return { fixture, host, open, click }
    }

    afterEach(() => {
        TestBed.inject(NbOverlayContainerAdapter).clearContainer()
        overlayContainer.remove()
    })

    it('should drill into a context menu\'s submenus, as GtkPopoverMenu does, while a sidebar\'s open under their items', async () => {
        const page = await render()
        const sidebar = page.host.querySelector('nb-menu.sidebar')
        assert(sidebar)
        await page.click(sidebar, 'Projects')
        expect(sidebar.querySelector('.menu-back-link')).toBeNull()
        expect(sidebar.querySelector('.menu-items.expanded a[title="Website"]')).toBeTruthy()

        const menu = await page.open()
        await page.click(menu, 'Move to')
        expect([...menu.querySelectorAll('nb-menu > ul > li > a')].map((link) => link.textContent?.trim())).toEqual([
            'Move to',
            'Archive',
            'Trash'
        ])
        page.fixture.destroy()
    })

    it('should let the app\'s provideNbMenu win in a context menu', async () => {
        const page = await render([provideNbMenu({ submenus: 'inline' })])
        const menu = await page.open()
        await page.click(menu, 'Move to')
        expect(menu.querySelector('.menu-back-link')).toBeNull()
        expect(menu.querySelector('.menu-items.expanded a[title="Archive"]')).toBeTruthy()
        page.fixture.destroy()
    })

    it('should head a drilled-in submenu as GtkPopoverMenu: the back arrow at the start, the title centred', async () => {
        const page = await render()
        const menu = await page.open()
        await page.click(menu, 'Move to')
        const back = menu.querySelector<HTMLElement>('.menu-back-link')
        const icon = back?.querySelector('.menu-back-icon')
        const title = back?.querySelector<HTMLElement>('.menu-back-title')
        const words = title?.querySelector('span')
        assert(back && icon && title && words, 'no row to go back')
        // The look's back icon, chevron-left-outline in the app's pack, not Lyra's own.
        expect(icon.querySelector('path')?.getAttribute('d')).toBe('chevron-left')
        expect(getComputedStyle(title).textAlign).toBe('center')
        // The arrow at the start is balanced by a space as wide at the end, so the title is centred across the row.
        const row = back.getBoundingClientRect()
        const text = words.getBoundingClientRect()
        const iconBox = icon.getBoundingClientRect()
        expect(Math.round(row.right - text.right)).toBe(Math.round(text.left - row.left))
        expect(iconBox.left - row.left).toBeLessThan(20)
        page.fixture.destroy()
    })
})

