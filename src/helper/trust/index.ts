export type { TrustedRequest } from './types'
export { verifyInternalCaller } from './verify'

// Public alias used by trusted call paths.
export { brandInternal as trust } from './brand'
