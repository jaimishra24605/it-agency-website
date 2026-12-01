import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import AboutPage from '@/pages/AboutPage'
import BlogArticlePage from '@/pages/BlogArticlePage'
import BlogPage from '@/pages/BlogPage'
import HomePage from '@/pages/HomePage'
import PricingPage from '@/pages/PricingPage'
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
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          {/* Additional routes — added in later phases */}
        </Routes>
      </RootLayout>
    </BrowserRouter>
  )
}
