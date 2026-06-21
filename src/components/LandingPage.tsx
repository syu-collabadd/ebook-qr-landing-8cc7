import { BookOpen, Share2, Download, Sparkles, TrendingUp, Users } from 'lucide-react'

interface LandingPageProps {
  onReadNow: () => void
  onGetStarted: () => void
}

export default function LandingPage({ onReadNow, onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.2),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,197,253,0.15),transparent_50%)]" />

        <div className="relative max-w-4xl mx-auto px-6 py-16 sm:py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-400/20 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">Free Download - Limited Time</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Transform Your Business
              <br />
              <span className="text-blue-400">in 30 Days</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Download our comprehensive guide and discover proven strategies used by successful entrepreneurs to scale their businesses faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={onReadNow}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 min-h-[56px]"
              >
                Read Now
              </button>
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-lg font-semibold rounded-xl border border-white/20 transition-all backdrop-blur-sm min-h-[56px]"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              What You'll Learn
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to accelerate your growth and build a thriving business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Scale Faster</h3>
              <p className="text-slate-600 leading-relaxed">
                Learn the exact frameworks top companies use to grow revenue 10x without burning out your team.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Build Your Team</h3>
              <p className="text-slate-600 leading-relaxed">
                Attract and retain top talent with proven hiring strategies and culture-building techniques.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Optimize Operations</h3>
              <p className="text-slate-600 leading-relaxed">
                Streamline your processes and eliminate bottlenecks to increase efficiency by up to 40%.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="bg-slate-50 py-12 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-slate-500 mb-4">TRUSTED BY ENTREPRENEURS AT</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <span className="text-xl font-bold text-slate-700">TechCorp</span>
            <span className="text-xl font-bold text-slate-700">GrowthLabs</span>
            <span className="text-xl font-bold text-slate-700">Innovate Inc</span>
            <span className="text-xl font-bold text-slate-700">BuildFast</span>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Join thousands of entrepreneurs who've already downloaded this guide.
          </p>
          <button
            onClick={onReadNow}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 min-h-[56px]"
          >
            Get Your Free Copy
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm">
          <p>© 2026 Business Growth Guide. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
