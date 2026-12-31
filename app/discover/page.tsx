import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DiscoverCatalog } from "@/components/discover/discover-catalog"

export default function DiscoverPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1">
        <DiscoverCatalog />
      </main>

      <Footer />
    </div>
  )
}
