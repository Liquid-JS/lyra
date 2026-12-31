/** The check's own reckoning, without Sketch: what an instance's style adds. */

/** An instance's style, the parts that are its own look rather than its symbol's. */
export interface InstanceLook {
    opacity?: number
    shadows?: ReadonlyArray<{ enabled?: boolean }>
    /** Its blurs, e.g. a background blur, as Sketch's API gives them now. */
    blurs?: ReadonlyArray<{ enabled?: boolean }>
    /** Its one blur, as Sketch's API gave it before it took several. */
    blur?: { enabled?: boolean }
}

/** Whether an instance has a look of its own: an opacity, a shadow or a blur, which its component doesn't have in code. */
export function hasOwnLook(style: InstanceLook): boolean {
    return (style.opacity !== undefined && style.opacity < 1) || !!style.shadows?.some((shadow) => shadow.enabled !== false) || !!style.blurs?.some((blur) => blur.enabled !== false) || !!style.blur?.enabled
}
