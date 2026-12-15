import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbDialogService } from './dialog.service'
import { NB_DIALOG_CONFIG, NbDialogConfig } from './dialog-config'

/**
 * Provides the dialog service with default config. In a lazy route's providers it gives that route its own service.
 */
export function provideNbDialog(dialogConfig: Partial<NbDialogConfig> = {}): EnvironmentProviders {
    return makeEnvironmentProviders([
        NbDialogService,
        { provide: NB_DIALOG_CONFIG, useValue: dialogConfig }
    ])
}
