// Run with node --test tests/catalog.test.mjs against a running production build.
import assert from "node:assert/strict"
import test from "node:test"

const origin = process.env.CATALOG_URL ?? "http://127.0.0.1:3000"

async function page(route) {
  const response = await fetch(new URL(route, origin), { redirect: "manual" })
  assert.equal(response.status, 200, route)
  const html = await response.text()
  assert.doesNotMatch(html, /href="#"|NEXT_HTTP_ERROR_FALLBACK;404/, route)
  return html
}

const products = [
  "Student Demographics Analysis",
  "Enrollment Analytics",
  "Campus Resource Utilization",
  "Course Enrollment Patterns",
  "Alumni Career Outcomes",
  "Library Resource Usage",
  "Student Success Dashboard",
  "Research Funding Tracker",
  "Campus Engagement Map",
]

test("each product card, detail page and access request identify the same product", async () => {
  const discovery = await page("/discover")
  const catalog = await page("/data-products")
  for (const [index, title] of products.entries()) {
    const id = index + 1
    const route = `/discover/product/${id}`
    for (const html of [catalog, discovery]) {
      assert.ok(html.includes(`href="${route}"`), route)
    }
    for (const path of [route, `/request-access/${id}`]) {
      const html = await page(path)
      assert.equal(html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1], title, path)
    }
  }
})

test("all datasets, types, and product categories have working destinations", async () => {
  const catalog = await page("/datasets")
  for (let id = 1; id <= 8; id++) {
    assert.ok(catalog.includes(`href="/datasets/${id}"`))
    const html = await page(`/datasets/${id}`)
    assert.match(html, /href="\/datasets\/type\//)
  }
  for (const type of ["tabular", "relational", "analytics", "visualization", "documents", "raw"]) {
    assert.match(await page(`/datasets/type/${type}`), /href="\/datasets\/\d+"/)
  }
  for (const group of ["datasets", "dashboards", "reports", "demographics", "geospatial", "apis", "data-models", "visualizations"]) {
    assert.match(await page(`/discover/category/${group}`), /href="\/discover\/product\/\d+"/)
  }
})

test("unknown identifiers do not resolve to a different item", async () => {
  for (const route of ["/discover/product/6abc", "/request-access/999", "/datasets/999", "/datasets/type/unknown", "/discover/category/unknown"]) {
    const response = await fetch(new URL(route, origin))
    assert.equal(response.status, 404, route)
  }
})

test("public navigation works and anonymous requests cannot use AI search", async () => {
  for (const route of ["/", "/help", "/documentation", "/auth/signin"]) await page(route)
  const response = await fetch(new URL("/api/ai-search", origin), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  })
  assert.equal(response.status, 401)
  const admin = await fetch(new URL("/admin", origin), { redirect: "manual" })
  assert.equal(new URL(admin.headers.get("location"), origin).pathname, "/unauthorized")
})
