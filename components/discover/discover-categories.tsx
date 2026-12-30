import { Database, BarChart2, PieChart, FileText, Users, Globe, Server, Layers } from "lucide-react"
import Link from "next/link"

export const categories = [
  {
    name: "Datasets",
    featuredIds: [1, 2, 3, 4, 5, 6],
    icon: <Database className="h-6 w-6" />,
    description: "Raw and processed data collections",
    count: 245,
  },
  {
    name: "Dashboards",
    featuredIds: [1, 2, 3, 4],
    icon: <BarChart2 className="h-6 w-6" />,
    description: "Interactive visual analytics",
    count: 128,
  },
  {
    name: "Reports",
    featuredIds: [2, 4, 5, 6],
    icon: <FileText className="h-6 w-6" />,
    description: "Formatted data insights",
    count: 93,
  },
  {
    name: "Demographics",
    featuredIds: [1, 2],
    icon: <Users className="h-6 w-6" />,
    description: "Population and user statistics",
    count: 67,
  },
  {
    name: "Geospatial",
    featuredIds: [3],
    icon: <Globe className="h-6 w-6" />,
    description: "Location-based data",
    count: 52,
  },
  {
    name: "APIs",
    featuredIds: [1, 4],
    icon: <Server className="h-6 w-6" />,
    description: "Data service endpoints",
    count: 41,
  },
  {
    name: "Data Models",
    featuredIds: [2, 4],
    icon: <Layers className="h-6 w-6" />,
    description: "Structured data schemas",
    count: 38,
  },
  {
    name: "Visualizations",
    featuredIds: [1, 2, 3, 4],
    icon: <PieChart className="h-6 w-6" />,
    description: "Static data graphics",
    count: 76,
  },
]

export function DiscoverCategories() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link
            href={`/discover/category/${category.name.toLowerCase().replaceAll(" ", "-")}`}
            key={category.name}
            className="bg-white rounded-lg p-4 border border-gray-200 hover:border-contoso-blue hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="text-contoso-blue group-hover:scale-110 transition-transform">{category.icon}</div>
              <h3 className="font-medium">{category.name}</h3>
            </div>
            <p className="text-sm text-gray-600 mb-2">{category.description}</p>
            <p className="text-xs text-gray-500">{category.count} products</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
