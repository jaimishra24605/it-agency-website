import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import HomePage from '@/pages/HomePage'
import ServiceDetailPage from '@/pages/ServiceDetailPage'
import ServicesPage from '@/pages/ServicesPage'

/**
 * App — Root router
 *
 * All routes are defined here.
 * Additional page routes will be added incrementally per phase.
 */
export default function App() {
  return (
    <BrowserRouter>
      <RootLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          {/* Additional routes — added in later phases */}
        </Routes>
      </RootLayout>
    </BrowserRouter>
  )
}
