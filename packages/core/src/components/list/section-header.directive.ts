import { Directive } from '@angular/core'

/**
 * Marks a heading as the header of the section after it, whatever the section holds, e.g. a grid of cards, where a
 * platform look can't tell it from the markup:
 *
 * ```html
 * <h2 nbSectionHeader>May 2026</h2>
 * <div class="tiles">…</div>
 * ```
 *
 * Each platform look draws it as its section headers: iOS, Android and KDE as they draw a heading right before a list
 * or a card, GNOME as a preferences group's title, macOS bold at the body's size and Windows in BodyStrong. Lyra's own
 * themes leave the heading as it is.
 *
 * @stacked-example(Section headers, list/list-section-headers.component)
 * @playground Section header
 * ```html
 * <h2 nbSectionHeader>May 2026</h2>
 * <nb-card><nb-card-body>Riverside walk, 12 photos</nb-card-body></nb-card>
 * ```
 */
@Directive({ selector: '[nbSectionHeader]' })
export class NbSectionHeaderDirective {}
