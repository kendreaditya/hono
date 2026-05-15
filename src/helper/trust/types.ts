declare module '../../context' {
  interface ContextVariableMap {
    isTrusted: boolean
    trustedReq: TrustedRequest
  }
}

export type TrustedRequest = Request & { readonly __trusted: unique symbol }
