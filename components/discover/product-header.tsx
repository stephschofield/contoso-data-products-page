"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Lock, Star, Users, Clock, Share2 } from "lucide-react"
import { BackLink, CatalogLink } from "@/components/catalog-link"
import { PreviewLink } from "./preview-link"
import type { Product } from "@/lib/products"

export function ProductHeader({ product }: { product: Product }) {
  const [shareStatus, setShareStatus] = useState("Share")
  async function copyLink() {
    try {
      const url = new URL(window.location.href)
      url.searchParams.delete("from")
      await navigator.clipboard.writeText(url.href)
      setShareStatus("Link copied")
    } catch {
      setShareStatus("Copy the address from your browser")
    }
  }

  return (
    <div className="relative">
      <div className="h-64 bg-gray-200 relative">
        <Image
          src={product.image || "/placeholder.svg?height=256&width=1200&text=No+Image"}
          alt={product.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      <div className="container px-4">
        <div className="relative -mt-24 bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <BackLink fallback="/discover" className="inline-flex items-center text-sm text-contoso-blue hover:underline mb-4">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Data Products
          </BackLink>

          <div className="flex flex-wrap gap-3 justify-between items-start">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">{product.title}</h1>
              <p className="text-gray-600 mt-1">{product.department}</p>
            </div>

            {product.access === "restricted" ? (
              <Badge
                variant="outline"
                className="flex items-center gap-1 bg-yellow-50 text-yellow-700 border-yellow-200"
              >
                <Lock className="h-3 w-3" />
                <span>Restricted Access</span>
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Public
              </Badge>
            )}
          </div>

          <p className="mt-4 text-gray-700 max-w-3xl">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 text-contoso-yellow" />
                <span className="font-medium">{product.rating ?? "Unrated"}</span>
              </div>

              <div className="flex items-center gap-1 text-gray-600">
                <Users className="h-5 w-5" />
                <span>{product.users} users</span>
              </div>

              <div className="flex items-center gap-1 text-gray-600">
                <Clock className="h-5 w-5" />
                <span>Updated {product.updatedDays} {product.updatedDays === 1 ? "day" : "days"} ago</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" size="sm" onClick={copyLink} className="h-auto whitespace-normal flex items-center gap-1">
                <Share2 className="h-4 w-4" />
                <span aria-live="polite">{shareStatus}</span>
              </Button>

              {product.access === "restricted" ? (
                <Button
                  size="sm"
                  variant="outline"
                  className="border-amber-500 bg-amber-50 text-amber-700 hover:bg-amber-100 hover:text-amber-800"
                  asChild
                >
                  <CatalogLink href={`/request-access/${product.id}`}>Request Now</CatalogLink>
                </Button>
              ) : (
                <PreviewLink />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
