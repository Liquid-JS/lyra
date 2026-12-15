import { Service } from '@angular/core'
import { NgdPreparedComponent } from '../../docs.model'
import { hasApi, hasExamples, hasMethods, hasOverview, hasProps, hasTheme } from '../../documentation/page-data'

/** Which of a component page's tabs a class has something for, as its page was prepared by (see page-data.ts). */
@Service()
export class NgdTabbedService {
    componentHasTheme(component: NgdPreparedComponent): boolean {
        return hasTheme(component)
    }

    componentHasProps(component: NgdPreparedComponent): boolean {
        return hasProps(component)
    }

    componentHasMethods(component: NgdPreparedComponent): boolean {
        return hasMethods(component)
    }

    componentHasApi(component: NgdPreparedComponent): boolean {
        return hasApi(component)
    }

    componentHasOverview(component: NgdPreparedComponent): boolean {
        return hasOverview(component)
    }

    componentHasExamples(component: NgdPreparedComponent): boolean {
        return hasExamples(component)
    }
}
