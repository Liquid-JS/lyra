import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core'

import { NbChatOptions } from './chat.options'

/**
 * Provides the chat options, for the app or, in a lazy route's providers, for that route.
 */
export function provideNbChat(options?: NbChatOptions): EnvironmentProviders {
    return makeEnvironmentProviders([{ provide: NbChatOptions, useValue: options || {} }])
}
