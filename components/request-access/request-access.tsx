"use client"

import { useState } from "react"
import type { Product } from "@/lib/products"
import { useSession } from "next-auth/react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ArrowLeft, Info, CheckCircle2, Loader2 } from "lucide-react"
import { BackLink, CatalogLink } from "@/components/catalog-link"
import { RequestAccessForm } from "@/components/request-access/request-form"
import { RequestAccessHeader } from "@/components/request-access/request-header"
import { RequestAccessAuth } from "@/components/request-access/request-auth"

export function RequestAccess({ item }: { item: Product }) {
  const { data: session, status } = useSession()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [requestId, setRequestId] = useState<number | null>(null)

  const productId = item.id
  const product = {
    ...item,
    accessLevels: [
      { id: "view", name: "View Only", description: "Access to view dashboards and reports" },
      { id: "download", name: "Download Data", description: "Ability to export and download data" },
      { id: "api", name: "API Access", description: "Programmatic access via API endpoints" },
    ],
    requiredApprovals: ["Data Steward", "Department Head"],
  }

  const handleSubmit = () => {
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setRequestId(Math.floor(Math.random() * 10000))
    }, 1500)
  }

  if (requestId !== null) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-1 py-12">
          <div className="container px-4 max-w-4xl mx-auto">
            <Card className="border-green-100 shadow-md">
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <CardTitle className="text-center text-2xl">Demo request complete</CardTitle>
                <CardDescription className="text-center">
                  This example shows how a request for {product.title} would look.
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-4">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Request ID: REQ-{requestId}</AlertTitle>
                    <AlertDescription>
                      This demo does not send email, save requests or grant access.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap justify-center gap-4">
                <Button variant="outline" asChild>
                  <BackLink fallback="/discover">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Data Products
                  </BackLink>
                </Button>
                <Button asChild>
                  <CatalogLink href={`/discover/product/${productId}`}>View Product</CatalogLink>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-1 py-12">
        <div className="container px-4 max-w-4xl mx-auto">
          <CatalogLink
            href={`/discover/product/${productId}`}
            className="inline-flex items-center text-sm text-[#9e1b32] hover:underline mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to {product.title}
          </CatalogLink>

          <RequestAccessHeader product={product} />

          {status === "loading" ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 text-gray-400 animate-spin" />
              <span className="ml-2 text-gray-600">Loading...</span>
            </div>
          ) : session ? (
            <RequestAccessForm product={product} onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          ) : (
            <RequestAccessAuth onAuthenticated={() => {}} productId={productId} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
