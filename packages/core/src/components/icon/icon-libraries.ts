import { isPlatformServer } from '@angular/common'
import {
    ErrorHandler,
    inject,
    makeStateKey,
    PendingTasks,
    PLATFORM_ID,
    Service,
    signal,
    TransferState,
    WritableSignal
} from '@angular/core'

import type { NbIconStyle } from '../component-defaults'
import { NbFontIconPackParams, NbIconLoader, NbIconPack, NbIconPackParams, NbIconPackType, NbIcons } from './icon-pack'
import { NbFontIcon, NbIcon, NbSvgIcon } from './icon'
import { NB_ESSENTIAL_ICONS, NB_ESSENTIAL_ICONS_PACK } from './essential-icons'

export interface NbIconDefinition {
    name: string
    type: string
    pack: string
    icon: NbIcon
}

function throwPackNotFoundError(name: string): never {
    throw Error(`Icon Pack '${name}' is not registered`)
}

function throwNoDefaultPackError(): never {
    throw Error('Default pack is not registered.')
}

function throwWrongPackTypeError(name: string, type: string, desiredType: string): never {
    throw Error(`Pack '${name}' is not an '${desiredType}' Pack and its type is '${type}'`)
}

/**
 * Registers icon packs for `nb-icon`, and looks icons up in them.
 *
 * The `essentials` pack, with the icons Lyra's components use, is registered from the start; an app's own packs need
 * registering, and `setDefaultPack` names the one `nb-icon` uses when `pack` is unset.
 *
 * An SVG pack's icon may be a loader (`() => import('./icons/vegan')`), which loads it the first time it's looked up:
 * until then the look-up finds nothing, and `nb-icon` shows it once it arrives. A server-rendered page waits for the
 * icons it shows, and hands them to the browser with the page, so they show there without loading again.
 */
@Service()
export class NbIconLibraries {
    protected packs = new Map<string, NbIconPack>()
    protected defaultPack?: NbIconPack
    // SVG packs `registerSvgIcons` made for icons given before their pack: registering the pack keeps those icons.
    protected readonly addedPacks = new WeakSet<NbIconPack>()

    protected readonly pendingTasks = inject(PendingTasks)
    protected readonly errorHandler = inject(ErrorHandler)
    protected readonly transferState = inject(TransferState)
    protected readonly server = isPlatformServer(inject(PLATFORM_ID))
    // Changes when an icon arrives or is registered, so look-ups made in a reactive context run again: by pack, then name.
    protected readonly revisions = new Map<string, Map<string, WritableSignal<number>>>()
    protected readonly defaultRevision = signal(0)
    // The icons of each pack being loaded.
    protected readonly loading = new WeakMap<NbIconPack, Set<string>>()

    constructor() {
    // The icons Lyra components use themselves, so they render wherever NbIconComponent is imported.
        this.registerSvgPack(NB_ESSENTIAL_ICONS_PACK, NB_ESSENTIAL_ICONS)
    }

    /**
     * Registers an SVG pack, or replaces the one of that name; `icons` maps names to `NbIcon`s or markup. Icons that
     * `registerSvgIcons` (or `provideNbSvgIcons`) gave the name before the pack was registered stay in it, over the
     * pack's own of the same name.
     */
    registerSvgPack(name: string, icons: NbIcons, params: NbIconPackParams = {}) {
        const existing = this.packs.get(name)
        const added = existing && this.addedPacks.has(existing) ? existing.icons : []
        this.setPack({
            name,
            icons: new Map([...Object.entries(icons), ...added]),
            params,
            type: NbIconPackType.SVG
        })
    }

    /**
     * Adds icons to an SVG pack, or replaces ones of the same name: `NbIcon`s, or markup the pack makes icons of (whole
     * SVG files, unless the pack says otherwise with `createIcon`). An SVG file can be imported as text with
     * `import vegan from './vegan.svg' with { loader: 'text' };`.
     *
     * A pack that isn't registered yet is made, with `params` or none; when `registerSvgPack` registers it later, it
     * keeps these icons. `params` go over the pack's own, e.g. a `styledName` for a pack that names its styles otherwise.
     *
     * ```ts
     * iconLibraries.registerSvgIcons('icons', { vegan, 'gluten-free': glutenFree });
     * ```
     */
    registerSvgIcons(name: string, icons: NbIcons, params?: NbIconPackParams) {
        const pack = this.packs.get(name) ?? this.addPack(name)
        if (pack.type !== NbIconPackType.SVG) {
            throwWrongPackTypeError(pack.name, pack.type, 'SVG')
        }
        if (params) {
            pack.params = { ...pack.params, ...params }
            this.changed(name)
        }
        for (const [iconName, icon] of Object.entries(icons)) {
            pack.icons.set(iconName, icon)
            this.changed(name, iconName)
        }
    }

    /**
     * Adds icons to a registered SVG pack where it has none of the name, keeping those it has, e.g. an app's own for a
     * library's components, which add their icons to the `essentials` pack this way.
     */
    registerSvgIconDefaults(name: string, icons: NbIcons) {
        const pack = this.getPackOrThrow(name)
        if (pack.type !== NbIconPackType.SVG) {
            throwWrongPackTypeError(pack.name, pack.type, 'SVG')
        }
        for (const [iconName, icon] of Object.entries(icons)) {
            if (!pack.icons.has(iconName)) {
                pack.icons.set(iconName, icon)
                this.changed(name, iconName)
            }
        }
    }

    /**
     * Registers a font pack, or replaces the one of that name. A font icon is drawn by its classes (`packClass` and the
     * name, with `iconClassPrefix`), with the name as its content when the font uses ligatures.
     */
    registerFontPack(name: string, params: NbFontIconPackParams = {}) {
        this.setPack({
            name,
            params,
            icons: new Map(),
            type: NbIconPackType.FONT
        })
    }

    getPack(name: string): NbIconPack | undefined {
        return this.packs.get(name)
    }

    /** Makes a registered pack the one icons are taken from when no pack is named; throws when it isn't registered. */
    setDefaultPack(name: string) {
        this.defaultPack = this.getPackOrThrow(name)
        this.defaultRevision.update((revision) => revision + 1)
    }

    /**
     * An icon of an SVG pack (the default one when `pack` is unset), or `undefined` when the pack doesn't have it. Throws
     * when the pack isn't registered or isn't an SVG pack.
     */
    getSvgIcon(name: string, pack?: string): NbIconDefinition | undefined {
        const iconsPack = pack ? this.getPackOrThrow(pack) : this.getDefaultPackOrThrow()

        if (iconsPack.type !== NbIconPackType.SVG) {
            throwWrongPackTypeError(iconsPack.name, iconsPack.type, 'SVG')
        }

        const icon = this.getIconFromPack(name, iconsPack)

        if (!icon) {
            if ((typeof ngDevMode === 'undefined' || ngDevMode) && name) {
                this.warnMissing(name, iconsPack)
            }
            return undefined
        }

        return {
            name,
            pack: iconsPack.name,
            type: NbIconPackType.SVG,
            icon: this.createSvgIcon(name, icon, iconsPack.params)
        }
    }

    /**
     * An icon of a font pack (the default one when `pack` is unset). A font pack holds no icons, so any name gives one.
     * Throws when the pack isn't registered or isn't a font pack.
     */
    getFontIcon(name: string, pack?: string): NbIconDefinition {
        const iconsPack = pack ? this.getPackOrThrow(pack) : this.getDefaultPackOrThrow()

        if (iconsPack.type !== NbIconPackType.FONT) {
            throwWrongPackTypeError(iconsPack.name, iconsPack.type, 'Font')
        }

        const icon = this.getIconFromPack(name, iconsPack) ?? ''
        const params: NbFontIconPackParams = iconsPack.params
        const iconContent = params.ligature ? name : icon

        return {
            name,
            pack: iconsPack.name,
            type: NbIconPackType.FONT,
            icon: this.createFontIcon(name, iconContent, iconsPack.params)
        }
    }

    /**
     * An icon of a pack of either type, as `getSvgIcon` and `getFontIcon` give it.
     *
     * @param style the style to use where the pack has the icon in both, see `NbComponentDefaults.iconStyle`
     */
    getIcon(name: string, pack?: string, style?: NbIconStyle): NbIconDefinition | undefined {
        const iconsPack = pack ? this.getPackOrThrow(pack) : this.getDefaultPackOrThrow()
        const { params } = iconsPack
        const styled = style && (params.styledName ? params.styledName(name, style) : this.styledName(name, style))
        // A font pack has whatever its own styledName names.
        const has = styled && (iconsPack.icons.has(styled) || (!!params.styledName && iconsPack.type === NbIconPackType.FONT))
        const resolvedName = styled && has ? styled : name

        if (iconsPack.type === NbIconPackType.SVG) {
            return this.getSvgIcon(resolvedName, pack)
        }

        return this.getFontIcon(resolvedName, pack)
    }

    /**
     * The name of an icon in the other style: `star-outline` for `star` in the outline style, `star` for `star-outline`
     * in the filled one. `getIcon` uses it where the pack has it, unless the pack's params give their own `styledName`.
     */
    protected styledName(name: string, style: NbIconStyle): string {
        const outline = name.endsWith('-outline')
        if (style === 'filled') {
            return outline ? name.slice(0, -'-outline'.length) : name
        }
        return outline ? name : `${name}-outline`
    }

    // The icons a dev-mode warning was given for, so each is named once: by pack, then name.
    protected readonly warned = new Set<string>()

    // In dev mode, names an icon its pack doesn't have, once, unless it arrives meanwhile, e.g. an app's own registered
    // a moment later; and the packs that do have it.
    protected warnMissing(name: string, pack: NbIconPack) {
        const key = `${pack.name}\u0000${name}`
        if (this.warned.has(key)) {
            return
        }
        this.warned.add(key)
        setTimeout(() => {
            if (this.packs.get(pack.name)?.icons.has(name)) {
                return
            }
            const others = [...this.packs.values()].filter((other) => other.name !== pack.name && other.icons.has(name))
            const elsewhere = others.length
                ? ` The ${others.map((other) => `'${other.name}'`).join(', ')} pack${others.length > 1 ? 's have' : ' has'} it: set \`pack\` to take it from there.`
                : ''
            console.warn(
                `nb-icon: the '${pack.name}' icon pack has no icon '${name}', so it shows nothing. Check the name, or `
                + `register the icon with NbIconLibraries.registerSvgIcons('${pack.name}', { '${name}': … }).${elsewhere}`
            )
        })
    }

    // A pack's icon is markup, which the pack may make icons of itself, or an icon of its own.
    protected createSvgIcon(name: string, content: NbIcon | string, params: NbIconPackParams): NbIcon {
        if (typeof content !== 'string') {
            return content
        }
        return params.createIcon ? params.createIcon(name, content, params) : new NbSvgIcon(name, content, params)
    }

    // A pack's icon is a character or ligature, or an icon of its own.
    protected createFontIcon(name: string, content: NbIcon | string, params: NbFontIconPackParams): NbIcon {
        return typeof content === 'string' ? new NbFontIcon(name, content, params) : content
    }

    // Registers a pack, which also replaces the default pack when it has the same name.
    protected setPack(pack: NbIconPack) {
        this.packs.set(pack.name, pack)
        if (this.defaultPack?.name === pack.name) {
            this.defaultPack = pack
            this.defaultRevision.update((revision) => revision + 1)
        }
        this.changed(pack.name)
    }

    // An SVG pack for icons given before their pack.
    protected addPack(name: string): NbIconPack {
        const pack: NbIconPack = { name, icons: new Map(), params: {}, type: NbIconPackType.SVG }
        this.packs.set(name, pack)
        this.addedPacks.add(pack)
        return pack
    }

    protected getPackOrThrow(name: string): NbIconPack {
        const pack = this.packs.get(name)
        if (!pack) {
            throwPackNotFoundError(name)
        }
        return pack
    }

    protected getDefaultPackOrThrow(): NbIconPack {
        this.defaultRevision()
        if (!this.defaultPack) {
            throwNoDefaultPackError()
        }
        return this.defaultPack
    }

    // An icon of a pack, or nothing while it loads.
    protected getIconFromPack(name: string, pack: NbIconPack): NbIcon | string | undefined {
        this.revision(pack.name, name)()
        const icon = pack.icons.get(name)
        return typeof icon === 'function' ? this.load(name, pack, icon) : icon
    }

    // An icon the server loaded comes with the page; any other starts loading, once at a time.
    protected load(name: string, pack: NbIconPack, loader: NbIconLoader): string | undefined {
        const key = makeStateKey<string>(`nb-icon:${pack.name}:${name}`)
        const transferred = this.transferState.get(key, null)
        if (transferred !== null) {
            pack.icons.set(name, transferred)
            return transferred
        }

        const loading = this.loading.get(pack) ?? new Set<string>()
        this.loading.set(pack, loading)
        if (loading.has(name)) {
            return undefined
        }
        loading.add(name)
        const done = this.pendingTasks.add()
        loader()
            .then((loaded) => {
                const icon = typeof loaded === 'object' && 'default' in loaded ? loaded.default : loaded
                // The pack, or the icon, may have been replaced meanwhile.
                if (this.packs.get(pack.name) !== pack || pack.icons.get(name) !== loader) {
                    return
                }
                pack.icons.set(name, icon)
                if (this.server && typeof icon === 'string') {
                    this.transferState.set(key, icon)
                }
                this.changed(pack.name, name)
            }, (error: unknown) => this.errorHandler.handleError(error))
            .finally(() => {
                loading.delete(name)
                done()
            })
        return undefined
    }

    protected revision(pack: string, name: string): WritableSignal<number> {
        const icons = this.revisions.get(pack) ?? new Map<string, WritableSignal<number>>()
        this.revisions.set(pack, icons)
        const revision = icons.get(name) ?? signal(0)
        icons.set(name, revision)
        return revision
    }

    // Tells look-ups of a pack's icon, or of all its icons, that it changed.
    protected changed(pack: string, name?: string) {
        const icons = this.revisions.get(pack)
        for (const [iconName, revision] of icons ?? []) {
            if (name === undefined || iconName === name) {
                revision.update((value) => value + 1)
            }
        }
    }
}
