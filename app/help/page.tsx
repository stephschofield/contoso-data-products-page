import Link from "next/link"
import { BackLink } from "@/components/catalog-link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto max-w-3xl flex-1 space-y-8 px-5 py-10">
        <BackLink className="inline-block text-sm underline">Back to results</BackLink>
        <h1 className="text-3xl font-bold">Catalog Help Center</h1>
        <section id="browsing" className="space-y-3">
          <h2 className="text-xl font-semibold">Find a product or dataset</h2>
          <p>
            Search <Link className="underline" href="/discover">Discover</Link> by title, department or keyword.
            Try “library” to see both the data product and its related dataset. Choose Clear Filters to start over.
          </p>
          <p>
            Browse <Link className="underline" href="/datasets">datasets</Link> by type or access level.
            For dashboards, reports and visualizations, browse <Link className="underline" href="/data-products">data products</Link>.
          </p>
        </section>
        <section id="access" className="space-y-3">
          <h2 className="text-xl font-semibold">Access and sign-in</h2>
          <p>
            This demo shows catalog descriptions and sample previews. To see the requirements for a restricted
            product, select Request Now on its details page. For a dataset, open its record to find the author
            and access level.
          </p>
          <p>
            Access requests and AI search require <Link className="underline" href="/auth/signin">Microsoft sign-in</Link>.
            If sign-in is unavailable, you can still search the public catalog.
          </p>
        </section>
        <section id="publishing" className="space-y-3">
          <h2 id="support" tabIndex={-1} className="scroll-mt-4 text-xl font-semibold">Publishing and support</h2>
          <p>
            This demo has no upload form. To suggest a catalog change or report a problem, use the{" "}
            <a className="underline" href="https://github.com/stephschofield/contoso-data-products-page/issues">
              public issue tracker
            </a>. Include the page address and steps to reproduce the problem. Leave out personal or restricted information.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
