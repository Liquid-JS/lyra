import { Routes } from '@angular/router'
import { provideNbMenu } from '@liquid-js/lyr-core'

export const SPLIT_BUTTON_ROUTES: Routes = [
    {
        path: '',
        providers: [
            provideNbMenu()
        ],
        children: [
            {
                path: 'split-button-showcase.component',
                loadComponent: () => import('./split-button-showcase.component').then((m) => m.SplitButtonShowcaseComponent)
            },
            {
                path: 'split-button-appearances.component',
                loadComponent: () => import('./split-button-appearances.component').then((m) => m.SplitButtonAppearancesComponent)
            }
        ]
    }
]
