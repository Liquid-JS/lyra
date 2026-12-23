import { Component } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { vi } from 'vitest'

import { NbButtonGroupComponent, NbButtonToggleDirective, provideNbTheme } from '@liquid-js/lyr-core'

// Toggles in a group whose component imports the group but not NbButtonToggleDirective.
@Component({
    selector: 'nb-missing-toggle-host',
    template: '<nb-button-group><button nbButtonToggle value="day">Day</button><button nbButtonToggle value="week">Week</button></nb-button-group>',
    imports: [NbButtonGroupComponent]
})
class MissingToggleComponent {}

@Component({
    selector: 'nb-toggles-host',
    template: '<nb-button-group><button nbButtonToggle value="day">Day</button><button nbButtonToggle value="week">Week</button></nb-button-group>',
    imports: [NbButtonGroupComponent, NbButtonToggleDirective]
})
class TogglesComponent {}

describe('NbButtonGroupComponent without NbButtonToggleDirective', () => {
    it('should warn that its nbButtonToggle buttons do nothing, and not warn with the directive imported', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
        TestBed.configureTestingModule({ providers: [provideNbTheme()] })

        const missing = TestBed.createComponent(MissingToggleComponent)
        missing.detectChanges()
        await missing.whenStable()
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('NbButtonToggleDirective'))
        missing.destroy()

        warn.mockClear()
        const toggles = TestBed.createComponent(TogglesComponent)
        toggles.detectChanges()
        await toggles.whenStable()
        expect(warn).not.toHaveBeenCalledWith(expect.stringContaining('NbButtonToggleDirective'))
        toggles.destroy()
        warn.mockRestore()
    })
})
