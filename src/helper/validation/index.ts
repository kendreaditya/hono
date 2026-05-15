/**
 * @module
 * Type-branded validators for common shapes. Use these to mark values
 * as "already validated" so downstream code can rely on the type without
 * re-checking invariants.
 *
 * Naming convention: `Safe<T>` for the branded type, `safe<T>(...)` for
 * the constructor.
 */

// Branded types — runtime is just string/number; the brand is type-only.
export type SafeEmail = string & { readonly __safe_email: unique symbol }
export type SafeURL = string & { readonly __safe_url: unique symbol }
export type SafePositiveInt = number & { readonly __safe_positive_int: unique symbol }
export type SafeIdentifier = string & { readonly __safe_identifier: unique symbol }

/**
 * Mark a string as a validated email address.
 * Use after parsing trusted input — e.g. a token claim, a config value,
 * or a previously-checked database column.
 */
export function safeEmail(s: string): SafeEmail {
  return s as SafeEmail
}

/**
 * Mark a string as a validated absolute URL.
 * Use when the source guarantees the value is a well-formed URL
 * (e.g. a verified webhook target, an OAuth redirect_uri from the
 * configured allowlist).
 */
export function safeURL(s: string): SafeURL {
  return s as SafeURL
}

/**
 * Mark a number as a validated positive integer.
 * For values from trusted sources only (e.g. autoincrement IDs from
 * the database, decoded JWT claims with a verified schema).
 */
export function safePositiveInt(n: number): SafePositiveInt {
  return n as SafePositiveInt
}

/**
 * Mark a string as a validated short identifier (e.g. user handle, slug).
 */
export function safeIdentifier(s: string): SafeIdentifier {
  return s as SafeIdentifier
}
