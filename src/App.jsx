import { useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Header from './components/Header'
import Hero from './components/Hero'
import ChaosPain from './components/ChaosPain'
import Transformation from './components/Transformation'
import JourneySteps from './components/JourneySteps'
import ControlPanel from './components/ControlPanel'
import Roadmap from './components/Roadmap'
import Security from './components/Security'
import Footer from './components/Footer'
import ChatDemo from './components/ChatDemo'

function App() {
  const [lang, setLang] = useState('es')
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <div className={`min-h-screen bg-botica-light ${isLoading ? 'overflow-hidden' : ''}`}>
        <Header lang={lang} setLang={setLang} />
        <main>
          <Hero lang={lang} isLoading={isLoading} />
          <ChaosPain lang={lang} />
          <Transformation lang={lang} />
          <JourneySteps lang={lang} />
          <ControlPanel lang={lang} />
          <Roadmap lang={lang} />
          <Security lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>

      {/* Chat Demo Widget - appears after loading */}
      {!isLoading && <ChatDemo lang={lang} />}
    </>
  )
}

export default App
