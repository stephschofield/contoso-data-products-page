"use client"

import { useEffect, useSyncExternalStore } from "react"
import { useSearchParams } from "next/navigation"

// Next links can clear a query on the current page without firing popstate.
// Observe those navigations under Suspense so listings can still be prerendered.
export function CatalogNavigation() {
  const search = useSearchParams()
  useEffect(() => {
    window.dispatchEvent(new Event("catalogchange"))
  }, [search])
  return null
}

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh)
  window.addEventListener("catalogchange", refresh)
  return () => {
    window.removeEventListener("popstate", refresh)
    window.removeEventListener("catalogchange", refresh)
  }
}

// Keep Back and shared links useful without a route change for every keystroke.
export function useCatalogParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "")
  const params = new URLSearchParams(search)

  function update(changes: Record<string, string | string[]>, hash?: string) {
    const url = new URL(window.location.href)
    if (hash !== undefined) url.hash = hash
    for (const [name, value] of Object.entries(changes)) {
      url.searchParams.delete(name)
      for (const entry of [value].flat()) {
        if (entry) url.searchParams.append(name, entry)
      }
    }
    window.history.replaceState(null, "", url)
    window.dispatchEvent(new Event("catalogchange"))
  }

  return { params, update, query: params.get("q") ?? "", setQuery: (q: string) => update({ q }) }
}
