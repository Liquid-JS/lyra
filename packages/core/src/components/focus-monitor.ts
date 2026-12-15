import { Injectable } from '@angular/core'
import { FocusMonitor } from '@angular/cdk/a11y'

// The CDK focus monitor, available everywhere, e.g. in a lazy loaded route.
// Aliases a CDK service, so it stays on @Injectable: a @Service factory can't type the inherited CDK statics.
@Injectable({ providedIn: 'root', useExisting: FocusMonitor })
export class NbFocusMonitor extends FocusMonitor {}
