"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function PreviewLink() {
  return (
    <Button asChild size="sm" className="bg-sky-700 hover:bg-sky-800 text-white">
      <Link href="#preview" onClick={() => document.querySelector<HTMLElement>("[data-preview-tab]")?.focus()}>
        View Preview
      </Link>
    </Button>
  )
}
