import { MotionConfig } from 'motion/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import MenuExplorer from './components/MenuExplorer.jsx'
import ItemSheet from './components/ItemSheet.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import OrderDrawer from './components/OrderDrawer.jsx'
import { Footer, InfoSection } from './components/InfoSection.jsx'
import { Announcer, Flights, MobileTabBar, ScrollProgress } from './components/Overlays.jsx'
import { MenuProvider } from './state/MenuProvider.jsx'
import { OrderProvider } from './state/OrderProvider.jsx'
import { useMenu } from './state/contexts.js'
import { UiProvider } from './state/UiProvider.jsx'
import './App.css'

// Ticker of featured dish names (combos skipped: "Combo for 5" reads oddly in a ticker).
function Marquee() {
  const { derived, getItem } = useMenu()
  const names = [...new Set(derived.featuredIds.map(getItem).filter((i) => i && !i.serves).map((i) => i.name))]
  if (!names.length) return <div className="marquee marquee--empty" aria-hidden="true" />
  const row = names.flatMap((w) => [w, '✦'])
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <span key={copy} className="marquee__copy">
            {row.map((w, i) => (
              <span key={i} className={w === '✦' ? 'marquee__star' : ''}>
                {w}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MenuProvider>
        <OrderProvider>
          <UiProvider>
            <a className="skip" href="#menu">
              Skip to menu
            </a>
            <ScrollProgress />
            <Header />
            <main id="top">
              <Hero />
              <Marquee />
              <MenuExplorer />
              <InfoSection />
            </main>
            <Footer />

            <MobileTabBar />
            <ItemSheet />
            <CommandPalette />
            <OrderDrawer />
            <Flights />
            <Announcer />
          </UiProvider>
        </OrderProvider>
      </MenuProvider>
    </MotionConfig>
  )
}
