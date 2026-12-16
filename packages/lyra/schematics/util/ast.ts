import { Tree } from '@angular-devkit/schematics'
import { dirname, join, normalize, workspaces } from '@angular-devkit/core'
import { addImportToModule } from '@schematics/angular/utility/ast-utils'
import { applyToUpdateRecorder } from '@schematics/angular/utility/change'
import { getAppModulePath as getAngularAppModulePath, isStandaloneApp } from '@schematics/angular/utility/ng-ast-utils'
import { findAppConfig } from '@schematics/angular/utility/standalone/app_config'
import { resolveBootstrappedComponentData } from '@schematics/angular/utility/standalone/app_component'
import { findBootstrapApplicationCall } from '@schematics/angular/utility/standalone/util'
import { parseSourceFile } from './source.js'
import { getProjectMainFile } from './project.js'

export function getAppModulePath(host: Tree, mainPath: string): string {
    return getAngularAppModulePath(host, mainPath)
}

/** Adds classes, e.g. `NbLayoutComponent`, to the `imports` of the project's root NgModule, imported from `src`. */
export function addImportsToRootModule(tree: Tree, names: string[], src: string, project: workspaces.ProjectDefinition) {
    const modulePath = getAppModulePath(tree, getProjectMainFile(project))
    for (const name of names) {
        const changes = addImportToModule(parseSourceFile(tree, modulePath), modulePath, name, src)
        const recorder = tree.beginUpdate(modulePath)
        applyToUpdateRecorder(recorder, changes)
        tree.commitUpdate(recorder)
    }
}

/** Whether the project bootstraps a standalone component with `bootstrapApplication`, rather than an NgModule. */
export function isStandaloneProject(tree: Tree, project: workspaces.ProjectDefinition): boolean {
    return isStandaloneApp(tree, getProjectMainFile(project))
}

/**
 * Whether the app's root providers mention any of the given names: a standalone app's, in its app config or its
 * `bootstrapApplication` call, or those of its root NgModule, imports included.
 */
export function hasRootProvider(tree: Tree, project: workspaces.ProjectDefinition, names: string[]): boolean {
    const mainPath = getProjectMainFile(project)
    let text: string
    if (isStandaloneProject(tree, project)) {
        const bootstrapCall = findBootstrapApplicationCall(tree, mainPath)
        text = (findAppConfig(bootstrapCall, tree, mainPath)?.node ?? bootstrapCall).getText()
    } else {
        text = parseSourceFile(tree, getAppModulePath(tree, mainPath)).getText()
    }

    return names.some((name) => new RegExp(`\\b${name}\\b`).test(text))
}

/** The path of the component a standalone app bootstraps, if it's imported from a relative path that exists. */
export function getBootstrappedComponentPath(tree: Tree, project: workspaces.ProjectDefinition): string | undefined {
    const mainPath = getProjectMainFile(project)
    const importPath = resolveBootstrappedComponentData(tree, mainPath)?.componentImportPathInSameFile
    if (!importPath?.startsWith('.')) {
        return undefined
    }

    const componentPath = join(dirname(normalize(mainPath)), `${importPath}.ts`)
    return tree.exists(componentPath) ? componentPath : undefined
}
