import { Component, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Router } from '@angular/router'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbFormFieldComponent,
    NbFormLayoutComponent,
    NbDatepickerComponent,
    NbDatepickerDirective,
    NbInputDirective,
    NbMenuItem,
    NbNumberInputDirective,
    NbOptionComponent,
    NbRadioComponent,
    NbRadioGroupComponent,
    NbSelectComponent,
    NbSpinButtonsComponent,
    NbSplitButtonComponent,
    NbSuffixDirective,
    NbToastrService,
    NbToggleComponent
} from '@liquid-js/lyr-core'

import { LAB_PEOPLE } from './looks-lab'

/** A form for a new project: text, a number, a choice, a date, a switch, options and notes, then save or cancel. */
@Component({
    selector: 'npg-looks-new-project',
    templateUrl: './looks-new-project.component.html',
    styleUrls: ['./looks-screen.scss', './looks-new-project.component.scss'],
    imports: [
        FormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCardFooterComponent,
        NbFormFieldComponent,
        NbFormLayoutComponent,
        NbDatepickerComponent,
        NbDatepickerDirective,
        NbInputDirective,
        NbNumberInputDirective,
        NbOptionComponent,
        NbRadioComponent,
        NbRadioGroupComponent,
        NbSelectComponent,
        NbSpinButtonsComponent,
        NbSplitButtonComponent,
        NbSuffixDirective,
        NbToggleComponent
    ]
})
export class LooksNewProjectComponent {
    protected readonly router = inject(Router)
    protected readonly toastr = inject(NbToastrService)

    readonly people = LAB_PEOPLE
    readonly name = signal('')
    readonly budget = signal<number | null>(12000)
    readonly owner = signal(LAB_PEOPLE[0])
    readonly due = signal<Date | null>(new Date(2027, 1, 26))
    readonly notify = signal(true)
    readonly visibility = signal('team')
    readonly notes = signal('')
    readonly createItems: NbMenuItem[] = [{ title: 'Create and add another' }, { title: 'Create from a template' }]

    save() {
        this.toastr.show(`${this.name() || 'The project'} was created.`, 'Project created', { status: 'success' })
        void this.router.navigateByUrl('/looks/projects')
    }

    cancel() {
        void this.router.navigateByUrl('/looks/projects')
    }
}
