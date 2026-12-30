import Link from "next/link"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { categories } from "@/components/discover/discover-categories"
import { DiscoverProducts } from "@/components/discover/discover-products"

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const name = slug.replace(/%20|-/g, " ")
  const category = categories.find((item) => item.name.toLowerCase() === name)
  if (!category) notFound()

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="container flex-1 px-4 py-8">
        <Link href="/discover" className="text-sm hover:underline">Back to all data products</Link>
        <h1 className="mt-6 text-3xl font-bold">{category.name}</h1>
        <p className="mt-2 text-gray-600">{category.description}</p>
        <h2 className="mb-4 mt-8 text-xl font-semibold">Featured products</h2>
        <DiscoverProducts ids={category.featuredIds} />
      </main>
      <Footer />
    </div>
  )
}
