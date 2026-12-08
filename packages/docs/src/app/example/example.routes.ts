import { Routes } from '@angular/router'

export const EXAMPLE_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./example.component').then((m) => m.NgdExampleComponent),
        children: [
            // The playground's canvas, which shows the story it's sent, in the playground's theme.
            {
                path: 'story',
                loadComponent: () => import('../playground/story-canvas.component').then((m) => m.NgdStoryCanvasComponent)
            },
            {
                path: '',
                loadChildren: () => import('../../../../playground/src/playground/playground.routes').then((m) => m.PLAYGROUND_ROUTES)
            },
            {
                path: '**',
                loadComponent: () => import('./example-404.component').then((m) => m.NgdExample404Component)
            }
        ]
    }
]
