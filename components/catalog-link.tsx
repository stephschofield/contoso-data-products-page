"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ComponentProps } from "react"
import { useCatalogParams } from "@/hooks/use-catalog-params"

type LinkProps = Omit<ComponentProps<typeof Link>, "href">

const resultKeys = new Map([
  ["/", ["q", "exclude", "sort"]],
  ["/discover", ["q", "exclude", "sort"]],
  ["/data-products", ["q", "category"]],
  ["/datasets", ["q", "type", "access", "sort"]],
  ["/documentation", ["q"]],
])

// Only carry the controls for a known local results page. Never forward an
// arbitrary URL, a nested return destination or unrelated query parameters.
function resultsUrl(path: string, params: URLSearchParams) {
  const keys = resultKeys.get(path)
  if (!keys) {
    return /^\/(?:discover\/category|datasets\/type)\/[a-z-]+$/.test(path) ? path : null
  }
  const selections = new URLSearchParams()
  for (const [key, value] of params) {
    if (keys.includes(key) && value) selections.append(key, value)
  }
  return selections.size ? `${path}?${selections}` : path
}

function previousResults(params: URLSearchParams) {
  const [path, search] = (params.get("from") ?? "").split("?")
  return resultsUrl(path, new URLSearchParams(search))
}

export function CatalogLink({ href, ...props }: LinkProps & { href: string }) {
  const pathname = usePathname()
  const { params } = useCatalogParams()
  const current = resultsUrl(pathname, params)
  const from = resultKeys.has(pathname) ? current : previousResults(params) ?? current
  const [path, anchor] = href.split("#")
  const query = new URLSearchParams()
  const isDefault = (from === "/datasets" && path.startsWith("/datasets/")) ||
    (from === "/discover" && (path.startsWith("/discover/product/") || path.startsWith("/request-access/")))
  if (from && from !== path && !isDefault) query.set("from", from)

  // Carry the selected tab only between a product and its own access form.
  const productId = pathname.match(/^\/(?:discover\/product|request-access)\/(\d+)$/)?.[1]
  const tab = params.get("tab")
  if (productId && (tab === "datasets" || tab === "api") &&
      (path === `/request-access/${productId}` || path === `/discover/product/${productId}`)) {
    query.set("tab", tab)
  }

  const suffix = query.size ? `?${query}` : ""
  const destination = `${path}${suffix}${anchor ? `#${anchor}` : ""}`
  return <Link {...props} href={destination} />
}

export function BackLink({ fallback, ...props }: LinkProps & { fallback?: string }) {
  const { params } = useCatalogParams()
  const pathname = usePathname()
  const prior = previousResults(params)
  const href = prior && prior !== pathname ? prior : fallback
  return href ? <Link {...props} href={href} /> : null
}
