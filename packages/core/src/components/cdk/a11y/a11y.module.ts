import { ModuleWithProviders, NgModule } from '@angular/core'

import { FocusMonitor } from '@angular/cdk/a11y'
import { NbFocusMonitor } from '@liquid-js/lyr-core/base'
import { NbFocusTrapFactoryService } from './focus-trap'
import { NbFocusKeyManagerFactoryService } from './focus-key-manager'
import { NbActiveDescendantKeyManagerFactoryService } from './descendant-key-manager'

@NgModule({})
export class NbA11yModule {
    static forRoot(): Required<ModuleWithProviders<NbA11yModule>> {
        return {
            ngModule: NbA11yModule,
            providers: [
                NbFocusTrapFactoryService,
                NbFocusKeyManagerFactoryService,
                NbActiveDescendantKeyManagerFactoryService,
                { provide: NbFocusMonitor, useClass: FocusMonitor }
            ]
        }
    }
}
