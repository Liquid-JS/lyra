/**
 * svgcanvas has no types of its own: the part the chart specimen uses, a canvas context that records SVG, from its ES
 * module build, which its package doesn't name.
 */
declare module 'svgcanvas/dist/svgcanvas.esm.js' {
    export class Context {
        constructor(options: { width: number, height: number })
        clearRect(x: number, y: number, width: number, height: number): void
        /** The drawing so far, as SVG markup. */
        getSerializedSvg(fixNamedEntities?: boolean): string
    }
}
