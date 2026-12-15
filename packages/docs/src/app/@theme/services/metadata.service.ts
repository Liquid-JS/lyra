import { Service } from '@angular/core'
import { NgdDocMember } from '../../docs.model'
import { isPublic } from '../../documentation/page-data'

@Service()
export class NgdMetadataService {
    /** Whether a member is part of the API the docs show, see {@link isPublic}. */
    isPublic(prop: NgdDocMember): boolean {
        return isPublic(prop)
    }
}
