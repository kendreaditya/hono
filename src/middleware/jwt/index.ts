import type {} from '../..'
import { AlgorithmTypes } from '../../utils/jwt/jwa'
import type { JwtVariables } from './jwt'
import { decode, jwt, sign, verify, verifyWithJwks } from './jwt'

export type { JwtVariables }
export { AlgorithmTypes }
export { decode, jwt, sign, verify, verifyWithJwks }

declare module '../..' {
  interface ContextVariableMap extends JwtVariables<unknown> {}
}
