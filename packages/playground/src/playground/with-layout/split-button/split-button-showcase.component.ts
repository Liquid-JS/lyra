import { Component, DestroyRef, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { filter } from 'rxjs/operators'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbMenuItem,
    NbMenuService,
    NbSplitButtonComponent
} from '@liquid-js/lyr-core'

@Component({
    selector: 'nb-split-button-showcase',
    templateUrl: './split-button-showcase.component.html',
    imports: [NbCardComponent, NbCardBodyComponent, NbButtonComponent, NbSplitButtonComponent]
})
export class SplitButtonShowcaseComponent {
    readonly saveItems: NbMenuItem[] = [{ title: 'Save as…' }, { title: 'Save a copy' }, { title: 'Save as template' }]
    readonly lastAction = signal('Nothing saved yet')

    constructor() {
        inject(NbMenuService)
            .onItemClick()
            .pipe(filter(({ tag }) => tag === 'split-button-save'), takeUntilDestroyed(inject(DestroyRef)))
            .subscribe(({ item }) => this.lastAction.set(`${item.title} was chosen`))
    }

    save(event: Event) {
        event.preventDefault()
        this.lastAction.set('Saved')
    }
}
