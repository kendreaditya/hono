import type { CacheType, DetectorOptions, DetectorType, LanguageVariables } from './language'
export type { CacheType, DetectorOptions, DetectorType, LanguageVariables }
export {
  detectFromCookie,
  detectFromHeader,
  detectFromPath,
  detectFromQuery,
  languageDetector,
} from './language'

declare module '../..' {
  interface ContextVariableMap extends LanguageVariables {}
}
