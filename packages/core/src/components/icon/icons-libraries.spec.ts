import { assert, type MockInstance } from 'vitest'
import { ApplicationRef, ErrorHandler, makeStateKey, PLATFORM_ID, TransferState } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { NbIconLibraries, NbSvgIcon, provideNbSvgIcons, ɵaddNbEssentialIcons } from '@liquid-js/lyr-core'

describe('icons-library', () => {
    let iconsLibrary: NbIconLibraries

    beforeEach(() => {
        TestBed.resetTestingModule()
        const bed = TestBed.configureTestingModule({
            providers: [NbIconLibraries]
        })
        iconsLibrary = bed.inject(NbIconLibraries)
    })

    it('should register raw svg icon', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg><rect></rect></svg>', gear: '<svg></svg>' })
        iconsLibrary.setDefaultPack('super-pack')

        const icon = iconsLibrary.getSvgIcon('home')

        assert(icon)

        expect(icon.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><rect></rect></svg>')
        expect(icon.name).toEqual('home')
        expect(icon.pack).toEqual('super-pack')
        expect(icon.type).toEqual('svg')
    })

    it('should fit an SVG file\'s root to the icon, keeping its other attributes and the SVGs inside it', () => {
        const icon = (markup: string) => new NbSvgIcon('icon', markup).getContent()

        expect(icon('<?xml version="1.0"?>\n<svg stroke-width=\'2\' fill-rule="evenodd" width=\'24\' height="24" viewBox="0 0 24 24"><svg width="8"/></svg>'))
            .toBe('<?xml version="1.0"?>\n<svg stroke-width=\'2\' fill-rule="evenodd" width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor"><svg width="8"/></svg>')
        expect(icon('<svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor"><path/></svg>'))
            .toBe('<svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor"><path/></svg>')
        expect(icon('<svg style="fill: red" width="16px" height="12"/>'))
            .toBe('<svg style="fill: red" width="100%" height="100%" viewBox="0 0 16 12"/>')
    })

    it('should register NbSvgIcon svg icon', () => {
        iconsLibrary.registerSvgPack('super-pack', {
            home: new NbSvgIcon('home', '<svg><rect></rect></svg>', { packClass: 'sp' })
        })
        iconsLibrary.setDefaultPack('super-pack')

        const icon = iconsLibrary.getSvgIcon('home')

        assert(icon)

        expect(icon.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><rect></rect></svg>')
        expect(icon.icon.getClasses()).toEqual(['sp'])
        expect(icon.name).toEqual('home')
        expect(icon.pack).toEqual('super-pack')
        expect(icon.type).toEqual('svg')
    })

    it('should register custom svg icon', () => {
        class CustomSvgIcon extends NbSvgIcon {
            override getContent() {
                return 'custom'
            }
        }

        iconsLibrary.registerSvgPack('super-pack', {
            home: new CustomSvgIcon('home', '<svg><rect></rect></svg>', { packClass: 'sp' })
        })
        iconsLibrary.setDefaultPack('super-pack')

        const icon = iconsLibrary.getSvgIcon('home')

        assert(icon)

        expect(icon.icon.getContent()).toEqual('custom')
        expect(icon.icon.getClasses()).toEqual(['sp'])
        expect(icon.name).toEqual('home')
        expect(icon.pack).toEqual('super-pack')
        expect(icon.type).toEqual('svg')
    })

    it('should return undefined for unknown svg icon', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg><rect></rect></svg>', gear: '<svg></svg>' })
        iconsLibrary.setDefaultPack('super-pack')

        expect(iconsLibrary.getSvgIcon('unknown')).toBeUndefined()
    })

    it('should throw for no default pack', () => {
        expect(() => iconsLibrary.getSvgIcon('unknown')).toThrow('Default pack is not registered.')
    })

    it('should throw for wrong pack type', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg><rect></rect></svg>', gear: '<svg></svg>' })
        iconsLibrary.registerFontPack('font-pack')
        iconsLibrary.setDefaultPack('font-pack')

        expect(() => iconsLibrary.getSvgIcon('unknown')).toThrow(
            'Pack \'font-pack\' is not an \'SVG\' Pack and its type is \'font\''
        )
    })

    it('should return undefined for wrong pack', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg><rect></rect></svg>', gear: '<svg></svg>' })
        iconsLibrary.registerFontPack('font-pack')
        iconsLibrary.setDefaultPack('super-pack')

        expect(iconsLibrary.getSvgIcon('unknown')).toBeUndefined()
    })

    it('should throw for wrong pack when setting default', () => {
        iconsLibrary.registerFontPack('font-pack')

        expect(() => iconsLibrary.setDefaultPack('super-pack')).toThrow('Icon Pack \'super-pack\' is not registered')
    })

    it('should register font icon', () => {
        iconsLibrary.registerFontPack('font-pack', { packClass: 'font', iconClassPrefix: 'fp' })
        iconsLibrary.setDefaultPack('font-pack')

        const icon = iconsLibrary.getFontIcon('home')

        expect(icon.icon.getContent()).toEqual('')
        expect(icon.icon.getClasses()).toEqual(['font', 'fp-home'])
        expect(icon.name).toEqual('home')
        expect(icon.pack).toEqual('font-pack')
        expect(icon.type).toEqual('font')
    })

    it('should return ligature icon', () => {
        iconsLibrary.registerFontPack('font-pack', { ligature: true, packClass: 'font', iconClassPrefix: 'fp' })
        iconsLibrary.setDefaultPack('font-pack')

        const icon = iconsLibrary.getFontIcon('home')

        expect(icon.icon.getContent()).toEqual('<span aria-hidden="true">home</span>')
        expect(icon.icon.getClasses()).toEqual(['font', 'fp-home'])
        expect(icon.name).toEqual('home')
        expect(icon.pack).toEqual('font-pack')
        expect(icon.type).toEqual('font')
    })

    it('should return icon', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg><rect></rect></svg>', gear: '<svg></svg>' })
        iconsLibrary.registerFontPack('font-pack', { packClass: 'font', iconClassPrefix: 'fp' })
        iconsLibrary.setDefaultPack('font-pack')

        const icon = iconsLibrary.getIcon('home')

        assert(icon)
        const svgIcon = iconsLibrary.getIcon('home', 'super-pack')
        assert(svgIcon)

        expect(icon.icon.getContent()).toEqual('')
        expect(icon.icon.getClasses()).toEqual(['font', 'fp-home'])
        expect(icon.icon.getClasses()).toEqual(['font', 'fp-home'])
        expect(icon.name).toEqual('home')
        expect(icon.pack).toEqual('font-pack')
        expect(icon.type).toEqual('font')

        expect(svgIcon.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><rect></rect></svg>')
        expect(svgIcon.name).toEqual('home')
        expect(svgIcon.pack).toEqual('super-pack')
        expect(svgIcon.type).toEqual('svg')
    })

    it('should add icons to a registered svg pack', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg><rect></rect></svg>' })
        iconsLibrary.registerSvgIcons('super-pack', { gear: '<svg><circle></circle></svg>', home: '<svg></svg>' })

        expect(iconsLibrary.getSvgIcon('gear', 'super-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><circle></circle></svg>')
        expect(iconsLibrary.getSvgIcon('home', 'super-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"></svg>')
    })

    it('should add default icons to an svg pack, keeping the ones it has', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg>own</svg>' })
        iconsLibrary.registerSvgIconDefaults('super-pack', { gear: '<svg><circle></circle></svg>', home: '<svg>default</svg>' })

        expect(iconsLibrary.getSvgIcon('gear', 'super-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><circle></circle></svg>')
        expect(iconsLibrary.getSvgIcon('home', 'super-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor">own</svg>')
        expect(() => iconsLibrary.registerSvgIconDefaults('unknown-pack', {})).toThrow("Icon Pack 'unknown-pack' is not registered")
    })

    it('should let a library\'s components add their icons to the essentials pack, after an app\'s own', () => {
        iconsLibrary.registerSvgIcons('essentials', { 'bold-outline': '<svg>app</svg>' })
        TestBed.runInInjectionContext(() => ɵaddNbEssentialIcons({ 'bold-outline': '<svg>library</svg>', 'italic-outline': '<svg>library</svg>' }))

        expect(iconsLibrary.getSvgIcon('bold-outline', 'essentials')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor">app</svg>')
        expect(iconsLibrary.getSvgIcon('italic-outline', 'essentials')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor">library</svg>')
    })

    it('should make icons of markup with the pack\'s own createIcon', () => {
        const createIcon = vi.fn((name: string, content: string) => new NbSvgIcon(name, `<svg class="own">${content}</svg>`))
        iconsLibrary.registerSvgPack('own-pack', { home: '<rect></rect>' }, { createIcon })
        iconsLibrary.registerSvgIcons('own-pack', { gear: '<circle></circle>' })

        expect(iconsLibrary.getSvgIcon('home', 'own-pack')?.icon.getContent()).toEqual('<svg class="own" width="100%" height="100%" fill="currentColor"><rect></rect></svg>')
        expect(iconsLibrary.getSvgIcon('gear', 'own-pack')?.icon.getContent()).toEqual('<svg class="own" width="100%" height="100%" fill="currentColor"><circle></circle></svg>')
        expect(createIcon).toHaveBeenCalledWith('gear', '<circle></circle>', expect.objectContaining({ createIcon }))
    })

    it('should only add svg icons to a registered svg pack', () => {
        iconsLibrary.registerFontPack('font-pack')

        expect(() => iconsLibrary.registerSvgIcons('font-pack', { home: '<svg></svg>' })).toThrow(
            "Pack 'font-pack' is not an 'SVG' Pack and its type is 'font'"
        )
    })

    it('should make an svg pack for icons added to a pack that is not registered', () => {
        iconsLibrary.registerSvgIcons('new-pack', { home: '<svg></svg>' })

        expect(iconsLibrary.getSvgIcon('home', 'new-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"></svg>')
        expect(iconsLibrary.getPack('new-pack')?.type).toEqual('svg')
    })

    it('should keep icons added before their pack was registered, over the pack\'s own', () => {
        iconsLibrary.registerSvgIcons('own-pack', { home: '<svg>added</svg>' })
        const createIcon = vi.fn((name: string, content: string) => new NbSvgIcon(name, `<svg class="own">${content}</svg>`))
        iconsLibrary.registerSvgPack('own-pack', { home: 'own', gear: 'gear' }, { createIcon })

        expect(iconsLibrary.getSvgIcon('home', 'own-pack')?.icon.getContent()).toEqual('<svg class="own" width="100%" height="100%" fill="currentColor"><svg>added</svg></svg>')
        expect(iconsLibrary.getSvgIcon('gear', 'own-pack')?.icon.getContent()).toEqual('<svg class="own" width="100%" height="100%" fill="currentColor">gear</svg>')

        // Once registered, registering the pack again replaces it whole, as before.
        iconsLibrary.registerSvgPack('own-pack', { gear: '<svg></svg>' })
        expect(iconsLibrary.getSvgIcon('home', 'own-pack')).toBeUndefined()
    })

    it('should give an app started with provideNbSvgIcons for a new pack its icons', () => {
        TestBed.resetTestingModule()
        TestBed.configureTestingModule({ providers: [provideNbSvgIcons('app-pack', { home: '<svg></svg>' })] })

        expect(TestBed.inject(NbIconLibraries).getSvgIcon('home', 'app-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"></svg>')
    })

    it('should look icons up in the pack that replaced the default one', () => {
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg>old</svg>' })
        iconsLibrary.setDefaultPack('super-pack')
        iconsLibrary.registerSvgPack('super-pack', { home: '<svg>new</svg>' })

        expect(iconsLibrary.getSvgIcon('home')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor">new</svg>')
    })

    describe('a missing icon in dev mode', () => {
        // The warnings wait for a task.
        const task = () => new Promise((resolve) => setTimeout(resolve))
        let warn: MockInstance<typeof console.warn>
        // The warnings of an icon, not of those earlier tests looked up.
        const warnings = (name: string) => warn.mock.calls.map(([text]) => String(text)).filter((text) => text.includes(`'${name}'`))

        beforeEach(() => {
            warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
            iconsLibrary.registerSvgPack('icons', { 'search-outline': '<svg></svg>' })
            iconsLibrary.setDefaultPack('icons')
        })

        it('should name it and its pack once, and how to register it', async () => {
            expect(iconsLibrary.getSvgIcon('serach-outline')).toBeUndefined()
            iconsLibrary.getSvgIcon('serach-outline')
            iconsLibrary.getSvgIcon('serach-outline', 'icons')
            await task()
            iconsLibrary.getSvgIcon('serach-outline')
            await task()

            expect(warnings('serach-outline')).toEqual([
                'nb-icon: the \'icons\' icon pack has no icon \'serach-outline\', so it shows nothing. Check the name, or register '
                + 'the icon with NbIconLibraries.registerSvgIcons(\'icons\', { \'serach-outline\': … }).'
            ])
            // Another pack's is another warning.
            iconsLibrary.registerSvgPack('brand', {})
            iconsLibrary.getSvgIcon('serach-outline', 'brand')
            await task()
            expect(warnings('serach-outline').length).toBe(2)
        })

        it('should name the packs that have it', async () => {
            iconsLibrary.registerSvgPack('brand', { logo: '<svg></svg>' })
            iconsLibrary.registerSvgPack('marks', { logo: '<svg></svg>' })
            iconsLibrary.getSvgIcon('logo')
            await task()

            expect(warnings('logo')[0]).toContain('… }). The \'brand\', \'marks\' packs have it: set `pack` to take it from there.')
        })

        it('should say nothing of an icon registered before the warning, e.g. later in startup', async () => {
            iconsLibrary.getSvgIcon('logo')
            iconsLibrary.registerSvgIcons('icons', { logo: '<svg></svg>' })
            await task()

            expect(warnings('logo')).toEqual([])
        })

        it('should say nothing of an icon its loader is loading, or of no name', async () => {
            iconsLibrary.registerSvgPack('lazy-pack', { home: () => Promise.resolve('<svg></svg>') })
            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')).toBeUndefined()
            iconsLibrary.getSvgIcon('')
            await TestBed.inject(ApplicationRef).whenStable()
            await task()

            expect(warnings('home')).toEqual([])
            expect(warnings('')).toEqual([])
        })

        it('should say nothing of a font pack\'s, which holds no icons', async () => {
            iconsLibrary.registerFontPack('font-pack')
            iconsLibrary.getIcon('anything', 'font-pack')
            await task()

            expect(warnings('anything')).toEqual([])
        })
    })

    describe('loaders', () => {
        it('should load an icon the first time it is looked up, and the app should wait for it', async () => {
            const loader = vi.fn(() => Promise.resolve({ default: '<svg><rect></rect></svg>' }))
            iconsLibrary.registerSvgPack('lazy-pack', { home: loader })

            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')).toBeUndefined()
            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')).toBeUndefined()
            await TestBed.inject(ApplicationRef).whenStable()

            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><rect></rect></svg>')
            expect(loader).toHaveBeenCalledTimes(1)
        })

        it('should take a loaded icon or markup as well as a module', async () => {
            iconsLibrary.registerSvgPack('lazy-pack', {
                home: () => Promise.resolve('<svg></svg>'),
                gear: () => Promise.resolve(new NbSvgIcon('gear', '<svg><circle></circle></svg>'))
            })
            iconsLibrary.getSvgIcon('home', 'lazy-pack')
            iconsLibrary.getSvgIcon('gear', 'lazy-pack')
            await TestBed.inject(ApplicationRef).whenStable()

            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"></svg>')
            expect(iconsLibrary.getSvgIcon('gear', 'lazy-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"><circle></circle></svg>')
        })

        it('should report a loader that fails, and try again on the next look-up', async () => {
            const handleError = vi.spyOn(TestBed.inject(ErrorHandler), 'handleError').mockImplementation(() => undefined)
            const loader = vi.fn()
                .mockReturnValueOnce(Promise.reject(new Error('offline')))
                .mockReturnValueOnce(Promise.resolve('<svg></svg>'))
            iconsLibrary.registerSvgPack('lazy-pack', { home: loader })

            iconsLibrary.getSvgIcon('home', 'lazy-pack')
            await TestBed.inject(ApplicationRef).whenStable()
            expect(handleError).toHaveBeenCalledWith(new Error('offline'))
            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')).toBeUndefined()
            await TestBed.inject(ApplicationRef).whenStable()

            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"></svg>')
        })

        it('should keep an icon registered while its loader was loading', async () => {
            iconsLibrary.registerSvgPack('lazy-pack', { home: () => Promise.resolve('<svg>loaded</svg>') })
            iconsLibrary.getSvgIcon('home', 'lazy-pack')
            iconsLibrary.registerSvgIcons('lazy-pack', { home: '<svg>registered</svg>' })
            await TestBed.inject(ApplicationRef).whenStable()

            expect(iconsLibrary.getSvgIcon('home', 'lazy-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor">registered</svg>')
        })

        it('should hand the icons a server loads to the browser with the page', async () => {
            TestBed.resetTestingModule()
            TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] })
            const server = TestBed.inject(NbIconLibraries)
            server.registerSvgPack('lazy-pack', { home: () => Promise.resolve('<svg></svg>') })
            server.getSvgIcon('home', 'lazy-pack')
            await TestBed.inject(ApplicationRef).whenStable()
            const page = TestBed.inject(TransferState).toJson()

            TestBed.resetTestingModule()
            TestBed.configureTestingModule({})
            TestBed.inject(TransferState).set(
                makeStateKey<string>('nb-icon:lazy-pack:home'),
                JSON.parse(page)['nb-icon:lazy-pack:home']
            )
            const loader = vi.fn(() => Promise.resolve('<svg></svg>'))
            const browser = TestBed.inject(NbIconLibraries)
            browser.registerSvgPack('lazy-pack', { home: loader })

            expect(browser.getSvgIcon('home', 'lazy-pack')?.icon.getContent()).toEqual('<svg width="100%" height="100%" fill="currentColor"></svg>')
            expect(loader).not.toHaveBeenCalled()
        })
    })
})
