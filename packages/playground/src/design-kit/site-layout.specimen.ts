import { Component, inject, ViewEncapsulation } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import {
    NbButtonComponent,
    NbContextMenuDirective,
    NbIconComponent,
    NbLayoutModule,
    NbRouteTabsetComponent,
    NbShownAboveDirective,
    NbShownBelowDirective,
    NbThemeService,
    type NbMenuItem,
    type NbRouteTab
} from '@liquid-js/lyr-core'

import { loadPlaygroundTheme } from '../playground/playground-theme'
import { kit } from './specimen'

/**
 * A website's screen, in one markup: a header with the brand, the sections as links, which fold into a menu button
 * below `md`, and the calls to action; an empty column for the page's sections; and a footer with the brand, columns
 * of links and a copyright line. The header and the footer line up with the page's sides, `--nb-layout-gutter`. The
 * `device` query parameter names the size the capture opens it at, and `menu=open` opens a phone's menu, as the route
 * tabset's folded tabs open theirs.
 */
@Component({
    template: `
        @if (themeLoaded()) {
        <nb-layout class="kit-site"
            [attr.data-kit]="kit('site-layout', { device, menu })"
            [attr.data-kit-open]="menu === 'open' ? '.kit-menu-button' : null">
            <nb-layout-header>
                <span class="kit-brand">Acme</span>
                <!-- In code, collapse="menu" below="md" folds the tabs into the menu button at the end: the kit draws the button, as a
                    route tabset's symbols are its tabs. -->
                <nb-route-tabset *nbShownAbove="'md'"
                    [tabs]="sections"
                    [activeLinkOptions]="activeLinkOptions"
                    outlet="false"
                    showIcons="false" />
                <span class="kit-actions">
                    <!-- Named by what they're for, so a design's overrides of each are the same at every size. -->
                    <button *nbShownAbove="'md'"
                        nbButton
                        ghost
                        class="kit-second-action"
                        type="button">Sign in</button>
                    <button nbButton
                        status="primary"
                        class="kit-main-action"
                        type="button">Get started</button>
                    <button *nbShownBelow="'md'"
                        nbButton
                        ghost
                        class="kit-menu-button"
                        type="button"
                        aria-label="Open the menu"
                        [nbContextMenu]="menuItems">
                        <nb-icon icon="menu-outline" />
                    </button>
                </span>
            </nb-layout-header>
            <!-- The page's sections are the design's own. -->
            <nb-layout-column />
            <nb-layout-footer>
                <div class="kit-footer">
                    <div class="kit-about">
                        <span class="kit-brand">Acme</span>
                        <p>Tools for small teams.</p>
                    </div>
                    <div class="kit-link-columns">
                        @for (column of footer; track column.title) {
                        <div class="kit-links">
                            <span class="label">{{ column.title }}</span>
                            @for (link of column.links; track link) {
                            <a href="#">{{ link }}</a>
                            }
                        </div>
                        }
                    </div>
                </div>
                <p class="kit-copyright caption">© 2026 Acme Ltd.</p>
            </nb-layout-footer>
        </nb-layout>
        }
    `,
    styles: `
        .kit-site {
            --header-padding: 0 var(--nb-layout-gutter);
            --footer-padding: 2.5rem var(--nb-layout-gutter) 1.5rem;
        }

        .kit-brand {
            font-weight: 700;
        }

        // The sections follow the brand and take the room up to the actions, without the tabs' line.
        .kit-site nb-route-tabset {
            --route-tabset-divider-width: 0;

            flex: 1;
            min-width: 0;
            margin-inline: 1.5rem;
        }

        .kit-actions {
            display: flex;
            gap: 0.5rem;
            margin-inline-start: auto;
        }

        .kit-site nb-layout-footer > nav {
            flex-direction: column;
            align-items: stretch;
            gap: 2rem;
        }

        // The about column beside the links' columns, over them on a phone: each a block that grows with its text.
        .kit-footer {
            display: flex;
            gap: 2rem;

            @media (width <= 767.98px) {
                flex-direction: column;
            }
        }

        // Side by side, two fifths and three; one under the other on a phone, each as tall as its content.
        @media (width > 767.98px) {
            .kit-footer {
                align-items: flex-start;
            }

            .kit-about {
                flex: 2;
            }

            .kit-link-columns {
                flex: 3;
            }
        }

        .kit-link-columns {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            align-items: start;
            gap: 2rem;
        }

        // Each column's texts wrap at its width, as a long link does; the brand is as wide as it is.
        .kit-about,
        .kit-links {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }

        .kit-about .kit-brand {
            align-self: flex-start;
        }

        .kit-links a {
            text-decoration: none;
        }

        .kit-about p,
        .kit-copyright {
            margin: 0;
        }
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [NbLayoutModule, NbRouteTabsetComponent, NbButtonComponent, NbContextMenuDirective, NbIconComponent, NbShownAboveDirective, NbShownBelowDirective]
})
export class SiteLayoutSpecimenComponent {
    readonly kit = kit
    readonly themeLoaded = loadPlaygroundTheme()
    readonly device = inject(ActivatedRoute).snapshot.queryParamMap.get('device') ?? 'laptop'
    readonly menu = inject(ActivatedRoute).snapshot.queryParamMap.get('menu') ?? 'closed'

    readonly sections: NbRouteTab[] = [
        { title: 'Features', route: '/design-kit/site-layout' },
        { title: 'Pricing', route: '/design-kit/site-layout/pricing' },
        { title: 'Customers', route: '/design-kit/site-layout/customers' },
        { title: 'Blog', route: '/design-kit/site-layout/blog' }
    ]

    // The sections the menu button opens on a phone, as the route tabset's folded tabs are.
    readonly menuItems: NbMenuItem[] = this.sections.map((section) => ({ title: section.title ?? '', link: String(section.route) }))

    readonly footer = [
        { title: 'Product', links: ['Features', 'Pricing', 'Changelog'] },
        { title: 'Company', links: ['About', 'Careers', 'Contact'] },
        { title: 'Resources', links: ['Blog', 'Help', 'Privacy'] }
    ]

    // The capture adds query parameters, which don't make another tab active.
    readonly activeLinkOptions = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' } as const

    constructor() {
        inject(NbThemeService).changeTheme(inject(ActivatedRoute).snapshot.queryParamMap.get('theme') ?? 'default')
    }
}
