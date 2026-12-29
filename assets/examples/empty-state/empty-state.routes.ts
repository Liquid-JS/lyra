import { Routes } from '@angular/router'

export const EMPTY_STATE_ROUTES: Routes = [
    {
        path: 'empty-state-showcase.component',
        loadComponent: () => import('./empty-state-showcase.component').then((m) => m.EmptyStateShowcaseComponent)
    },
    {
        path: 'empty-state-folder.component',
        loadComponent: () => import('./empty-state-folder.component').then((m) => m.EmptyStateFolderComponent)
    },
    {
        path: 'empty-state-card.component',
        loadComponent: () => import('./empty-state-card.component').then((m) => m.EmptyStateCardComponent)
    }
]
