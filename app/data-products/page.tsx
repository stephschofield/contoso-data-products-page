import { Footer } from "@/components/footer"
import { DatasetsSidebar } from "@/components/datasets/datasets-sidebar"
import { DataProductsHeader } from "@/components/data-products/data-products-header"
import { DataProductsFilters } from "@/components/data-products/data-products-filters"
import Image from "next/image"
import Link from "next/link"

export default function DataProductsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="bg-white border-b">
        <div className="container flex flex-col-reverse gap-3 justify-between items-center py-4 px-4 sm:flex-row">
          <h1 className="text-2xl text-center sm:text-left lg:text-3xl font-bold">Discover Data Products Across Your Organization</h1>
          <Link href="/">
            <Image
              src="/images/university_of_contoso_transparent.png"
              alt="University of Contoso Logo"
              width={120}
              height={60}
              className="h-12 w-auto"
            />
          </Link>
        </div>
      </div>
      <div className="bg-contoso-orange h-5 w-full"></div>

      <div className="flex flex-1 flex-col md:flex-row">
        <DatasetsSidebar />

        <main className="flex-1 min-w-0 p-4 sm:p-6">
          <div className="max-w-7xl mx-auto">
            <DataProductsHeader />

            <DataProductsFilters />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
