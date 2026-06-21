import { useState } from 'react'
import { ChevronLeft, ChevronRight, X, Share2, Download } from 'lucide-react'

interface EbookViewerProps {
  onClose: () => void
  onShare: () => void
}

const ebookPages = [
  {
    title: "Introduction",
    content: `Welcome to your journey of business transformation! In this comprehensive guide, we'll explore proven strategies that have helped thousands of entrepreneurs scale their businesses successfully.

Over the next chapters, you'll discover:
• Frameworks for sustainable growth
• Team building and culture strategies
• Operational excellence practices
• Marketing and sales optimization
• Financial management essentials

This isn't just theory—every strategy in this guide has been tested and refined by real businesses achieving real results.

Let's begin your transformation.`
  },
  {
    title: "Chapter 1: Scale Faster",
    content: `The secret to rapid growth isn't working harder—it's working smarter with proven frameworks.

The 3-Stage Growth Model:
1. Foundation (0-10 customers)
   - Perfect your core offering
   - Get initial customer feedback
   - Iterate based on real data

2. Acceleration (10-100 customers)
   - Systematize your sales process
   - Build repeatable marketing channels
   - Hire your first key team members

3. Scale (100+ customers)
   - Automate routine operations
   - Expand to new market segments
   - Build organizational infrastructure

Each stage requires different priorities. Most businesses fail by trying to scale before building a solid foundation.`
  },
  {
    title: "Chapter 2: Build Your Team",
    content: `Your team is your most valuable asset. Here's how to attract and retain top talent.

The A-Player Hiring Framework:

Define the Role
• What outcomes do you need?
• What skills are truly required?
• What can be taught vs. must-have?

Source Strategically
• Leverage your network first
• Build a compelling employer brand
• Use targeted outreach, not just job posts

Interview for Fit
• Assess problem-solving ability
• Evaluate culture alignment
• Check references thoroughly

The cost of a bad hire is 3-5x the salary. Take your time and get it right.`
  },
  {
    title: "Chapter 3: Optimize Operations",
    content: `Operational efficiency is the difference between struggling and thriving.

The 80/20 Optimization Method:

Step 1: Identify Bottlenecks
• Where do tasks get stuck?
• What requires the most manual work?
• What frustrates your team most?

Step 2: Measure Current State
• Track time spent on each process
• Calculate cost per transaction
• Document error rates

Step 3: Systematize & Automate
• Create standard operating procedures
• Implement automation where possible
• Train team on new processes

Step 4: Monitor & Iterate
• Set KPIs for each process
• Review monthly
• Continuously improve

Most businesses can eliminate 30-40% of wasted effort with basic systematization.`
  },
  {
    title: "Chapter 4: Next Steps",
    content: `Congratulations! You now have the frameworks to transform your business.

Your 30-Day Action Plan:

Week 1: Assessment
• Audit your current operations
• Identify your biggest bottleneck
• Choose one growth strategy to focus on

Week 2: Foundation
• Document your core processes
• Set up measurement systems
• Define your 90-day goals

Week 3: Implementation
• Start executing your chosen strategy
• Track metrics daily
• Adjust based on results

Week 4: Scale
• Double down on what's working
• Eliminate what isn't
• Plan your next 90 days

Remember: Transformation happens one focused step at a time. Start today.`
  },
]

export default function EbookViewer({ onClose, onShare }: EbookViewerProps) {
  const [currentPage, setCurrentPage] = useState(0)

  const nextPage = () => {
    if (currentPage < ebookPages.length - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const downloadPDF = () => {
    alert('PDF download feature - In a production app, this would trigger a PDF download')
  }

  const progress = ((currentPage + 1) / ebookPages.length) * 100

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between">
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
          aria-label="Close reader"
        >
          <X className="w-6 h-6 text-slate-300" />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onShare}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
            aria-label="Share"
          >
            <Share2 className="w-5 h-5 text-slate-300" />
          </button>
          <button
            onClick={downloadPDF}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
            aria-label="Download PDF"
          >
            <Download className="w-5 h-5 text-slate-300" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-slate-800">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-white px-6 py-8 sm:px-12 sm:py-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
            {ebookPages[currentPage].title}
          </h2>
          <div className="prose prose-lg text-slate-700 whitespace-pre-line leading-relaxed">
            {ebookPages[currentPage].content}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-slate-800 border-t border-slate-700 px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all min-h-[52px] ${
              currentPage === 0
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-white hover:bg-slate-700'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <div className="text-sm font-medium text-slate-300">
            Page {currentPage + 1} of {ebookPages.length}
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage === ebookPages.length - 1}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all min-h-[52px] ${
              currentPage === ebookPages.length - 1
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-white hover:bg-slate-700'
            }`}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
