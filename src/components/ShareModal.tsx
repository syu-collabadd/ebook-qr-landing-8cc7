import { useState } from 'react'
import { X, Twitter, Facebook, Linkedin, MessageCircle, Link2, Check } from 'lucide-react'

interface ShareModalProps {
  onClose: () => void
}

export default function ShareModal({ onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false)

  const shareUrl = window.location.href
  const shareText = "Check out this free business growth guide! Transform your business in 30 days 🚀"

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    window.open(url, '_blank', 'width=550,height=420')
  }

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    window.open(url, '_blank', 'width=550,height=420')
  }

  const shareOnLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    window.open(url, '_blank', 'width=550,height=420')
  }

  const shareOnWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`
    window.open(url, '_blank')
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h3 className="text-xl font-bold text-slate-900">Share this guide</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Share options */}
        <div className="p-6">
          <div className="grid grid-cols-4 gap-4 mb-6">
            <button
              onClick={shareOnTwitter}
              className="flex flex-col items-center gap-2 p-4 hover:bg-slate-50 rounded-xl transition-colors min-h-[80px]"
            >
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
                <Twitter className="w-6 h-6 text-sky-600" />
              </div>
              <span className="text-xs font-medium text-slate-700">Twitter</span>
            </button>

            <button
              onClick={shareOnFacebook}
              className="flex flex-col items-center gap-2 p-4 hover:bg-slate-50 rounded-xl transition-colors min-h-[80px]"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Facebook className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs font-medium text-slate-700">Facebook</span>
            </button>

            <button
              onClick={shareOnLinkedIn}
              className="flex flex-col items-center gap-2 p-4 hover:bg-slate-50 rounded-xl transition-colors min-h-[80px]"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Linkedin className="w-6 h-6 text-blue-700" />
              </div>
              <span className="text-xs font-medium text-slate-700">LinkedIn</span>
            </button>

            <button
              onClick={shareOnWhatsApp}
              className="flex flex-col items-center gap-2 p-4 hover:bg-slate-50 rounded-xl transition-colors min-h-[80px]"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs font-medium text-slate-700">WhatsApp</span>
            </button>
          </div>

          {/* Copy link */}
          <div className="bg-slate-50 rounded-xl p-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Or copy link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 min-h-[48px]"
              />
              <button
                onClick={copyLink}
                className={`px-4 py-3 rounded-lg font-medium transition-all min-h-[48px] min-w-[48px] flex items-center justify-center ${
                  copied
                    ? 'bg-green-500 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {copied ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Link2 className="w-5 h-5" />
                )}
              </button>
            </div>
            {copied && (
              <p className="text-sm text-green-600 mt-2 font-medium">
                Link copied to clipboard!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
