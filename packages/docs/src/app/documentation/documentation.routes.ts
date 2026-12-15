import { inject } from '@angular/core'
import { RedirectFunction, Router, Routes } from '@angular/router'

/** A redirect to `url` that keeps the query and fragment it was reached with. */
export function redirectTo(url: string): RedirectFunction {
    return ({ queryParams, fragment }) => inject(Router).createUrlTree([url], { queryParams, fragment: fragment ?? undefined })
}

/**
 * An area's routes, around its pages' (see scripts/docs/pages.ts): its own path opens `first`, its first page, and a
 * path it has no page at says so. Redirects happen here, so a page renders once, at its final URL.
 */
export const documentationRoutes = (first: string, pages: Routes): Routes => [
    { path: '', pathMatch: 'full', redirectTo: redirectTo(first) },
    {
        path: '',
        loadComponent: () => import('./documentation.component').then((m) => m.NgdDocumentationComponent),
        children: [
            ...pages,
            { path: '**', loadComponent: () => import('./page/page.component').then((m) => m.NgdPageComponent) }
        ]
    }
]
