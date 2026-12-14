import {
    ChangeDetectorRef,
    ComponentRef,
    InputSignalWithTransform,
    isSignal,
    isWritableSignal,
    reflectComponentType,
    Signal,
    signal,
    Type
} from '@angular/core'

/**
 * What `setComponentContext` accepts for a member: the write type of a signal input or model, the value of
 * another signal, or the member's own type.
 */
export type NbComponentContextValue<V> =
    V extends InputSignalWithTransform<infer _R, infer W> ? W : V extends Signal<infer S> ? S : V

/**
 * Values for the members of a dynamically created component, as written by `setComponentContext`.
 */
export type NbComponentContext<T> = { [K in keyof T]?: NbComponentContextValue<T[K]> }

const inputNames = new WeakMap<Type<unknown>, Map<string, string>>()

/**
 * Maps both the public and the property name of each input of `type` to its public name.
 */
function getInputNames(type?: Type<unknown>): Map<string, string> {
    if (!type) {
        return new Map()
    }
    let names = inputNames.get(type)
    if (!names) {
        names = new Map()
        for (const { propName, templateName } of reflectComponentType(type)?.inputs ?? []) {
            names.set(propName, templateName)
            names.set(templateName, templateName)
        }
        inputNames.set(type, names)
    }
    return names
}

/**
 * Writes `context` to the component. Inputs go through `setInput()`, so they're recorded as input changes, run
 * `ngOnChanges` and work as signal inputs. A writable signal is set, a read-only one replaced by one holding the
 * value, and other keys are assigned. The view is then marked for check.
 */
export function setComponentContext<T>(
    componentRef: ComponentRef<T>,
    context: NbComponentContext<T>
): ComponentRef<T> {
    const inputs = getInputNames(componentRef.componentType)
    const instance = componentRef.instance as Record<string, unknown>
    for (const [key, value] of Object.entries(context)) {
        const input = inputs.get(key)
        const member = instance[key]
        if (input) {
            componentRef.setInput(input, value)
        } else if (isSignal(member)) {
            if (isWritableSignal(member)) {
                member.set(value)
            } else {
                instance[key] = signal(value).asReadonly()
            }
        } else {
            instance[key] = value
        }
    }
    // The ref's own change detector is its host view; the component's view is the one to mark when it's OnPush.
    (componentRef.injector?.get(ChangeDetectorRef, null) ?? componentRef.changeDetectorRef).markForCheck()
    return componentRef
}
