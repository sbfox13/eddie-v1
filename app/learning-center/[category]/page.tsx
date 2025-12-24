"use client"

import { AppShell } from "@/components/app-shell"
import { getArticlesByCategory, getCategoryBySlug } from "@/lib/learning-center-data"
import { ArrowLeft, ChevronRight, Clock } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"

export default function CategoryListPage() {
  const params = useParams()
  const router = useRouter()
  const categorySlug = params.category as string

  const category = getCategoryBySlug(categorySlug)
  const articles = getArticlesByCategory(categorySlug)

  if (!category) {
    return (
      <AppShell>
        <div className="px-4 py-4">
          <p className="text-muted-foreground">Category not found.</p>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="px-4 py-4">
        {/* Back Button */}
        <button
          onClick={() => router.push("/learning-center")}
          className="flex items-center gap-1 text-eddie-ocean mb-4 min-h-[44px]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Learning Center</span>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="font-heading text-2xl text-eddie-graphite mb-1">{category.title}</h1>
          <p className="text-sm text-muted-foreground">{category.description}</p>
        </div>

        {/* Article List */}
        <div className="bg-card rounded-xl shadow-sm border border-border/50 overflow-hidden">
          {articles.map((article, index) => (
            <Link
              key={article.id}
              href={`/learning-center/${categorySlug}/${article.id}`}
              className={`flex items-center gap-3 p-4 active:bg-muted/50 transition-colors ${
                index !== articles.length - 1 ? "border-b border-border/50" : ""
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-eddie-graphite text-sm">{article.title}</h3>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full shrink-0">
                    <Clock className="w-3 h-3" />
                    {article.estimated_minutes} min
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">{article.short_description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
