import { createRequire } from 'node:module'
import { relative, sep } from 'node:path'
import { JsonObject } from '@angular-devkit/core'
import { Tree } from '@angular-devkit/schematics'
import { readJSON, writeJSON } from './file.js'

const require = createRequire(import.meta.url)

const packageJsonName = 'package.json'

interface PackageJson extends JsonObject {
    version: string
    dependencies: { [key: string]: string }
    devDependencies: { [key: string]: string }
    peerDependencies: { [key: string]: string }
}

/** The project's `package.json`; its shape isn't checked. */
function readPackageJson(tree: Tree): PackageJson {
    return readJSON(tree, packageJsonName) as PackageJson
}

/**
 * The range to add a Lyra package at: from the version it had in this package's build, which the build records beside
 * the schematics, or its tarball, for a build packed to try it (`scripts/pack-local.ts`). A release only bumps the
 * packages it changes, so they don't share a version; and a range of the whole major line would let npm install what
 * its `latest` tag points at, which may be an older prerelease.
 */
export function lyraPackageRange(packageName: string): string {
    const versions = require('../lyra-packages.json') as Record<string, string | undefined>
    const version = versions[packageName]
    if (!version) {
        throw new Error(`The build has no version of ${packageName}.`)
    }
    // A tarball's, as a build packed to try it records them: relative to the project, as npm writes the one `ng add` took.
    if (version.startsWith('file:')) {
        return `file:${relative(process.cwd(), version.slice('file:'.length)).split(sep).join('/')}`
    }
    return `^${version}`
}

/**
 * The version range `@liquid-js/lyr-core` asks of a peer dependency, as the build records it beside the schematics: core
 * isn't installed yet when `ng add` runs. Throws when it has no such peer.
 */
export function getLyraPeerDependencyVersion(packageName: string): string {
    const peers = require('../core-peer-dependencies.json') as Record<string, string | undefined>
    const range = peers[packageName]
    if (!range) {
        throw new Error(`@liquid-js/lyr-core has no peer dependency ${packageName}.`)
    }
    return range
}

/**
 * The range to add `@angular/cdk` at: the project's own Angular major, e.g. `^22.0.0` for `@angular/core` `^22.3.0`,
 * as the CDK's versions follow Angular's. Core's peer range, which its build records, is only for a project that names
 * no `@angular/core`: a release that changes core's peers needn't bump this package. `undefined` keeps the project's
 * `@angular/cdk` when it's already of that major.
 */
export function angularCdkRange(tree: Tree): string | undefined {
    const packageJson = tree.exists(packageJsonName) ? readPackageJson(tree) : undefined
    const major = (range?: string) => /(\d+)\./.exec(range ?? '')?.[1]
    const angular = major(packageJson?.dependencies?.['@angular/core'])
    if (!angular) {
        return getLyraPeerDependencyVersion('@angular/cdk')
    }
    return major(packageJson?.dependencies?.['@angular/cdk']) === angular ? undefined : `^${angular}.0.0`
}

/** The version of a dependency in the project's `package.json`; throws when there's no such dependency. */
export function getDependencyVersionFromPackageJson(tree: Tree, packageName: string): string {
    if (!tree.exists(packageJsonName)) {
        throwNoPackageJsonError()
    }

    const packageJson = readPackageJson(tree)

    if (noInfoAboutDependency(packageJson, packageName)) {
        throwNoPackageInfoInPackageJson(packageName)
    }

    return packageJson.dependencies[packageName]
}

/** Adds a dependency, keeping the dependencies sorted; an existing one is kept unless `force` is set. */
export function addDependencyToPackageJson(tree: Tree, packageName: string, packageVersion: string, force = false) {
    if (!tree.exists(packageJsonName)) {
        throwNoPackageJsonError()
    }

    const packageJson = readPackageJson(tree)

    if (!packageJson.dependencies) {
        packageJson.dependencies = {}
    }

    if (!packageJson.dependencies[packageName] || force) {
        packageJson.dependencies[packageName] = packageVersion
        packageJson.dependencies = sortObjectByKeys(packageJson.dependencies)
    }

    writeJSON(tree, packageJsonName, packageJson)
}

/** The version of a dev dependency in the project's `package.json`; throws when there's no such dependency. */
export function getDevDependencyVersionFromPackageJson(tree: Tree, packageName: string): string {
    if (!tree.exists(packageJsonName)) {
        throwNoPackageJsonError()
    }

    const packageJson = readPackageJson(tree)

    if (noInfoAboutDevDependency(packageJson, packageName)) {
        throwNoPackageInfoInPackageJson(packageName)
    }

    return packageJson.devDependencies[packageName]
}

/** Adds a dev dependency, keeping them sorted; an existing one is kept. */
export function addDevDependencyToPackageJson(tree: Tree, packageName: string, packageVersion: string) {
    if (!tree.exists(packageJsonName)) {
        throwNoPackageJsonError()
    }

    const packageJson = readPackageJson(tree)

    if (!packageJson.devDependencies) {
        packageJson.devDependencies = {}
    }

    if (!packageJson.devDependencies[packageName]) {
        packageJson.devDependencies[packageName] = packageVersion
        packageJson.devDependencies = sortObjectByKeys(packageJson.devDependencies)
    }

    writeJSON(tree, packageJsonName, packageJson)
}

function throwNoPackageJsonError() {
    throw new Error('No package.json found in the tree.')
}

function throwNoPackageInfoInPackageJson(packageName: string) {
    throw new Error(`No info found in package.json for ${packageName}`)
}

function noInfoAboutDependency(packageJson: PackageJson, packageName: string): boolean {
    return !dependencyAlreadyExists(packageJson, packageName)
}

function noInfoAboutDevDependency(packageJson: PackageJson, packageName: string): boolean {
    return !devDependencyAlreadyExists(packageJson, packageName)
}

// The `*AlreadyExists` checks are false without the section too; `package.json` may lack it.
function dependencyAlreadyExists(packageJson: PackageJson, packageName: string): boolean {
    return !!(packageJson.dependencies && packageJson.dependencies[packageName])
}

function devDependencyAlreadyExists(packageJson: PackageJson, packageName: string): boolean {
    return !!(packageJson.devDependencies && packageJson.devDependencies[packageName])
}

/** A new object with the keys in sorted order. */
function sortObjectByKeys(obj: { [key: string]: string }): { [key: string]: string } {
    return Object.keys(obj)
        .sort()
        .reduce<{ [key: string]: string }>((result, key) => {
            result[key] = obj[key]
            return result
        }, {})
}
