import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NbIconComponent, NbLayoutColumnComponent, NbLayoutComponent, NbThemeService } from '@liquid-js/lyr-core'

import {
    EXAMPLE_APPS,
    NgdExampleApp,
    examplePicture,
    themeId
} from '../blocks/components/example-gallery-block/example-apps'
import { NgdFooterComponent } from '../@theme/components/footer/footer.component'
import { NGD_SITE_DESCRIPTION, NGD_SITE_TITLE, NGD_SITE_URL, NgdSeoService } from '../@theme/services'
import { NgdHeaderComponent } from '../@theme/components/header/header.component'

/** A picture of an example app's first screen, linking to it in its theme. */
interface NgdShot {
    app: NgdExampleApp
    picture: string
    link: string
    theme: string
    phone: boolean
}

// The showcases the home page shows, in its collage's order: large, two beside it, and a phone.
const SHOTS = ['website-midnight', 'shop-boutique', 'web-app-slate', 'mobile-app-candy']

function shotOf(id: string): NgdShot {
    const app = EXAMPLE_APPS.find((item) => item.id === id)
    if (!app) {
        throw new Error(`No example app ${id}`)
    }
    const [screen] = app.screens
    return {
        app,
        picture: examplePicture(app, screen),
        link: `/example/${screen.id}`,
        theme: themeId(app.theme),
        phone: app.devices[0] === 'phone'
    }
}

/** A picture of a showcase app on a real device, which links to the app in its theme. */
interface NgdDeviceTile {
    app: NgdExampleApp
    /** The screen's name, e.g. Events. */
    screen: string
    device: 'laptop' | 'desktop computer' | 'tablet' | 'phone'
    picture: string
    link: string
    theme: string
    /** The picture's proportions, which the tile keeps. */
    ratio: number
}

// The collage's rows: app, its screen, the device, and the picture's proportions. `yarn docs:home-devices` makes the
// pictures, with the same screens. The rows are about as long as each other, so the collage trims them alike.
const DEVICE_ROWS: Array<Array<[string, string, NgdDeviceTile['device'], number]>> = [
    [
        ['relay', 'home', 'laptop', 1200 / 950],
        ['pulse', 'today', 'phone', 1200 / 1500],
        ['summit', 'home', 'laptop', 1260 / 940],
        ['portfolio', 'home', 'tablet', 980 / 870],
        ['hub', 'tickets', 'laptop', 1200 / 950],
        ['book', 'book', 'phone', 1300 / 1900],
        ['learn', 'lesson', 'laptop', 1400 / 1000],
        ['wallet', 'overview', 'phone', 1540 / 1060],
        ['stay', 'listing', 'tablet', 1100 / 1300]
    ],
    [
        ['book', 'home', 'laptop', 1300 / 880],
        ['wallet', 'budgets', 'phone', 1040 / 1740],
        ['learn', 'catalogue', 'tablet', 960 / 850],
        ['stay', 'search', 'phone', 880 / 940],
        ['relay', 'events', 'laptop', 1300 / 950],
        ['summit', 'agenda', 'phone', 760 / 900],
        ['portfolio', 'work', 'desktop computer', 1500 / 1000],
        ['pulse', 'trends', 'phone', 700 / 700],
        ['hub', 'home', 'laptop', 1240 / 930]
    ]
]

function deviceTileOf([id, screen, device, ratio]: (typeof DEVICE_ROWS)[number][number]): NgdDeviceTile {
    const app = EXAMPLE_APPS.find((item) => item.id === id)
    const title = app?.screens.find((item) => item.id === `showcase/${id}/${screen}`)?.title
    if (!app || !title) {
        throw new Error(`No example app ${id} with a screen ${screen}`)
    }
    return {
        app,
        screen: title,
        device,
        picture: `assets/home-pictures/devices/${id}-${screen}.webp`,
        link: `/example/showcase/${id}/${screen}`,
        theme: themeId(app.theme),
        ratio
    }
}

/**
 * The docs' home: the library first, with what's in it, then its design in the example apps' pictures, what it's
 * built for, forms and data, theming, auth, security and extras.
 */
@Component({
    selector: 'ngd-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    imports: [
        NbIconComponent,
        NbLayoutComponent,
        NbLayoutColumnComponent,
        NgdFooterComponent,
        NgdHeaderComponent,
        RouterLink
    ]
})
export class NgdHomeComponent {
    protected readonly numbers = [
        { value: '54', label: 'Components' },
        { value: '7', label: 'Extras' },
        { value: '6', label: 'Themes' },
        { value: '274', label: 'Icons' },
        { value: '3,700', label: 'Theme variables' }
    ]

    protected readonly shots = SHOTS.map(shotOf)
    protected readonly deviceRows = DEVICE_ROWS.map((row) => row.map(deviceTileOf))
    // Each row's width, from its pictures' proportions at the tiles' height, which the collage trims both rows to.
    protected readonly rowWidths = this.deviceRows.map((row) => {
        const ratios = row.reduce((sum, tile) => sum + tile.ratio, 0)
        return `calc(${ratios.toFixed(4)} * var(--tile-height) + ${row.length - 1} * var(--tile-gap))`
    })

    protected readonly pillars = [
        {
            icon: 'grid-outline',
            title: 'Components',
            text: 'From buttons and forms to data tables, calendars, charts and chat: standalone, signal-based and zoneless.'
        },
        {
            icon: 'color-palette-outline',
            title: 'A design system',
            text: 'Six themes, a theme variable for every detail, and shapes, sizes and appearances set once for a whole app.'
        },
        {
            icon: 'globe-2-outline',
            title: 'Built for real apps',
            text: 'Keyboard and screen reader support, right to left, translations, and pages rendered on the server.'
        }
    ]

    protected readonly forms = [
        'Validation that shows each field’s errors, with rules as functions, directives or signal forms',
        'Inputs for dates, times, phone numbers, colours and masked values',
        'A data table that sorts, filters, pages and selects, with rows that expand'
    ]

    protected readonly theming = [
        'Pick a colour and get its shades; set fonts, corners and text size',
        'Make buttons round or controls smaller for the whole app at once',
        'See it on the example apps and on every control in every state',
        'Copy the result as Sass, CSS variables or component defaults'
    ]

    protected readonly more = [
        {
            icon: 'person-outline',
            title: 'Auth',
            text: 'Sign-in pages and strategies for passwords, OAuth2 with PKCE and Firebase, with tokens kept for you.',
            link: '/extras/auth/introduction'
        },
        {
            icon: 'shield-outline',
            title: 'Security',
            text: 'Roles and permissions, with an access check for templates and code.',
            link: '/extras/security/introduction'
        },
        {
            icon: 'cube-outline',
            title: 'Extras',
            text: 'A markdown editor and viewer, charts, QR codes, phone numbers, colour pickers and input masks.',
            link: '/extras'
        },
        {
            icon: 'layers-outline',
            title: 'Design kit',
            text: 'The components as Sketch symbols, with a plugin that applies your theme and a map from the design to code.',
            link: '/docs/guides/design-kit'
        }
    ]

    protected readonly collage = viewChild.required<ElementRef<HTMLElement>>('collage')

    constructor() {
        inject(NgdSeoService).setPage({
            title: NGD_SITE_TITLE,
            description: NGD_SITE_DESCRIPTION,
            path: '',
            structuredData: {
                '@context': 'https://schema.org',
                '@graph': [
                    { '@type': 'WebSite', 'name': 'Lyra', 'url': NGD_SITE_URL, 'description': NGD_SITE_DESCRIPTION },
                    {
                        '@type': 'SoftwareSourceCode',
                        'name': 'Lyra',
                        'description': NGD_SITE_DESCRIPTION,
                        'url': NGD_SITE_URL,
                        'codeRepository': 'https://github.com/Liquid-JS/lyra',
                        'programmingLanguage': 'TypeScript',
                        'runtimePlatform': 'Angular',
                        'license': 'https://opensource.org/licenses/MIT'
                    }
                ]
            }
        })
        inject(NbThemeService).changeTheme('docs-home')

        // The collage opens scrolled to its middle; in right-to-left text, scrolling from the start is to the left.
        afterNextRender(() => {
            const band = this.collage().nativeElement
            const middle = (band.scrollWidth - band.clientWidth) / 2
            band.scrollLeft = getComputedStyle(band).direction === 'rtl' ? -middle : middle
            // A drag doesn't open the picture it ended on: stopped here, the click doesn't reach its link.
            band.addEventListener('click', (event) => {
                if (this.dragged) {
                    event.preventDefault()
                    event.stopPropagation()
                    this.dragged = false
                }
            }, true)
        })
    }

    // A mouse scrolls the collage by dragging it, as a finger does.
    protected readonly dragging = signal(false)
    protected dragStart?: { x: number, scroll: number }
    protected dragged = false

    protected startDrag(event: PointerEvent) {
        if (event.pointerType === 'mouse' && event.button === 0) {
            this.dragStart = { x: event.clientX, scroll: this.collage().nativeElement.scrollLeft }
            this.dragged = false
        }
    }

    protected drag(event: PointerEvent) {
        const start = this.dragStart
        if (!start) {
            return
        }
        const distance = event.clientX - start.x
        if (!this.dragging() && Math.abs(distance) > 5) {
            this.dragging.set(true)
            this.dragged = true
        }
        if (this.dragging()) {
            this.collage().nativeElement.scrollLeft = start.scroll - distance
        }
    }

    protected endDrag() {
        this.dragStart = undefined
        this.dragging.set(false)
    }
}
