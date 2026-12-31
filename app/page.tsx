"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DiscoverCatalog } from "@/components/discover/discover-catalog"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { FeaturedDatasets } from "@/components/featured-datasets"
import { PopularProducts } from "@/components/popular-products"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <style jsx global>{`
        /* Add Contoso blue color for discover page */
        .bg-contoso-blue {
          background-color: #01A6F0;
        }
        
        .text-contoso-blue {
          color: #01A6F0;
        }
        
        .hover\\:bg-contoso-blue\\/90:hover {
          background-color: rgba(1, 166, 240, 0.9);
        }
        
        .hover\\:text-contoso-blue:hover {
          color: #01A6F0;
        }
        
        .hover\\:border-contoso-blue:hover {
          border-color: #01A6F0;
        }
        
        .group-hover\\:text-contoso-blue\\/90 {
          color: rgba(1, 166, 240, 0.9);
        }
      `}</style>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <FeaturedDatasets />
        <PopularProducts />
        <CTASection />

        <DiscoverCatalog />
      </main>
      <Footer />
    </div>
  )
}
