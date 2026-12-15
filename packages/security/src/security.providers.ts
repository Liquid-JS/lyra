import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NB_SECURITY_OPTIONS_TOKEN, NbAclOptions } from './security.options'
import { NbAclService } from './services/acl.service'
import { NbAccessChecker } from './services/access-checker.service'

/**
 * Provides the ACL and the access checker.
 */
export function provideNbSecurity(nbSecurityOptions?: NbAclOptions): EnvironmentProviders {
    return makeEnvironmentProviders([
        { provide: NB_SECURITY_OPTIONS_TOKEN, useValue: nbSecurityOptions },
        NbAclService,
        NbAccessChecker
    ])
}
