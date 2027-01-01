# User (Avatar)

## NbUserComponent

A user's avatar with their name and title beside it.

### Example: Showcase

`user/user-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbUserComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-user-showcase',
    templateUrl: './user-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbUserComponent]
})
export class UserShowcaseComponent {
}
```

`user/user-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            badgeText="99+"
            badgeStatus="success"
            badgePosition="bottom right" />

    </nb-card-body>
</nb-card>
```

```html
<nb-user name="John Doe" title="Engineer"></nb-user>
```

### Installation

Import `NbUserComponent` into your standalone component:
```ts
@Component({
  imports: [NbUserComponent],
})
export class PageComponent { }
```

### Usage

`size` sizes it:

### Example: Multiple Sizes

`user/user-sizes.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbUserComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-user-sizes',
    templateUrl: './user-sizes.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbUserComponent]
})
export class UserSizesComponent {
}
```

`user/user-sizes.component.html`:

```html
<nb-card>
    <nb-card-body>

        <nb-user size="tiny"
            name="John Doe"
            title="Engineer"
            [showTitle]="false" />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <nb-user size="small"
            name="John Doe"
            title="Engineer"
            [showTitle]="false" />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <nb-user size="medium"
            name="John Doe"
            title="Engineer" />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <nb-user size="large"
            name="John Doe"
            title="Engineer" />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>
        <nb-user size="giant"
            name="John Doe"
            title="Engineer" />
    </nb-card-body>
</nb-card>
```

`showName`, `showTitle` and `onlyPicture` hide the captions:

### Example: Hide captions in user component

`user/user-hide-captions.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbUserComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-user-hide-captions',
    templateUrl: './user-hide-captions.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbUserComponent]
})
export class UserHideCaptionsComponent {

}
```

`user/user-hide-captions.component.html`:

```html
<nb-card>
    <nb-card-body>

        <p>Only picture</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            onlyPicture />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <p>Name hidden</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            showName=false />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <p>Title hidden</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            showTitle=false />

    </nb-card-body>
</nb-card>
```

The avatar is `picture`, a URL or a data URL, or else the name's initials on a `color` or `status` background;
`initials` sets them where the name's first letters aren't right, and `showInitials` turns them off:

### Example: Avatar image settings

`user/user-avatar-settings.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbUserComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-user-avatar-settings',
    templateUrl: './user-avatar-settings.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbUserComponent]
})
export class UserAvatarSettingsComponent {
    base64image = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAG1BMVEVEeef///+4zPaKq/ChvPPn7' +
    'vxymu3Q3flbieqI1HvuAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAQUlEQVQ4jWNgGAWjgP6ASdncAEaiAhaGiACmFhCJLsMaIiDAEQEi0WXYEiMC' +
    'OCJAJIY9KuYGTC0gknpuHwXDGwAA5fsIZw0iYWYAAAAASUVORK5CYII='
}
```

`user/user-avatar-settings.component.html`:

```html
<nb-card>
    <nb-card-body>

        <p>User avatar image set as link</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            picture="assets/showcase/people/olivia-wilson.webp" />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <p>User avatar image set as BASE64 string</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            [picture]="base64image" />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <p>User avatar image not set and showInitials disabled</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            showInitials=false />

    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>

        <p>User avatar with custom background color</p>
        <nb-user size="large"
            name="John Doe"
            title="Engineer"
            color="#cccccc" />

    </nb-card-body>
</nb-card>
```

`shape` sets the avatar's corners:

### Example: Shapes

`user/user-shape.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent, NbUserComponent } from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-user-shape',
    templateUrl: './user-shape.component.html',
    styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
    imports: [NbCardComponent, NbCardBodyComponent, NbUserComponent]
})
export class NbUserShapeComponent {}
```

`user/user-shape.component.html`:

```html
<nb-card>
    <nb-card-body>
        <p>Rectangle</p>
        <nb-user shape="rectangle"
            name="John Doe"
            title="Engineer" />
    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>
        <p>Semi-round</p>
        <nb-user shape="semi-round"
            name="John Doe"
            title="Engineer" />
    </nb-card-body>
</nb-card>

<nb-card>
    <nb-card-body>
        <p>Round</p>
        <nb-user shape="round"
            name="John Doe"
            title="Engineer" />
    </nb-card-body>
</nb-card>
```

An avatar of a size or shape of its own sets its size's and shape's variables on the user, rather than styling its
parts, e.g. a dome, `<nb-user class="dome" shape="rectangle">`:

```css
nb-user.dome {
  --user-medium-width: 2.75rem;
  --user-medium-height: 2.125rem;
  --user-rectangle-border-radius: 50% 50% 0 0 / 100% 100% 0 0;
}
```

### Inputs

- `badgePosition`: `NbBadgePosition` — Where the badge sits on the avatar: `top left`, `top right` (default), `bottom left`, `bottom right`, `top start`, `top end`, `bottom start` or `bottom end`.
- `badgeStatus`: `NbComponentOrCustomStatus` — The badge's status: `basic` (default), `primary`, `info`, `success`, `warning`, `danger` or `control`.
- `badgeText`: `string` — Text of a badge on the avatar; no badge without it.
- `color`: `string` — A CSS colour for the initials' background; takes precedence over `status`.
- `initials`: `string` — The initials to show, in place of the ones from the name, e.g. for a name whose initials aren't its first two words' first letters.
- `name`: `string` — The name, shown beside the avatar; "Anonymous" without one, which the initials follow too.
- `onlyPicture`: `boolean` — Shows the avatar alone, without the name and the title.
- `picture`: `string` — The picture's URL, or a data URL. Without one, or when it fails to load, the initials show (JD for John Doe). The picture names the user for assistive technologies only when the name isn't shown.
- `shape`: `NbComponentShape | undefined` — The avatar's shape: `rectangle`, `semi-round` or `round` (default).
- `showInitials`: `boolean` — Shows the initials when there's no picture; without them, the background shows on its own.
- `showName`: `boolean` — Shows the name.
- `showTitle`: `boolean` — Shows the title.
- `size`: `NbComponentSize | undefined` — `tiny`, `small`, `medium` (default), `large` or `giant`.
- `status`: `NbComponentOrCustomStatus` — Colours the initials' area with a status: `basic`, `primary`, `success`, `info`, `warning`, `danger` or `control`, by its `user-initials-<status>-*` variables. Unset by default: the initials then sit on `user-picture-box-background-color` inside the area's `user-picture-box-border-*`, in `user-initials-text-color`. `color` takes precedence.
- `title`: `string` — A title under the name, e.g. a role.

### Properties

- `shape`: `WritableSignal<NbComponentShape>` — The shape in use: the input's, the app's default, or 'round'.
- `size`: `WritableSignal<NbComponentSize>` — The size in use: the input's, the app's default, or 'medium'.

### Methods

- `getInitials(): string` — The initials shown: `initials`, or the first letters of the first two words of the name: whole characters, so an emoji or a letter with a combining mark stays whole. A name that's initials already, two or three capitals such as `PS`, is shown as it is.

### Theme variables

- `user-picture-box-background-color`: `rgba(143, 155, 179, 0.16)`, following `color-basic-transparent-200`
- `user-picture-box-border-color`: `#edf1f7`, following `border-basic-color-3`
- `user-picture-box-border-width`: `1px`
- `user-initials-text-color`: `#222b45`, following `text-basic-color`
- `user-initials-basic-background-color`: `#edf1f7`, following `color-basic-default`
- `user-initials-basic-text-color`: `#222b45`, following `color-basic-800`
- `user-initials-primary-background-color`: `#3469d1`, following `color-primary-default`
- `user-initials-primary-text-color`: `#ffffff`, following `text-control-primary-color`
- `user-initials-success-background-color`: `#03ce86`, following `color-success-default`
- `user-initials-success-text-color`: `#ffffff`, following `text-control-success-color`
- `user-initials-info-background-color`: `#0095ff`, following `color-info-default`
- `user-initials-info-text-color`: `#ffffff`, following `text-control-info-color`
- `user-initials-warning-background-color`: `#ffaa00`, following `color-warning-default`
- `user-initials-warning-text-color`: `#ffffff`, following `text-control-warning-color`
- `user-initials-danger-background-color`: `#ff3d71`, following `color-danger-default`
- `user-initials-danger-text-color`: `#ffffff`, following `text-control-danger-color`
- `user-initials-control-background-color`: `#ffffff`, following `color-control-default`
- `user-initials-control-text-color`: `#222b45`, following `color-basic-800`
- `user-initials-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `user-initials-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `user-name-text-color`: `#222b45`, following `text-basic-color`
- `user-name-text-font-family`: `Inter, sans-serif`, following `text-paragraph-font-family`
- `user-name-text-font-weight`: `400`, following `text-paragraph-font-weight`
- `user-title-text-color`: `#222b45`, following `text-basic-color`
- `user-title-text-font-family`: `Inter, sans-serif`, following `text-paragraph-2-font-family`
- `user-title-text-font-weight`: `400`, following `text-paragraph-2-font-weight`
- `user-rectangle-border-radius`: `0.5rem`, following `border-radius`
- `user-semi-round-border-radius`: `0.75rem`, following `border-radius`
- `user-round-border-radius`: `50%`
- `user-tiny-height`: `1.25rem`
- `user-tiny-width`: `1.25rem`
- `user-tiny-initials-text-font-size`: `0.5625rem`
- `user-tiny-initials-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-tiny-name-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `user-tiny-name-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-tiny-title-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `user-tiny-title-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-small-height`: `1.5rem`
- `user-small-width`: `1.5rem`
- `user-small-initials-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `user-small-initials-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-small-name-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `user-small-name-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-small-title-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `user-small-title-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-medium-height`: `2.5rem`
- `user-medium-width`: `2.5rem`
- `user-medium-initials-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-medium-initials-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `user-medium-name-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-medium-name-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `user-medium-title-text-font-size`: `0.75rem`, following `text-caption-font-size`
- `user-medium-title-text-line-height`: `1rem`, following `text-caption-line-height`
- `user-large-height`: `3.25rem`
- `user-large-width`: `3.25rem`
- `user-large-initials-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-large-initials-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `user-large-name-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-large-name-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `user-large-title-text-font-size`: `0.8125rem`, following `text-paragraph-2-font-size`
- `user-large-title-text-line-height`: `1.125rem`, following `text-paragraph-2-line-height`
- `user-giant-height`: `4rem`
- `user-giant-width`: `4rem`
- `user-giant-initials-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-giant-initials-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `user-giant-name-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-giant-name-text-line-height`: `1.25rem`, following `text-paragraph-line-height`
- `user-giant-title-text-font-size`: `0.9375rem`, following `text-paragraph-font-size`
- `user-giant-title-text-line-height`: `1.25rem`, following `text-paragraph-line-height`

This page on the web: https://liquid-js.github.io/lyra/components/more/user-avatar/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
