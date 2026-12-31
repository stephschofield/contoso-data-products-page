"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs } from "@/components/ui/tabs"
import { useCatalogParams } from "@/hooks/use-catalog-params"

export function PreviewTabs({ hasExamples, children }: { hasExamples: boolean; children: ReactNode }) {
  const { params, update } = useCatalogParams()
  const tab = params.get("tab")
  const selected = tab === "datasets" || (tab === "api" && hasExamples) ? tab : "dashboard"
  return (
    <Tabs value={selected} onValueChange={(value) => update({ tab: value === "dashboard" ? "" : value })}>
      {children}
    </Tabs>
  )
}

export function PreviewLink() {
  const { params, update } = useCatalogParams()
  const pathname = usePathname()
  params.delete("tab")
  const href = `${pathname}${params.size ? `?${params}` : ""}#preview`
  return (
    <Button asChild size="sm" className="bg-sky-700 hover:bg-sky-800 text-white">
      <a
        href={href}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          update({ tab: "" }, "preview")
          requestAnimationFrame(() => {
            const preview = document.getElementById("preview")
            preview?.focus({ preventScroll: true })
            preview?.scrollIntoView()
          })
        }}
      >
        View Preview
      </a>
    </Button>
  )
}
