import { Component, input, signal, inject, OnInit } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
    NbButtonComponent,
    NbCardBodyComponent,
    NbCardComponent,
    NbCardFooterComponent,
    NbFormLayoutComponent,
    NbCardHeaderComponent,
    NbDialogRef,
    NbIconComponent,
    NbInputDirective,
    NbOptionComponent,
    NbSelectComponent,
    NbToastrService
} from '@liquid-js/lyr-core'
import { NbLookIconDirective } from '@liquid-js/lyr-native/looks'

import { LAB_PEOPLE, LabProject } from '../looks-lab'

/** A project's details in a dialog, or a sheet where the look shows dialogs as sheets. */
@Component({
    selector: 'npg-looks-edit-dialog',
    template: `
    <nb-card class="dialog">
      <nb-card-header>
        <span class="heading">Edit project</span>
        <button nbButton ghost size="small" type="button" aria-label="Close" (click)="ref.close()">
          <nb-icon nbLookIcon="close" />
        </button>
      </nb-card-header>
      <nb-card-body>
        <nb-form-layout>
          <label class="label" for="looks-edit-name">Name</label>
          <input nbInput fullWidth id="looks-edit-name" [ngModel]="name()" (ngModelChange)="name.set($event)" />
          <label class="label" id="looks-edit-owner">Owner</label>
          <nb-select fullWidth aria-labelledby="looks-edit-owner" [selected]="owner()" (selectedChange)="owner.set($event ?? owner())">
            @for (person of people; track person) {
              <nb-option [value]="person">{{ person }}</nb-option>
            }
          </nb-select>
          <label class="label" for="looks-edit-description">Description</label>
          <textarea nbInput fullWidth rows="3" id="looks-edit-description" [ngModel]="description()" (ngModelChange)="description.set($event)"></textarea>
        </nb-form-layout>
      </nb-card-body>
      <nb-card-footer class="actions">
        <button nbButton outline type="button" (click)="ref.close()">Cancel</button>
        <button nbButton status="primary" type="button" (click)="save()">Save</button>
      </nb-card-footer>
    </nb-card>
  `,
    styles: `
    .dialog {
      width: 32rem;
      max-width: 100%;
      margin: 0;
    }

    // A sheet is as wide as the screen up to its own width, and the card fills it.
    :host-context(nb-dialog-container.sheet) .dialog {
      width: auto;
    }

    nb-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `,
    imports: [
        FormsModule,
        NbButtonComponent,
        NbCardBodyComponent,
        NbCardComponent,
        NbCardFooterComponent,
        NbFormLayoutComponent,
        NbCardHeaderComponent,
        NbIconComponent,
        NbInputDirective,
        NbLookIconDirective,
        NbOptionComponent,
        NbSelectComponent
    ]
})
export class LooksEditDialogComponent implements OnInit {
    protected readonly ref = inject<NbDialogRef<LooksEditDialogComponent>>(NbDialogRef)
    protected readonly toastr = inject(NbToastrService)

    readonly project = input.required<LabProject>()

    readonly people = LAB_PEOPLE
    readonly name = signal('')
    readonly owner = signal('')
    readonly description = signal('')

    ngOnInit() {
        const project = this.project()
        this.name.set(project.name)
        this.owner.set(project.owner)
        this.description.set(project.description)
    }

    save() {
        this.ref.close()
        this.toastr.show(`${this.name()} was saved.`, 'Saved', { status: 'success' })
    }
}
