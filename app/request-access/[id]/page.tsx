import { notFound } from "next/navigation"
import { findProduct } from "@/lib/products"
import { RequestAccess } from "@/components/request-access/request-access"

export default async function RequestAccessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = findProduct(id)
  if (!product) notFound()

  return <RequestAccess item={product} />
}
