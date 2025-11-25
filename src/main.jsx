
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from '../src/pages/landingpage/LandingPage'
import AnnouncementPage from '../src/pages/announcement/AnnoucementPage'
import MobileApp from '../src/pages/mobileapp/Mobileapp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/announcements" element={<AnnouncementPage />} />
        <Route path="/mobile-app" element={<MobileApp />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)