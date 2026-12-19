# Video & Audio

## NbVideoComponent

Plays a video with Lyra's controls: play, the position, volume, speed, quality, captions, picture in picture and full
screen, as far as the video and the browser have them.

```html
<nb-video src="lesson.mp4" poster="lesson.jpg"
  [tracks]="[{ src: 'lesson.en.vtt', srclang: 'en', label: 'English' }]" />
```

### Example: Showcase

`media/video-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'
import { NbMediaTrack, NbVideoComponent } from '@liquid-js/lyr-extras/media'

@Component({
    selector: 'nb-video-showcase',
    templateUrl: './video-showcase.component.html',
    styleUrls: ['./video-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbVideoComponent]
})
export class VideoShowcaseComponent {
    readonly captions: NbMediaTrack[] = [
        { src: 'assets/showcase/media/meadow.en.vtt', kind: 'captions', srclang: 'en', label: 'English' }
    ]
}
```

`media/video-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-video src="assets/showcase/media/meadow.mp4"
            poster="assets/showcase/media/meadow.webp"
            aria-label="A quiet meadow"
            [tracks]="captions" />
        <p class="caption">From Big Buck Bunny, © Blender Foundation, CC BY 3.0.</p>
    </nb-card-body>
</nb-card>
```

`media/video-showcase.component.scss`:

```scss
nb-video {
    max-width: 40rem;
}

p {
    margin: 0.75rem 0 0;
}
```

Video files play in the browser. Streams and embeds play with an engine from Video.js 10, which
`provideNbMediaPlayer` sets for their kind of source and loads when a player first needs it:

```ts
provideNbMediaPlayer(withMediaEngines({ hls: () => import('@videojs/hlsjs-video').then((m) => m.HlsJsAdapter) }))
```

### Example: A stream in several qualities

`media/video-stream.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'
import { NbVideoComponent, provideNbMediaPlayer, withMediaEngines } from '@liquid-js/lyr-extras/media'

@Component({
    selector: 'nb-video-stream',
    templateUrl: './video-stream.component.html',
    styleUrls: ['./video-stream.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbVideoComponent],
    providers: [
    // hls.js plays HLS streams where the browser doesn't, and is only downloaded when a player first plays one.
        provideNbMediaPlayer(withMediaEngines({ hls: () => import('@videojs/hlsjs-video').then((m) => m.HlsJsAdapter) }))
    ]
})
export class VideoStreamComponent {}
```

`media/video-stream.component.html`:

```html
<nb-card>
    <nb-card-body>
        <nb-video src="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
            poster="assets/showcase/media/meadow.webp"
            aria-label="Big Buck Bunny" />
        <p class="caption">Big Buck Bunny, © Blender Foundation, CC BY 3.0, streamed in several qualities.</p>
    </nb-card-body>
</nb-card>
```

`media/video-stream.component.scss`:

```scss
nb-video {
    max-width: 40rem;
}

p {
    margin: 0.75rem 0 0;
}
```

It tells when it plays, pauses and ends, its position as it plays, and when it can't play its source:

```html
<nb-video src="lesson.mp4" (ended)="next()" (timeUpdate)="progress.set($event)" (error)="report($event)" />
```

`startTime` starts each source further in, e.g. where the viewer left off, and `seek(time)` goes to a position, also
before the video has loaded.

Without `controls`, it's just the video, e.g. one playing silently in the background:

```html
<nb-video src="clouds.mp4" [controls]="false" autoplay muted loop />
```

It's 16:9 until its `aspect-ratio` says otherwise. With the focus on it, the keyboard controls it: space or `k`
plays and pauses, the left and right arrows seek, Home and End go to the start and the end, up and down set the
volume, `m` mutes, `c` shows captions and `f` goes full screen.

### Installation

The player needs `@videojs/core`, `@videojs/media` and `@videojs/store`, under the Apache 2.0 licence, which an app
installs only when it uses it; import `NbVideoComponent` from `@liquid-js/lyr-extras/media`:

```bash
npm install @videojs/core @videojs/media @videojs/store
```

The app's build lists about 50 small chunks of Video.js's own translations, e.g. `bg` or `ru`, which `@videojs/core`
keeps within reach of its captions. They load only if a player asks Video.js for a language, which Lyra's don't, as
their controls take Lyra's texts.

### Inputs

- `aria-label`: `string | undefined` — Names the player for assistive technologies, e.g. after what it plays.
- `autoplay`: `boolean` — Whether it starts playing by itself, which browsers allow when it's muted.
- `controls`: `boolean` — Whether it shows its controls. Without them it's just the media, e.g. a silent background video, which `autoplay`, `muted` and `loop` play, or code with `togglePlay()`.
- `crossorigin`: `'anonymous' | 'use-credentials' | undefined` — Whether a source from another site is loaded with CORS, which captions from there need.
- `loop`: `boolean` — Whether it starts again from the beginning when it ends.
- `muted`: `boolean` — Whether it's muted.
- `playbackRates`: `number[]` — The speeds of the speed menu.
- `poster`: `string | undefined` — The picture it shows before it plays.
- `preload`: `'none' | 'metadata' | 'auto'` — How much of it loads before it plays: `none`, `metadata` for its length, or `auto`.
- `src`: `string | NbMediaSource` — What it plays: a URL, or a source with its type and its options for the engine. Video and audio files play in the browser; streams and embeds need an engine, set with `provideNbMediaPlayer`.
- `startTime`: `number` — Where each source starts, in seconds, e.g. where the viewer left off.
- `tracks`: `NbMediaTrack[]` — Captions or subtitles, in WebVTT files.

### Outputs

- `ended`: `void` — When it reaches the end, unless it loops.
- `error`: `NbMediaError` — When it can't play its source.
- `pause`: `void` — When it pauses, which it also does when it ends.
- `play`: `void` — When it starts playing, from the start or after a pause.
- `timeUpdate`: `number` — The position, in seconds, as it changes while it plays or seeks, a few times a second.

### Properties

- `state`: `Signal<Partial<NbMediaState>>` — What it shows and can do, as it changes: empty until it has loaded its source.
- `store`: `NbMediaStore | undefined` — The player's Video.js store, once it has loaded its source, which plays, seeks and so on.

### Methods

- `seek(time: number): void` — Goes to a position, in seconds; before the media has loaded, once it has.
- `setVolume(volume: number): void` — Sets the volume, from 0 to 1, unmuting it when it's above 0.
- `toggleCaptions(): void` — Shows the captions, or hides them.
- `toggleFullscreen(): void` — Shows the video on the whole screen, with its controls, or leaves it.
- `toggleMuted(): void` — Mutes, or unmutes and brings the volume back when it was all the way down.
- `togglePictureInPicture(): void` — Shows the video in a floating window, or brings it back.
- `togglePlay(): void` — Plays, or pauses when it's playing.

## NbAudioComponent

Plays audio in a compact bar with Lyra's controls: play, the position, volume and speed.

```html
<nb-audio src="episode.mp3" aria-label="Episode 12" />
```

### Example: Showcase

`media/audio-showcase.component.ts`:

```ts
import { Component } from '@angular/core'
import { NbCardComponent, NbCardBodyComponent } from '@liquid-js/lyr-core'
import { NbAudioComponent } from '@liquid-js/lyr-extras/media'

@Component({
    selector: 'nb-audio-showcase',
    templateUrl: './audio-showcase.component.html',
    styleUrls: ['./audio-showcase.component.scss'],
    imports: [NbCardComponent, NbCardBodyComponent, NbAudioComponent]
})
export class AudioShowcaseComponent {}
```

`media/audio-showcase.component.html`:

```html
<nb-card>
    <nb-card-body>
        <h6>Episode 12 · Morning melody</h6>
        <p class="caption">A calm start to the day, in 24 seconds.</p>
        <nb-audio src="assets/showcase/media/melody.m4a"
            aria-label="Episode 12, Morning melody" />
    </nb-card-body>
</nb-card>
```

`media/audio-showcase.component.scss`:

```scss
nb-card-body {
    max-width: 32rem;
}

h6 {
    margin: 0;
}

p {
    margin: 0.25rem 0 1rem;
}
```

Audio files play in the browser. Streams play with an engine from Video.js 10, which `provideNbMediaPlayer` sets for
their kind of source and loads when a player first needs it.

It tells when it plays, pauses and ends, its position as it plays, and when it can't play its source, with the
`play`, `pause`, `ended`, `timeUpdate` and `error` events. Without `controls`, it plays unseen, e.g. a sound that
`togglePlay()` plays.

With the focus on it, the keyboard controls it: space or `k` plays and pauses, the left and right arrows seek, Home
and End go to the start and the end, up and down set the volume and `m` mutes.

### Installation

The player needs `@videojs/core`, `@videojs/media` and `@videojs/store`, under the Apache 2.0 licence, which an app
installs only when it uses it; import `NbAudioComponent` from `@liquid-js/lyr-extras/media`:

```bash
npm install @videojs/core @videojs/media @videojs/store
```

The app's build lists about 50 small chunks of Video.js's own translations, e.g. `bg` or `ru`, which `@videojs/core`
keeps within reach of its captions. They load only if a player asks Video.js for a language, which Lyra's don't, as
their controls take Lyra's texts.

### Inputs

- `aria-label`: `string | undefined` — Names the player for assistive technologies, e.g. after what it plays.
- `autoplay`: `boolean` — Whether it starts playing by itself, which browsers allow when it's muted.
- `controls`: `boolean` — Whether it shows its controls. Without them it's just the media, e.g. a silent background video, which `autoplay`, `muted` and `loop` play, or code with `togglePlay()`.
- `crossorigin`: `'anonymous' | 'use-credentials' | undefined` — Whether a source from another site is loaded with CORS, which captions from there need.
- `loop`: `boolean` — Whether it starts again from the beginning when it ends.
- `muted`: `boolean` — Whether it's muted.
- `playbackRates`: `number[]` — The speeds of the speed menu.
- `preload`: `'none' | 'metadata' | 'auto'` — How much of it loads before it plays: `none`, `metadata` for its length, or `auto`.
- `src`: `string | NbMediaSource` — What it plays: a URL, or a source with its type and its options for the engine. Video and audio files play in the browser; streams and embeds need an engine, set with `provideNbMediaPlayer`.
- `startTime`: `number` — Where each source starts, in seconds, e.g. where the viewer left off.
- `tracks`: `NbMediaTrack[]` — Captions or subtitles, in WebVTT files.

### Outputs

- `ended`: `void` — When it reaches the end, unless it loops.
- `error`: `NbMediaError` — When it can't play its source.
- `pause`: `void` — When it pauses, which it also does when it ends.
- `play`: `void` — When it starts playing, from the start or after a pause.
- `timeUpdate`: `number` — The position, in seconds, as it changes while it plays or seeks, a few times a second.

### Properties

- `state`: `Signal<Partial<NbMediaState>>` — What it shows and can do, as it changes: empty until it has loaded its source.
- `store`: `NbMediaStore | undefined` — The player's Video.js store, once it has loaded its source, which plays, seeks and so on.

### Methods

- `seek(time: number): void` — Goes to a position, in seconds; before the media has loaded, once it has.
- `setVolume(volume: number): void` — Sets the volume, from 0 to 1, unmuting it when it's above 0.
- `toggleMuted(): void` — Mutes, or unmutes and brings the volume back when it was all the way down.
- `togglePlay(): void` — Plays, or pauses when it's playing.

This page on the web: https://liquid-js.github.io/lyra/extras/components/video-audio/

## Search

This site has a search endpoint: `https://context7.com/api/v2/ask?siteKey=ask_796be5ffa84b122f12ae5169&query=<URL-encoded question>`. It returns documentation that answers the question, with a source link for each part. No API key is needed. If nothing matches, it says so.
