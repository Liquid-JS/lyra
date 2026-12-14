import { Injectable } from '@angular/core'
import { FocusMonitor } from '@angular/cdk/a11y'

// The CDK focus monitor, available without `NbA11yModule.forRoot()` (e.g. in a lazy loaded module).
// Aliases a CDK service, so it stays on @Injectable: a @Service factory can't type the inherited CDK statics.
@Injectable({ providedIn: 'root', useExisting: FocusMonitor })
export class NbFocusMonitor extends FocusMonitor {}
