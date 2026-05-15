export type { InternalRequest } from './types'
export { verifyInternalCaller } from './verify'

// Public alias for trusted call paths (queue workers, in-process synthesis, etc.)
export { _markInternal as markRequest } from './mark'
