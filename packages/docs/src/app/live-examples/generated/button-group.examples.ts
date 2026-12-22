// Written by scripts/docs/live-examples.ts from the playground's routes; run it after adding an example.
import { Component, input } from '@angular/core'
import { RouterOutlet, Routes } from '@angular/router'
import { BUTTON_GROUP_ROUTES } from '../../../../../playground/src/playground/with-layout/button-group/button-group.routes'
import { ButtonGroupShowcaseComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-showcase.component'
import { ButtonGroupMultipleComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-multiple.component'
import { ButtonGroupSizesComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-sizes.component'
import { ButtonGroupAppearancesComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-appearances.component'
import { ButtonGroupShapesComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-shapes.component'
import { ButtonGroupSegmentedComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-segmented.component'
import { ButtonAndButtonToggleGroupsComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-and-button-toggle-groups.component'
import { ButtonGroupInteractiveComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-interactive.component'
import { ButtonGroupDisabledComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-disabled.component'
import { ButtonGroupStatusesComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-statuses.component'
import { ButtonGroupValueChangeComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-value-change.component'
import { ButtonGroupLinksComponent } from '../../../../../playground/src/playground/with-layout/button-group/button-group-links.component'
import { NgdExampleEnvironmentDirective } from '../example-environment.directive'
import { NgdExampleRouterDirective, withComponents } from '../example-router'

/** The button-group examples, by id, with the providers their routes give them. */
@Component({
    selector: 'ngd-button-group-examples',
    host: { class: 'ngd-examples' },
    template: `
    <ng-container *ngdExampleEnvironment="providers; host: host()">
      @switch (id()) {
        @case ('button-group/button-group-showcase.component') {
          <nb-button-group-showcase />
        }
        @case ('button-group/button-group-multiple.component') {
          <nb-button-group-multiple />
        }
        @case ('button-group/button-group-sizes.component') {
          <nb-button-group-sizes />
        }
        @case ('button-group/button-group-appearances.component') {
          <nb-button-group-appearances />
        }
        @case ('button-group/button-group-shapes.component') {
          <nb-button-group-shapes />
        }
        @case ('button-group/button-group-segmented.component') {
          <nb-button-group-segmented />
        }
        @case ('button-group/button-and-button-toggle-groups.component') {
          <nb-button-and-button-toggle-groups />
        }
        @case ('button-group/button-group-interactive.component') {
          <nb-button-group-interactive />
        }
        @case ('button-group/button-group-disabled.component') {
          <nb-button-group-disabled />
        }
        @case ('button-group/button-group-statuses.component') {
          <nb-button-group-statuses />
        }
        @case ('button-group/button-group-value-change.component') {
          <nb-button-group-value-change />
        }
        @case ('button-group/button-group-links.component') {
          <ng-container *ngdExampleRouter="routes; url: '/button-group/button-group-links.component'"><router-outlet /></ng-container>
        }
      }
    </ng-container>
  `,
    imports: [
        NgdExampleEnvironmentDirective,
        NgdExampleRouterDirective,
        RouterOutlet,
        ButtonGroupShowcaseComponent,
        ButtonGroupMultipleComponent,
        ButtonGroupSizesComponent,
        ButtonGroupAppearancesComponent,
        ButtonGroupShapesComponent,
        ButtonGroupSegmentedComponent,
        ButtonAndButtonToggleGroupsComponent,
        ButtonGroupInteractiveComponent,
        ButtonGroupDisabledComponent,
        ButtonGroupStatusesComponent,
        ButtonGroupValueChangeComponent
    ]
})
export class NgdButtonGroupExamplesComponent {
    readonly id = input.required<string>()
    readonly host = input.required<HTMLElement>()
    protected readonly providers = []
    /**
     * The examples' routes, at the address they have in the playground, which their routers start at, with the
     * components the page bundles: they show as it hydrates, rather than once they load.
     */
    protected readonly routes: Routes = [{
        path: 'button-group',
        children: withComponents(BUTTON_GROUP_ROUTES, {
            'button-group-links.component': ButtonGroupLinksComponent
        })
    }]
}
