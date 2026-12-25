import { useEffect, useState } from "react"

export const hasQueryParam = (search: string, name: string): boolean =>
  new URLSearchParams(search).has(name)

/**
 * Whether the address has the parameter, with or without a value.
 * The built page has no address yet, so this is false until the page loads.
 */
export const useHasQueryParam = (search: string, name: string): boolean => {
  const [isPresent, setIsPresent] = useState(false)

  useEffect(() => setIsPresent(hasQueryParam(search, name)), [search, name])

  return isPresent
}
