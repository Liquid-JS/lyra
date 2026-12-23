import { computed, DestroyRef, inject } from '@angular/core'
import { Router } from '@angular/router'
import { NbDialogService, NbMenuItem, NbMenuService, NbToastrService } from '@liquid-js/lyr-core'
import { filter } from 'rxjs/operators'

import { LabProject, LooksLabState } from '../looks-lab'
import { LooksEditDialogComponent } from './looks-edit-dialog.component'

/** What can be done to a project: from its row's menu or its page. */
export function injectProjectActions() {
    const dialogs = inject(NbDialogService)
    const toastr = inject(NbToastrService)
    const router = inject(Router)

    return {
        /** Edits the project in a dialog, or a sheet where the look shows dialogs as sheets. */
        edit: (project: LabProject) => {
            dialogs.open(LooksEditDialogComponent, { context: { project } })
        },
        /** Asks before deleting the project, as a destructive action. */
        remove: async (project: LabProject, after?: string) => {
            const deleted = await dialogs.confirm({
                title: `Delete “${project.name}”?`,
                message: 'Its tasks and files are deleted too. This can’t be undone.',
                confirmText: 'Delete',
                destructive: true
            })
            if (deleted && after) {
                await router.navigateByUrl(after)
            }
        },
        /** Archives the project, with a way to undo it. */
        archive: (project: LabProject) => {
            toastr.show(`${project.name} was moved to the archive.`, 'Archived', {
                actions: [{ text: 'Undo', action: () => toastr.show(`${project.name} is back in your projects.`) }]
            })
        },
        /** Copies a link to the project. */
        share: (project: LabProject) => {
            toastr.show(`A link to ${project.name} was copied.`, 'Link copied')
        }
    }
}

/** The keys of a menu's shortcuts as the look's platform writes them: Apple's symbols, or others' key names. */
const SHORTCUT_KEYS = {
    apple: { edit: ['⌘E', 'Meta+E'], delete: ['⌘⌫', 'Meta+Backspace'] },
    other: { edit: ['Ctrl+E', 'Control+E'], delete: ['Delete', 'Delete'] }
}

/** A project row's menu: its items, with their keyboard shortcuts, and what clicking them does. */
export function projectMenu(tag: string, project: () => LabProject | undefined, after?: string) {
    const actions = injectProjectActions()
    const state = inject(LooksLabState)
    const items = computed<NbMenuItem[]>(() => {
        const look = state.look()
        const keys = look === 'ios' || look === 'macos' ? SHORTCUT_KEYS.apple : SHORTCUT_KEYS.other
        return [
            { title: 'Edit', icon: 'edit-outline', data: 'edit', shortcut: keys.edit[0], keyShortcuts: keys.edit[1] },
            { title: 'Share', icon: 'share-outline', data: 'share' },
            { title: 'Archive', icon: 'archive-outline', data: 'archive' },
            { title: 'Delete', icon: 'trash-2-outline', data: 'delete', shortcut: keys.delete[0], keyShortcuts: keys.delete[1] }
        ]
    })
    const subscription = inject(NbMenuService)
        .onItemClick()
        .pipe(filter((bag) => bag.tag === tag))
        .subscribe(({ item }) => {
            const target = project()
            if (!target) {
                return
            }
            switch (item.data) {
                case 'edit':
                    return actions.edit(target)
                case 'share':
                    return actions.share(target)
                case 'archive':
                    return actions.archive(target)
                default:
                    return void actions.remove(target, after)
            }
        })
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe())
    return items
}
