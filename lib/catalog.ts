import { datasets, datasetAccess } from "./datasets"
import { products } from "./products"

function matches(query: string, ...fields: string[]) {
  const text = fields.join(" ").toLowerCase()
  return query.trim().toLowerCase().split(/\s+/).every((term) => text.includes(term))
}

export function searchProducts(query: string) {
  return products.filter((item) =>
    matches(query, item.title, item.description, item.department, item.access, ...item.tags, ...item.keywords),
  )
}

export function searchDatasets(query: string) {
  return datasets.filter((item) =>
    matches(query, item.title, item.author, item.typeLabel, datasetAccess(item)),
  )
}
