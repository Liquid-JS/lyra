import { NbAuthOAuth2Token, NbAuthTokenClass } from '../../services/token/token'
import { NbAuthStrategyOptions } from '../auth-strategy-options'

export enum NbOAuth2ResponseType {
    CODE = 'code',
    TOKEN = 'token'
}

export enum NbOAuth2GrantType {
    AUTHORIZATION_CODE = 'authorization_code',
    PASSWORD = 'password',
    REFRESH_TOKEN = 'refresh_token'
}

export enum NbOAuth2ClientAuthMethod {
    NONE = 'none',
    BASIC = 'basic',
    REQUEST_BODY = 'request-body'
}

export class NbOAuth2AuthStrategyOptions extends NbAuthStrategyOptions {
    baseEndpoint?: string = ''
    clientId = ''
    clientSecret?: string = ''
    clientAuthMethod?: string = NbOAuth2ClientAuthMethod.NONE
    /** Where to go after signing in; `null` turns a default redirect off, while a missing one keeps the default. */
    redirect?: { success?: string | null, failure?: string | null } = {
        success: '/',
        failure: null
    }
    defaultErrors?: string[] = ['Something went wrong, please try again.']
    defaultMessages?: string[] = ['You have been successfully authenticated.']
    authorize?: {
        endpoint?: string
        redirectUri?: string
        responseType?: string
        requireValidToken?: boolean // used only with NbOAuth2ResponseType.TOKEN
        scope?: string
        /** A state of the app's to send, and check on the way back; a random one per sign-in without it. */
        state?: string
        /** Whether the code flow uses PKCE (RFC 7636), with an S256 challenge; on unless `false`. */
        pkce?: boolean
        params?: { [key: string]: string }
        /**
         * Opens the provider's sign-in page at `url`; without it, the window goes there. An app built with Capacitor,
         * Cordova or Tauri opens it in the system browser instead, as the provider may refuse to show it in the app.
         */
        open?: (url: string) => unknown
    } = {
        endpoint: 'authorize',
        responseType: NbOAuth2ResponseType.CODE,
        requireValidToken: true,
        pkce: true
    }
    override token?: {
        endpoint?: string
        grantType?: string
        redirectUri?: string
        scope?: string // Used only with 'password' grantType
        requireValidToken?: boolean
        class: NbAuthTokenClass
    } = {
        endpoint: 'token',
        grantType: NbOAuth2GrantType.AUTHORIZATION_CODE,
        requireValidToken: true,
        class: NbAuthOAuth2Token
    }
    refresh?: {
        endpoint?: string
        grantType?: string
        scope?: string
        requireValidToken?: boolean
    } = {
        endpoint: 'token',
        grantType: NbOAuth2GrantType.REFRESH_TOKEN,
        requireValidToken: true
    }
}

export const auth2StrategyOptions: NbOAuth2AuthStrategyOptions = new NbOAuth2AuthStrategyOptions()
