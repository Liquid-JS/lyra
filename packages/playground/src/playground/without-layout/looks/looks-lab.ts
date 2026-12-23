import { computed, Service, signal } from '@angular/core'
import { NB_PLATFORMS, NB_PLATFORM_LABELS, NbPlatform } from '@liquid-js/lyr-native/looks'

/** The look the lab shows: a platform's, or `none` for Lyra's own theme. */
export type LabLook = NbPlatform | 'none'

/** The lab's colour scheme. */
export type LabScheme = 'light' | 'dark'

/** The looks the lab offers, with their names. */
export const LAB_LOOKS: ReadonlyArray<{ value: LabLook, label: string }> = [
    { value: 'none', label: 'No look (Lyra)' },
    ...NB_PLATFORMS.map((platform) => ({ value: platform, label: NB_PLATFORM_LABELS[platform] }))
]

/** Whether a query value names a look the lab has. */
export function isLabLook(value: unknown): value is LabLook {
    return typeof value === 'string' && LAB_LOOKS.some((look) => look.value === value)
}

/**
 * The look and scheme the lab shows, which its settings and the URL's `look` and `scheme` set, and the theme they
 * make: a platform's theme pair, as `packages/playground/src/playground/styles/looks.scss` registers them, or Lyra's
 * `default` and `dark` for no look.
 */
@Service({ autoProvided: false })
export class LooksLabState {
    readonly look = signal<LabLook>('none')
    readonly scheme = signal<LabScheme>('light')

    /** The theme to show. */
    readonly theme = computed(() => {
        const look = this.look()
        const dark = this.scheme() === 'dark'
        if (look === 'none') {
            return dark ? 'dark' : 'default'
        }
        return dark ? `${look}-dark` : look
    })
}

/** A project of the lab's app. */
export interface LabProject {
    id: string
    name: string
    client: string
    owner: string
    due: string
    progress: number
    status: 'On track' | 'At risk' | 'Done'
    pinned: boolean
    description: string
}

/** A task of the lab's app. */
export interface LabTask {
    id: string
    title: string
    project: string
    assignee: string
    due: string
    done: boolean
}

export const LAB_PROJECTS: LabProject[] = [
    {
        id: 'website',
        name: 'Website refresh',
        client: 'Northwind Traders',
        owner: 'Emma Wilson',
        due: '14 Jan 2027',
        progress: 64,
        status: 'On track',
        pinned: true,
        description: 'New home page, product pages and checkout, with the brand guide from the autumn.'
    },
    {
        id: 'mobile',
        name: 'Mobile app launch',
        client: 'Blue Harbor Bank',
        owner: 'James Carter',
        due: '3 Feb 2027',
        progress: 38,
        status: 'At risk',
        pinned: true,
        description: 'The first release on the App Store and Google Play, with sign-in and payments.'
    },
    {
        id: 'brand',
        name: 'Brand guidelines',
        client: 'Oakridge Coffee',
        owner: 'Olivia Brown',
        due: '20 Dec 2026',
        progress: 100,
        status: 'Done',
        pinned: false,
        description: 'Logo, colours, type and tone of voice, as a guide for the shops and the website.'
    },
    {
        id: 'onboarding',
        name: 'Customer onboarding',
        client: 'Summit Health',
        owner: 'Michael Johnson',
        due: '28 Feb 2027',
        progress: 15,
        status: 'On track',
        pinned: false,
        description: 'Welcome emails, a setup checklist and short videos for new practices.'
    },
    {
        id: 'reports',
        name: 'Quarterly reports',
        client: 'Riverside Council',
        owner: 'Sophie Taylor',
        due: '10 Jan 2027',
        progress: 82,
        status: 'On track',
        pinned: false,
        description: 'Spending and service reports for the council meeting, in print and online.'
    }
]

export const LAB_TASKS: LabTask[] = [
    { id: 't1', title: 'Write the home page copy', project: 'Website refresh', assignee: 'Emma Wilson', due: '23 Dec', done: false },
    { id: 't2', title: 'Review the checkout designs', project: 'Website refresh', assignee: 'Daniel Harris', due: '27 Dec', done: false },
    { id: 't3', title: 'Submit the app for review', project: 'Mobile app launch', assignee: 'James Carter', due: '6 Jan', done: false },
    { id: 't4', title: 'Test payments on Android', project: 'Mobile app launch', assignee: 'Grace Lee', due: '8 Jan', done: false },
    { id: 't5', title: 'Send the guide to the printers', project: 'Brand guidelines', assignee: 'Olivia Brown', due: '18 Dec', done: true },
    { id: 't6', title: 'Record the setup video', project: 'Customer onboarding', assignee: 'Michael Johnson', due: '15 Jan', done: false },
    { id: 't7', title: 'Collect the spending figures', project: 'Quarterly reports', assignee: 'Sophie Taylor', due: '2 Jan', done: true }
]

/** The people projects can be given to. */
export const LAB_PEOPLE = ['Emma Wilson', 'James Carter', 'Olivia Brown', 'Michael Johnson', 'Sophie Taylor', 'Daniel Harris', 'Grace Lee']
