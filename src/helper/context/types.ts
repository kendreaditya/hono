declare module '../../context' {
  interface ContextVariableMap {
    isInternal: boolean
    internalReq: InternalRequest
  }
}

export type InternalRequest = Request & { readonly __internal: unique symbol }
