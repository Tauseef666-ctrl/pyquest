import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Splash } from './screens/Splash'
import { Home } from './screens/Home'
import { Chapters } from './screens/Chapters'
import { ChapterDetail } from './screens/ChapterDetail'
import { Practice } from './screens/Practice'
import { Boss } from './screens/Boss'
import { Profile } from './screens/Profile'
import { Settings } from './screens/Settings'
import { SkillTreeMapScreen } from './screens/SkillTreeMapScreen'
import BottomNav from './components/BottomNav'
import { useAppStore } from './store/appStore'
import { themes } from './data/themes'

export default function App() {
  const location = useLocation()
  const hideNav = location.pathname === '/splash' || location.pathname === '/'
  const activeTheme = useAppStore(s => s.settings.activeTheme)
  const loadProgress = useAppStore(s => s.loadProgress)

  useEffect(() => { loadProgress() }, [loadProgress])

  useEffect(() => {
    const theme = themes[activeTheme] || themes.default
    const root = document.documentElement
    root.style.setProperty('--accent-green', theme.accent)
    root.style.setProperty('--accent-cyan', theme.cyan)
    root.style.setProperty('--bg-primary', theme.bg)
    root.style.setProperty('--accent-green-dim', theme.accent + '33')
    root.style.setProperty('--accent-cyan-dim', theme.cyan + '33')
    root.style.setProperty('--shadow-glow', `0 0 20px ${theme.accent}33`)
  }, [activeTheme])

  return (
    <div className="app" style={{ minHeight: '100vh' }}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Splash />} />
          <Route path="/splash" element={<Splash />} />
          <Route path="/home" element={<Home />} />
          <Route path="/chapters" element={<Chapters />} />
          <Route path="/chapter/:id" element={<ChapterDetail />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/boss" element={<Boss />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/skilltree" element={<SkillTreeMapScreen />} />
        </Routes>
      </AnimatePresence>
      {!hideNav && <BottomNav />}
    </div>
  )
}
