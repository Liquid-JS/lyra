import { Component, DestroyRef, inject } from '@angular/core'
import { NbAudioComponent } from '@liquid-js/lyr-extras/media'
import { NbQrCodeComponent } from '@liquid-js/lyr-extras/qr-code'
import { Chart } from 'chart.js'
import { Context } from 'svgcanvas/dist/svgcanvas.esm.js'

import { ChartShowcaseComponent } from '../playground/with-layout/chart/chart-showcase.component'
import { MarkdownEditorShowcaseComponent } from '../playground/with-layout/markdown/markdown-editor-showcase.component'
import { MarkdownViewerShowcaseComponent } from '../playground/with-layout/markdown/markdown-viewer-showcase.component'
import { VideoShowcaseComponent } from '../playground/with-layout/media/video-showcase.component'

/**
 * The extras as the playground shows them, each tagged whole, a QR code on its own, and an audio player and a video, also
 * as wide as a phone. Each
 * chart's canvas carries its drawing as SVG too, `data-kit-svg`, for the kit to draw it as shapes and texts.
 */
@Component({
    template: `
        <div class="specimens">
            <div [attr.data-kit]="kit('markdown-viewer')"
                style="width: 40rem">
                <nb-markdown-viewer-showcase />
            </div>
            <div [attr.data-kit]="kit('markdown-editor')"
                style="width: 40rem">
                <nb-markdown-editor-showcase />
            </div>
            <nb-qr-code [attr.data-kit]="kit('qr-code')"
                data="https://example.com"
                aria-label="Example" />
            <div [attr.data-kit]="kit('chart')"
                style="width: 40rem">
                <nb-chart-showcase />
            </div>
            @for (player of players; track player.device) {
            <nb-audio [attr.data-kit]="kitWith('audio', player)"
                src="assets/showcase/media/melody.m4a"
                aria-label="Episode 12, Morning melody"
                [style.width]="player.width" />
            }
            @for (player of videos; track player.device) {
            <div [attr.data-kit]="kitWith('video', player)"
                [style.width]="player.width">
                <nb-video-showcase />
            </div>
            }
        </div>
    `,
    imports: [
        MarkdownViewerShowcaseComponent,
        MarkdownEditorShowcaseComponent,
        NbQrCodeComponent,
        ChartShowcaseComponent,
        NbAudioComponent,
        VideoShowcaseComponent
    ]
})
export class ExtrasSpecimenComponent {
    readonly kit = (component: string) => JSON.stringify({ component })
    readonly kitWith = (component: string, { device }: { device: string }) => JSON.stringify({ component, device })
    // A player as wide as a phone's screen, less its margins, drops its volume and speed.
    readonly players = [
        { device: 'laptop', width: '28rem' },
        { device: 'phone', width: '21.375rem' }
    ]
    // A video as wide as a phone's screen, less its margins, keeps play, the position and full screen.
    readonly videos = [
        { device: 'laptop', width: '40rem' },
        { device: 'phone', width: '21.375rem' }
    ]

    constructor() {
        // Each chart's drawing, as it's drawn, on its canvas; for this page alone.
        Chart.register(SVG_RECORDER)
        inject(DestroyRef).onDestroy(() => Chart.unregister(SVG_RECORDER))
    }
}

/** A path Chart.js builds, e.g. a line's, as the calls that make it, to draw on a context that records SVG. */
class RecordedPath {
    readonly calls = new Array<[string, unknown[]]>()
}
for (const method of ['moveTo', 'lineTo', 'bezierCurveTo', 'quadraticCurveTo', 'arc', 'arcTo', 'ellipse', 'rect', 'roundRect', 'closePath']) {
    Object.defineProperty(RecordedPath.prototype, method, {
        value(this: RecordedPath, ...args: unknown[]) {
            this.calls.push([method, args])
        }
    })
}

interface Drawable { ctx: unknown }
let recording = false

/**
 * Draws each chart once more as it's drawn, into a context that records SVG, and puts the SVG on its canvas as
 * `data-kit-svg`: the chart, its scales, legend and title draw on it, and its lines' paths are replayed on it.
 */
const SVG_RECORDER = {
    id: 'kitSvgRecorder',
    afterRender: (chart: Chart) => {
        if (recording) {
            return
        }
        recording = true
        const svg = new Context({ width: chart.width, height: chart.height }) as Context & Record<string, (...args: unknown[]) => void>
        // Clearing the canvas would draw a white rectangle as large as its pixels: the chart's own background is none.
        svg.clearRect = () => undefined
        for (const paint of ['stroke', 'fill'] as const) {
            const own = svg[paint].bind(svg)
            svg[paint] = (...args: unknown[]) => {
                const [path] = args
                if (path instanceof RecordedPath) {
                    svg['beginPath']()
                    path.calls.forEach(([method, params]) => svg[method](...params))
                    own(...args.slice(1))
                } else {
                    own(...args)
                }
            }
        }
        const drawables = [chart, ...chart.boxes] as unknown as Drawable[]
        const contexts = drawables.map((drawable) => drawable.ctx)
        // Each dataset's controller keeps the context it was made with.
        const controllers = chart.data.datasets.map((_, index) => chart.getDatasetMeta(index).controller as unknown as { _ctx: unknown })
        const controllerContexts = controllers.map((controller) => controller._ctx)
        const paths = chart.data.datasets.map((_, index) => chart.getDatasetMeta(index).dataset as unknown as { _path?: unknown } | undefined)
        const path2d = window.Path2D
        try {
            window.Path2D = RecordedPath as unknown as typeof Path2D
            paths.forEach((line) => line && (line._path = undefined))
            drawables.forEach((drawable) => (drawable.ctx = svg))
            controllers.forEach((controller) => (controller._ctx = svg))
            chart.draw()
            chart.canvas.setAttribute('data-kit-svg', svg.getSerializedSvg())
        } finally {
            drawables.forEach((drawable, index) => (drawable.ctx = contexts[index]))
            controllers.forEach((controller, index) => (controller._ctx = controllerContexts[index]))
            paths.forEach((line) => line && (line._path = undefined))
            window.Path2D = path2d
            recording = false
        }
    }
}
