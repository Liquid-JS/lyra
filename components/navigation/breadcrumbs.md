# Breadcrumbs

## NbBreadcrumbsComponent

Shows the pages leading to the current one, e.g. above its title. Each `nb-breadcrumb` holds a link to a page, and
the last one the current page:

```html
<nb-breadcrumbs>
  <nb-breadcrumb><a routerLink="/">Home</a></nb-breadcrumb>
  <nb-breadcrumb><a routerLink="/orders">Orders</a></nb-breadcrumb>
  <nb-breadcrumb>Order #1042</nb-breadcrumb>
</nb-breadcrumbs>
```

### Example: Showcase

`breadcrumbs/breadcrumbs-showcase.component.ts`:

```ts
import { Component, computed, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import {
    NbCardComponent,
    NbCardHeaderComponent,
    NbListComponent,
    NbListItemComponent,
    NbBreadcrumbsComponent,
    NbBreadcrumbComponent
} from '@liquid-js/lyr-core'
import { map } from 'rxjs'

interface Folder {
    [name: string]: Folder
}

const files: Folder = {
    Documents: {
        2026: { Invoices: {}, Contracts: {} },
        2025: { Invoices: {} }
    },
    Photos: { Holidays: {} }
}

@Component({
    selector: 'nb-breadcrumbs-showcase',
    templateUrl: './breadcrumbs-showcase.component.html',
    styleUrls: ['./breadcrumbs-showcase.component.scss'],
    imports: [
        NbBreadcrumbsComponent,
        NbBreadcrumbComponent,
        NbCardComponent,
        NbCardHeaderComponent,
        NbListComponent,
        NbListItemComponent,
        RouterLink
    ]
})
export class BreadcrumbsShowcaseComponent {
    protected readonly route = inject(ActivatedRoute)

    readonly path = toSignal(this.route.queryParamMap.pipe(map((params) => params.get('path') ?? '')), {
        initialValue: ''
    })

    readonly trail = computed(() => {
        const names = this.path().split('/').filter(Boolean)
        return [
            { name: 'Files', path: '' },
            ...names.map((name, i) => ({ name, path: names.slice(0, i + 1).join('/') }))
        ]
    })

    readonly folders = computed(() => {
        let folder: Folder | undefined = files
        for (const name of this.path().split('/').filter(Boolean)) {
            folder = folder?.[name]
        }
        return Object.keys(folder ?? {})
    })
}
```

`breadcrumbs/breadcrumbs-showcase.component.html`:

```html
<nb-card>
    <nb-card-header>
        <nb-breadcrumbs>
            @for (folder of trail(); track folder.path; let last = $last) {
            <nb-breadcrumb>
                @if (last) {
                {{ folder.name }}
                } @else {
                <a routerLink="."
                    [queryParams]="{ path: folder.path || null }">{{ folder.name }}</a>
                }
            </nb-breadcrumb>
            }
        </nb-breadcrumbs>
        <h6>{{ trail().at(-1)?.name }}</h6>
    </nb-card-header>
    <nb-list>
        @for (name of folders(); track name) {
        <nb-list-item>
            <a routerLink="."
                [queryParams]="{ path: path() ? path() + '/' + name : name }">{{ name }}</a>
        </nb-list-item>
        } @empty {
        <nb-list-item class="empty">No folders</nb-list-item>
        }
    </nb-list>
</nb-card>
```

`breadcrumbs/breadcrumbs-showcase.component.scss`:

```scss
@use "@liquid-js/lyr-core/styles/theming" as *;

h6 {
    margin: 0;
}

.empty {
    color: nb-theme(text-hint-color);
}
```

It's a navigation landmark named "Breadcrumb", which `aria-label` changes, with a list of the breadcrumbs. The last one
is marked as the current page, and the separators are hidden from screen readers. Long trails wrap onto more
lines.

The separator is a `/`, or the icon of the app's `breadcrumbs.separatorIcon` default (`provideNbComponentDefaults`),
e.g. a chevron, as the Windows look gives: `breadcrumbs-separator-icon-size` tall, and mirrored in right-to-left
text. An `ng-template` with `nbBreadcrumbSeparator` replaces either, e.g. with an icon of the trail's own; mirror an
arrow in it for right-to-left text yourself, as icons aren't mirrored:

### Example: Custom separator

`breadcrumbs/breadcrumbs-separator.component.ts`:

```ts
import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
    NbCardBodyComponent,
    NbCardComponent,
    NbIconComponent,
    NbBreadcrumbsComponent,
    NbBreadcrumbComponent,
    NbBreadcrumbSeparatorDirective
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-breadcrumbs-separator',
    templateUrl: './breadcrumbs-separator.component.html',
    styleUrls: ['./breadcrumbs-separator.component.scss'],
    imports: [NbBreadcrumbsComponent, NbBreadcrumbComponent, NbBreadcrumbSeparatorDirective, NbCardComponent, NbCardBodyComponent, NbIconComponent, RouterLink]
})
export class BreadcrumbsSeparatorComponent {}
```

`breadcrumbs/breadcrumbs-separator.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-breadcrumbs>
            <ng-template nbBreadcrumbSeparator>
                <nb-icon icon="chevron-right-outline" />
            </ng-template>
            <nb-breadcrumb><a routerLink=".">Settings</a></nb-breadcrumb>
            <nb-breadcrumb><a routerLink=".">Team</a></nb-breadcrumb>
            <nb-breadcrumb>Members</nb-breadcrumb>
        </nb-breadcrumbs>
    </nb-card-body>
</nb-card>
```

`breadcrumbs/breadcrumbs-separator.component.scss`:

```scss
@use "@liquid-js/lyr-core/styles/theming" as *;

// Icons aren't mirrored, so point the arrow the way the text reads.
:host nb-icon {
    @include nb-rtl(transform, scaleX(-1));
}
```

### Inputs

- `aria-label`: `string | undefined` — Names the navigation landmark; "Breadcrumb" by default.

### Properties

- `breadcrumbs`: `Signal<readonly NbBreadcrumbComponent[]>`
- `last`: `Signal<NbBreadcrumbComponent | undefined>`
- `separatorIcon`: `Signal<string | NbIconConfig | undefined>`
- `separatorTemplate`: `Signal<TemplateRef<any> | undefined>`

### Theme variables

- `breadcrumbs-gap`: `0.5rem`
- `breadcrumbs-text-color`: `#8f9bb3`, following `text-hint-color`
- `breadcrumbs-text-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `breadcrumbs-text-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `breadcrumbs-text-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `breadcrumbs-text-line-height`: `1.125rem`, following `text-paragraph-2-line-height`
- `breadcrumbs-link-text-color`: `#8f9bb3`, following `text-hint-color`
- `breadcrumbs-link-hover-text-color`: `#5c89e4`, following `link-text-hover-color`
- `breadcrumbs-link-focus-text-color`: `#222b45`, following `text-basic-color`
- `breadcrumbs-link-outline-width`: `0.375rem`, following `outline-width`
- `breadcrumbs-link-outline-color`: `rgba(143, 155, 179, 0.16)`, following `outline-color`
- `breadcrumbs-link-border-radius`: `0.25rem`, following `border-radius`
- `breadcrumbs-current-text-color`: `#222b45`, following `text-basic-color`
- `breadcrumbs-separator-text-color`: `#8f9bb3`, following `text-hint-color`
- `breadcrumbs-separator-icon-size`: `1em`

## NbBreadcrumbComponent

A breadcrumb in `nb-breadcrumbs`: a link to a page, or the current page as text.

## NbBreadcrumbSeparatorDirective

Replaces the `/` between breadcrumbs, e.g. with an icon.

```html
<ng-template nbBreadcrumbSeparator><nb-icon icon="chevron-right-outline" /></ng-template>
```

This page on the web: https://liquid-js.github.io/lyra/components/navigation/breadcrumbs/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
