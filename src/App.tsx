import { Routes, Route } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import LaunchPage from '@/pages/LaunchPage'
import GalaxyPage from '@/pages/GalaxyPage'
import NavBar from '@/components/NavBar'

export default function App() {
  return (
    <div className="min-h-screen relative">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/launch" element={<LaunchPage />} />
        <Route path="/galaxy" element={<GalaxyPage />} />
      </Routes>
    </div>
  )
}