import { NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth-options"
import { products } from "@/lib/products"
import { datasets } from "@/lib/datasets"

const allItems = [
  ...products.map(({ id, title, description, tags, keywords, image }) => ({
    id, title, description, tags, keywords, image, type: "product", link: `/discover/product/${id}`,
  })),
  ...datasets.map(({ id, title, typeLabel, size, image }) => ({
    id, title, description: `${typeLabel} · ${size}`, tags: [typeLabel], keywords: [typeLabel],
    image, type: "dataset", link: `/datasets/${id}`,
  })),
]

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { query } = await request.json()

    if (typeof query !== "string" || !query.trim()) {
      return NextResponse.json({ error: "Invalid query" }, { status: 400 })
    }

    // Use AI to analyze the query and find relevant results
    const { text: aiAnalysis } = await generateText({
      model: openai("gpt-4o"),
      prompt: `
        You are an AI assistant for a university data platform. 
        The user has searched for: "${query}"
        
        Based on this search query, provide a brief, helpful response about what data products or datasets might be relevant.
        Keep your response under 150 words and focus on being helpful.
        
        Available data products and datasets:
        ${JSON.stringify(allItems)}
      `,
    })

    // Simple keyword matching for demo purposes
    // In a real implementation, you would use vector search or more sophisticated matching
    const queryTerms = query.trim().toLowerCase().split(/\s+/)

    const results = allItems
      .map((item) => {
        const keywordMatches = (item.keywords || []).filter((keyword) =>
          queryTerms.some((term) => keyword.toLowerCase().includes(term)),
        ).length

        const titleMatches = queryTerms.filter((term) => item.title.toLowerCase().includes(term)).length * 2 // Title matches are weighted more heavily

        const descriptionMatches = queryTerms.filter((term) => item.description.toLowerCase().includes(term)).length

        const score = keywordMatches + titleMatches + descriptionMatches

        return { item, score }
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(({ item }) => item)

    return NextResponse.json({
      aiResponse: aiAnalysis,
      results,
    })
  } catch (error) {
    console.error("AI search error:", error)
    return NextResponse.json({ error: "Failed to process search" }, { status: 500 })
  }
}
