import { useState, useEffect } from 'react'
import LandingPage from './components/LandingPage'
import EmailGate from './components/EmailGate'
import EbookViewer from './components/EbookViewer'
import ShareModal from './components/ShareModal'

type View = 'landing' | 'email-gate' | 'reader'

function App() {
  const [view, setView] = useState<View>('landing')
  const [showShareModal, setShowShareModal] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  useEffect(() => {
    const savedEmail = localStorage.getItem('userEmail')
    if (savedEmail) {
      setUserEmail(savedEmail)
    }
  }, [])

  const handleReadNow = () => {
    if (userEmail) {
      setView('reader')
    } else {
      setView('email-gate')
    }
  }

  const handleEmailSubmit = (email: string) => {
    setUserEmail(email)
    localStorage.setItem('userEmail', email)
    setView('reader')
  }

  const handleSkipEmail = () => {
    setView('reader')
  }

  const handleCloseReader = () => {
    setView('landing')
  }

  const handleShare = () => {
    setShowShareModal(true)
  }

  const handleDownloadPDF = () => {
    if (userEmail) {
      setView('reader')
    } else {
      setView('email-gate')
    }
  }

  return (
    <>
      {view === 'landing' && (
        <LandingPage
          onReadNow={handleReadNow}
          onGetStarted={handleDownloadPDF}
        />
      )}

      {view === 'email-gate' && (
        <EmailGate
          onSubmit={handleEmailSubmit}
          onSkip={handleSkipEmail}
        />
      )}

      {view === 'reader' && (
        <EbookViewer
          onClose={handleCloseReader}
          onShare={handleShare}
        />
      )}

      {showShareModal && (
        <ShareModal onClose={() => setShowShareModal(false)} />
      )}
    </>
  )
}

export default App
