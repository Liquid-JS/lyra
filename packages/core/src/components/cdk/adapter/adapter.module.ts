import { ModuleWithProviders, NgModule } from '@angular/core'

import { nbCdkAdapterProviders } from './adapted-overlay'

/** `provideNbCdkAdapters` for an app bootstrapped with an NgModule. */
@NgModule({})
export class NbCdkAdapterModule {
    static forRoot(): Required<ModuleWithProviders<NbCdkAdapterModule>> {
        return {
            ngModule: NbCdkAdapterModule,
            providers: nbCdkAdapterProviders()
        }
    }
}
