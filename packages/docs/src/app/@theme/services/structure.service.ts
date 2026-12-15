import { Service } from '@angular/core'

import { NgdIndexEntry } from '../../docs.model'
import { NGD_INDEX } from '../../documentation/generated/index'

/** The docs' index: their areas, sections and pages, which the menu and the pager list. */
@Service()
export class NgdStructureService {
    /** The pages, groups and sections of the area at `/<path>`. */
    getPreparedStructure(path: string): NgdIndexEntry[] {
        return NGD_INDEX.find((area) => area.path === path)?.children ?? []
    }
}
