import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { NbButtonComponent, NbIconComponent } from '@liquid-js/lyr-core'

/** An empty state: nothing in the archive yet, and where to go instead. */
@Component({
    selector: 'npg-looks-archive',
    template: `
    <div class="empty">
      <nb-icon icon="archive-outline" class="art" aria-hidden="true" />
      <h2>Nothing archived yet</h2>
      <p class="paragraph">Projects you archive are kept here, out of the way, until you need them again.</p>
      <a nbButton outline routerLink="../projects">Go to projects</a>
    </div>
  `,
    styleUrls: ['./looks-screen.scss'],
    styles: `
    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      padding: 4rem 1rem;
      text-align: center;
    }

    .art {
      font-size: 4rem;
      color: var(--text-hint-color);
    }

    p {
      max-width: 24rem;
      margin: 0;
      color: var(--text-hint-color);
    }
  `,
    imports: [NbButtonComponent, NbIconComponent, RouterLink]
})
export class LooksArchiveComponent {}
