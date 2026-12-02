/** svgcanvas has no types of its own: the part the chart specimen uses, a canvas context that records SVG. */
declare module 'svgcanvas' {
    export class Context {
        constructor(options: { width: number, height: number })
        clearRect(x: number, y: number, width: number, height: number): void
        /** The drawing so far, as SVG markup. */
        getSerializedSvg(fixNamedEntities?: boolean): string
    }
}
