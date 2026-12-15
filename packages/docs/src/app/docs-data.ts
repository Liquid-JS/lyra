import { inject, InjectionToken, Provider } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { CanMatchFn } from '@angular/router'
import { firstValueFrom } from 'rxjs'

import { PLAYGROUND_DATA } from './app.options'
import type { NgdPlaygroundData } from './playground/playground-data'

/** Loads one of the docs' generated data files, e.g. `playground.json`: with `HttpClient` in the browser. */
export const NGD_DATA_LOADER = new InjectionToken<<T>(file: string) => Promise<T>>('NGD_DATA_LOADER', {
    factory: () => {
        const http = inject(HttpClient)
        return <T>(file: string) => firstValueFrom(http.get<T>(file))
    }
})

/** A generated data file, loaded once: by a guard before the routes that read it are matched, then read by them. */
function dataFile<T>(file: string, guard: string) {
    const data: { value?: T, loading?: Promise<T> } = {}
    const load: CanMatchFn = async () => {
        const loader = inject(NGD_DATA_LOADER)
        data.loading ??= loader<T>(file).then((loaded) => (data.value = loaded))
        await data.loading
        return true
    }
    const value = () => {
        if (!data.value) {
            throw new Error(`\`${file}\` is loaded by the routes that read it (\`${guard}\`); this one doesn't.`)
        }
        return data.value
    }
    return { load, value }
}

const playgroundData = dataFile<NgdPlaygroundData>('playground.json', 'loadPlaygroundData')

/** Loads the playground's part of the API data, `playground.json` (see playground-data.ts), once, before its route is matched. */
export const loadPlaygroundData: CanMatchFn = playgroundData.load

/** The playground's data, for the route `loadPlaygroundData` guards. */
export function providePlaygroundData(): Provider {
    return { provide: PLAYGROUND_DATA, useFactory: playgroundData.value }
}
