import { useEffect } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { LoadingScreen } from '@/components/LoadingScreen'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { WatchOurStory } from '@/components/sections/WatchOurStory'
import { Services } from '@/components/sections/Services'
import { Gallery } from '@/components/sections/Gallery'
import { BeforeAfter } from '@/components/sections/BeforeAfter'
import { Team } from '@/components/sections/Team'
import { Testimonials } from '@/components/sections/Testimonials'
import { Booking } from '@/components/sections/Booking'
import { Contact } from '@/components/sections/Contact'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { useTheme } from '@/hooks/useTheme'

function App() {
  const { currentTheme, isDark, changeTheme, toggleDarkMode, themes } = useTheme()
  
  // Initialize smooth scrolling
  useSmoothScroll()

  // Set initial theme class on html element
  useEffect(() => {
    document.documentElement.classList.add('lenis')
  }, [])

  return (
    <>
      <LoadingScreen />
      
      <Header 
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
        currentTheme={currentTheme}
        changeTheme={changeTheme}
      />
      
      <main>
        <Hero />
        <About />
        <WatchOurStory />
        <Services />
        <BeforeAfter />
        <Gallery />
        <Team />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      
      <Footer />
    </>
  )
}

export default App
