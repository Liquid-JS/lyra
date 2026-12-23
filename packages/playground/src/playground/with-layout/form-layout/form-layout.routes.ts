import { Routes } from '@angular/router'

export const FORM_LAYOUT_ROUTES: Routes = [
    {
        path: 'form-layout-showcase.component',
        loadComponent: () => import('./form-layout-showcase.component').then((m) => m.FormLayoutShowcaseComponent)
    },
    {
        path: 'form-layout-start.component',
        loadComponent: () => import('./form-layout-start.component').then((m) => m.FormLayoutStartComponent)
    },
    {
        path: 'form-layout-list.component',
        loadComponent: () => import('./form-layout-list.component').then((m) => m.FormLayoutListComponent)
    }
]
