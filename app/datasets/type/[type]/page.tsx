import Link from "next/link"
import { notFound } from "next/navigation"
import { DatasetsList } from "@/components/datasets/datasets-list"
import { datasets } from "@/lib/datasets"

export default async function DatasetTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params
  const dataset = datasets.find((item) => item.type === type)
  if (!dataset) notFound()

  return (
    <main className="container mx-auto px-4 py-8">
      <Link href="/datasets" className="text-sm hover:underline">Back to all datasets</Link>
      <h1 className="my-6 text-3xl font-bold">{dataset.typeLabel}</h1>
      <DatasetsList type={type} />
    </main>
  )
}
