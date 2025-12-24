"use client"

import type React from "react"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { getArticleById, getCategoryBySlug } from "@/lib/learning-center-data"
import { ArrowLeft, Clock, Info, ThumbsUp, ThumbsDown, CheckCircle } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const safetyNotes: Record<string, { icon: React.ReactNode; message: string }> = {
  "cpr-first-aid": {
    icon: <Info className="w-5 h-5 text-eddie-red" />,
    message: "In an emergency, call local emergency services. Use this as guidance, not a substitute for training.",
  },
  "safety-education": {
    icon: <Info className="w-5 h-5 text-eddie-ocean" />,
    message: "Always supervise children near water.",
  },
  "product-how-to": {
    icon: <Info className="w-5 h-5 text-eddie-teal" />,
    message: "Settings shown are examples. Configure for your site.",
  },
  "video-tutorials": {
    icon: <Info className="w-5 h-5 text-eddie-ocean" />,
    message: "Video content placeholder.",
  },
}

export default function ArticlePage() {
  const params = useParams()
  const router = useRouter()
  const categorySlug = params.category as string
  const articleId = params.article as string

  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const article = getArticleById(articleId)
  const category = getCategoryBySlug(categorySlug)

  if (!article || !category) {
    return (
      <AppShell>
        <div className="px-4 py-4">
          <p className="text-muted-foreground">Article not found.</p>
        </div>
      </AppShell>
    )
  }

  const safetyNote = safetyNotes[categorySlug]

  const handleSubmitFeedback = () => {
    setSubmitted(true)
  }

  return (
    <AppShell>
      <div className="px-4 py-4">
        {/* Back Button */}
        <button
          onClick={() => router.push(`/learning-center/${categorySlug}`)}
          className="flex items-center gap-1 text-eddie-ocean mb-4 min-h-[44px]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">{category.title}</span>
        </button>

        {/* Article Title */}
        <h1 className="font-heading text-2xl text-eddie-graphite mb-3">{article.title}</h1>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-muted-foreground">
          <span className="bg-muted px-2 py-1 rounded-full">{article.category}</span>
          <span className="inline-flex items-center gap-1 bg-muted px-2 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {article.estimated_minutes} min
          </span>
          <span>Last updated Dec 10, 2024</span>
        </div>

        {/* Safety Note Card */}
        {safetyNote && (
          <div
            className={`flex items-start gap-3 p-4 rounded-xl mb-6 ${
              categorySlug === "cpr-first-aid"
                ? "bg-eddie-red/10 border border-eddie-red/20"
                : "bg-eddie-ocean/10 border border-eddie-ocean/20"
            }`}
          >
            {safetyNote.icon}
            <p className="text-sm text-eddie-graphite">{safetyNote.message}</p>
          </div>
        )}

        {/* Article Body */}
        <div className="space-y-4 mb-8">
          {article.placeholder_body_sections.map((section, index) => (
            <div key={index}>
              {section.heading && <h2 className="font-heading text-lg text-eddie-graphite mb-2">{section.heading}</h2>}
              <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Feedback Module */}
        <div className="bg-card rounded-xl shadow-sm border border-border/50 p-4">
          {submitted ? (
            <div className="flex items-center gap-3 text-eddie-teal">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Thank you for your feedback!</span>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium text-eddie-graphite mb-3">Was this helpful?</p>
              <div className="flex gap-2 mb-4">
                <Button
                  variant={helpfulVote === "yes" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setHelpfulVote("yes")}
                  className={`min-h-[44px] min-w-[80px] ${
                    helpfulVote === "yes" ? "bg-eddie-teal hover:bg-eddie-teal/90 text-white" : ""
                  }`}
                >
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  Yes
                </Button>
                <Button
                  variant={helpfulVote === "no" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setHelpfulVote("no")}
                  className={`min-h-[44px] min-w-[80px] ${
                    helpfulVote === "no" ? "bg-eddie-coral hover:bg-eddie-coral/90 text-white" : ""
                  }`}
                >
                  <ThumbsDown className="w-4 h-4 mr-1" />
                  No
                </Button>
              </div>

              <Textarea
                placeholder="Tell us what was missing..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="mb-3 min-h-[80px] text-base"
              />

              <Button
                onClick={handleSubmitFeedback}
                className="w-full min-h-[44px] bg-eddie-ocean hover:bg-eddie-ocean/90 text-white"
              >
                Submit
              </Button>
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}
