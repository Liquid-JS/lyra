import { Routes } from '@angular/router'
import { provideNbDatepicker, provideNbDialog, provideNbMenu, provideNbToastr } from '@liquid-js/lyr-core'
import { nbAndroidLook } from '@liquid-js/lyr-native/android'
import { nbGnomeLook } from '@liquid-js/lyr-native/gnome'
import { nbIosLook } from '@liquid-js/lyr-native/ios'
import { nbKdeLook } from '@liquid-js/lyr-native/kde'
import { nbMacosLook } from '@liquid-js/lyr-native/macos'
import { nbWindowsLook } from '@liquid-js/lyr-native/windows'
import { provideNbPlatformLooks } from '@liquid-js/lyr-native/looks'

import { LooksLabState } from './looks-lab'

/**
 * The looks lab: one small app in every platform look, `?look=ios&scheme=dark` picking the look and the colour scheme
 * (see `LooksLabState`), at a phone's width or a desktop's.
 */
export const LOOKS_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./looks-shell.component').then((m) => m.LooksShellComponent),
        providers: [
            LooksLabState,
            provideNbPlatformLooks(nbIosLook, nbAndroidLook, nbMacosLook, nbWindowsLook, nbGnomeLook, nbKdeLook),
            provideNbDatepicker(),
            provideNbDialog(),
            provideNbToastr(),
            provideNbMenu()
        ],
        children: [
            { path: '', pathMatch: 'full', redirectTo: 'projects' },
            {
                path: 'projects',
                data: { title: 'Projects' },
                loadComponent: () => import('./looks-projects.component').then((m) => m.LooksProjectsComponent)
            },
            {
                path: 'projects/new',
                data: { title: 'New project', back: true },
                loadComponent: () => import('./looks-new-project.component').then((m) => m.LooksNewProjectComponent)
            },
            {
                path: 'projects/:id',
                data: { title: 'Project', back: true },
                loadComponent: () => import('./looks-project.component').then((m) => m.LooksProjectComponent)
            },
            {
                path: 'tasks',
                data: { title: 'Tasks' },
                loadComponent: () => import('./looks-tasks.component').then((m) => m.LooksTasksComponent)
            },
            {
                path: 'archive',
                data: { title: 'Archive' },
                loadComponent: () => import('./looks-archive.component').then((m) => m.LooksArchiveComponent)
            },
            {
                path: 'settings',
                data: { title: 'Settings' },
                loadComponent: () => import('./looks-settings.component').then((m) => m.LooksSettingsComponent)
            }
        ]
    }
]
