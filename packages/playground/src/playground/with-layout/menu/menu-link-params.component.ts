import { Component } from '@angular/core'
import { NbMenuItem, NbCardComponent, NbMenuComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-menu-link-params',
    templateUrl: './menu-link-params.component.html',
    imports: [NbCardComponent, NbMenuComponent]
})
export class MenuLinkParamsComponent {

    items: NbMenuItem[] = [
        {
            title: 'Menu link with parameters',
            expanded: true,
            children: [
                {
                    title: 'Router link',
                    link: '' // goes into angular `routerLink`
                },
                {
                    title: 'URL in href',
                    url: '/example/menu/menu-link-params.component#some-location' // goes directly into `href` attribute
                },
                {
                    title: 'Matches the path prefix',
                    link: '/example/menu/menu-link-params.component',
                    queryParams: { someUrlParam: 'true' },
                    pathMatch: 'prefix'
                },
                {
                    title: 'Opens in a new window',
                    url: 'https://github.com/Liquid-JS/lyra',
                    target: '_blank'
                },
                {
                    title: 'With an icon',
                    link: '/example/menu/menu-link-params.component',
                    icon: 'search-outline'
                },
                {
                    title: 'Hidden menu item',
                    link: '',
                    hidden: true
                }
            ]
        }
    ]
}
