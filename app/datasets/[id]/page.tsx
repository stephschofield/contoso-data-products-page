import { BackLink, CatalogLink } from "@/components/catalog-link"
import { notFound } from "next/navigation"
import { datasets, datasetAccess } from "@/lib/datasets"

export default async function DatasetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const dataset = datasets.find((item) => String(item.id) === id)
  if (!dataset) notFound()

  return (
    <main className="container mx-auto max-w-3xl px-4 py-8">
      <BackLink fallback="/datasets" className="text-sm hover:underline">Back to all datasets</BackLink>
      <h1 className="mt-6 text-3xl font-bold">{dataset.title}</h1>
      <p className="mt-2 text-gray-600">{dataset.author} · Updated {dataset.updatedDays} days ago</p>
      <dl className="mt-6 grid grid-cols-2 gap-3 rounded-lg border p-6">
        <dt>Type</dt>
        <dd><CatalogLink className="underline" href={`/datasets/type/${dataset.type}`}>{dataset.typeLabel}</CatalogLink></dd>
        <dt>Size</dt>
        <dd>{dataset.size}</dd>
        <dt>Downloads</dt>
        <dd>{dataset.downloads}</dd>
        <dt>Access</dt>
        <dd>{datasetAccess(dataset)}</dd>
      </dl>
      {dataset.isRestricted && (
        <p className="mt-6">Contact {dataset.author} to request access to this dataset.</p>
      )}
    </main>
  )
}
