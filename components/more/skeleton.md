# Skeleton

## NbSkeletonDirective

Shows an element as a placeholder while its content loads: the content is hidden and the element's own box is
painted, with a shimmer whose waves move across the page at a steady pace, over all placeholders as one.

```html
<h3 [nbSkeleton]="!user">{{ user?.name ?? 'Jane Doe' }}</h3>
```

### Example: Showcase

`skeleton/skeleton-showcase.component.ts`:

```ts
import { Component, signal } from '@angular/core'
import {
    NbCardComponent,
    NbCardBodyComponent,
    NbCardFooterComponent,
    NbButtonComponent,
    NbSkeletonDirective
} from '@liquid-js/lyr-core'

interface Profile {
    name: string
    initials: string
    role: string
    bio: string
}

@Component({
    selector: 'nb-skeleton-showcase',
    templateUrl: './skeleton-showcase.component.html',
    styles: `
    .profile {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
    }

    .avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: none;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      background: var(--color-primary-default);
      color: var(--text-control-color);
    }

    h3 {
      margin: 0;
    }

    p {
      margin: 0.5rem 0 0;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbCardFooterComponent, NbButtonComponent, NbSkeletonDirective]
})
export class SkeletonShowcaseComponent {
    readonly profile = signal<Profile | undefined>(undefined)

    /** What a profile looks like while it loads. */
    readonly sample: Profile = {
        name: 'Jane Doe',
        initials: 'JD',
        role: 'Product designer',
        bio: 'Designs the onboarding and billing pages, and looks after the design system and its documentation.'
    }

    constructor() {
        this.reload()
    }

    reload() {
        this.profile.set(undefined)
        setTimeout(
            () =>
                this.profile.set({
                    name: 'Alex Smith',
                    initials: 'AS',
                    role: 'Support engineer',
                    bio: 'Answers questions about accounts and invoices, and writes the help centre articles on billing.'
                }),
            2000
        )
    }
}
```

`skeleton/skeleton-showcase.component.html`:

```html
<nb-card>
    <nb-card-body [attr.aria-busy]="!profile()">
        @let shown = profile() ?? sample;
        <div class="profile">
            <div class="avatar"
                [nbSkeleton]="!profile()"
                nbSkeletonShape="circle">{{ shown.initials }}</div>
            <div>
                <h3 class="subtitle"><span [nbSkeleton]="!profile()">{{ shown.name }}</span></h3>
                <div class="caption"><span [nbSkeleton]="!profile()">{{ shown.role }}</span></div>
                <p class="paragraph"><span [nbSkeleton]="!profile()">{{ shown.bio }}</span></p>
            </div>
        </div>
    </nb-card-body>
    <nb-card-footer>
        <button nbButton
            size="small"
            [disabled]="!profile()"
            (click)="reload()">Reload</button>
    </nb-card-footer>
</nb-card>
```

The placeholder takes the shape of the content, so give it sample content while loading, e.g. a typical name. On an
inline element, such as a `span` in a paragraph, each line of text is its own bar. `nbSkeletonShape="circle"`
rounds it, e.g. for an avatar, and `nbSkeletonWidth` sizes an element with no content yet.

While loading, the element is `inert`: its sample content can't be focused or clicked, and assistive technologies
skip it. Tell them the region is loading on the region itself, e.g. with `aria-busy="true"`. The shimmer stands
still when the user prefers reduced motion.

### Inputs

- `nbSkeleton`: `boolean` — Whether the element shows as a placeholder; on its own, `nbSkeleton` always does.
- `nbSkeletonShape`: `'text' | 'circle'` — The placeholder's shape: `text` (default) follows the element, `circle` rounds it.
- `nbSkeletonWidth`: `string | undefined` — The width of an element with no content yet, e.g. `8rem` or `60%`.

### Theme variables

- `skeleton-background-color`: `rgba(143, 155, 179, 0.24)`, following `color-basic-transparent-300`
- `skeleton-highlight-color`: `rgba(255, 255, 255, 0.75)`
- `skeleton-border-radius`: `0.25rem`, following `border-radius`

This page on the web: https://liquid-js.github.io/lyra/components/more/skeleton/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
