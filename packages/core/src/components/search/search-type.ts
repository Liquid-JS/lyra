/**
 * How `nb-search` shows its field: `field`, in place, always there; `bar`, in a strip it opens under the layout's
 * header; or over the whole page with one of the animations.
 */
export type NbSearchType = 'modal-zoomin' | 'rotate-layout' | 'modal-move'
    | 'curtain' | 'column-curtain' | 'modal-drop' | 'modal-half' | 'bar' | 'field'
