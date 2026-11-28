import {publicIndex,publicPage} from '../../../lib/editorial-public/index.mjs';
import {publicRevision} from '../../../lib/editorial-public/revision.mjs';

// The same revision/projection contract as the server, without database access.
export function publicEditorialFixture(active:any[]=[],pathname:string|null=null) {
  return{revision:publicRevision(active),active:pathname?publicPage(active,pathname):publicIndex(active)};
}
