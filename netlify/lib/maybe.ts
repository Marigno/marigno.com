export type Maybe<T> =
  | { readonly kind: "just"; readonly value: T }
  | { readonly kind: "nothing" }

export const just = <T>(value: T): Maybe<T> => ({ kind: "just", value })

export const nothing: Maybe<never> = { kind: "nothing" }

export const fromNullable = <T>(value: T | null | undefined): Maybe<T> =>
  value === null || value === undefined ? nothing : just(value)

export const flatMap = <A, B>(
  maybe: Maybe<A>,
  transform: (value: A) => Maybe<B>
): Maybe<B> => (maybe.kind === "just" ? transform(maybe.value) : nothing)

export const map = <A, B>(
  maybe: Maybe<A>,
  transform: (value: A) => B
): Maybe<B> => flatMap(maybe, (value) => just(transform(value)))

export const filter = <T>(
  maybe: Maybe<T>,
  predicate: (value: T) => boolean
): Maybe<T> => flatMap(maybe, (value) => (predicate(value) ? maybe : nothing))

export const getOrElse = <T>(maybe: Maybe<T>, fallback: T): T =>
  maybe.kind === "just" ? maybe.value : fallback
