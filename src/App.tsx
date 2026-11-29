import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import HomePage from '@/pages/HomePage'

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
          {/* Additional routes — added in later phases */}
        </Routes>
      </RootLayout>
    </BrowserRouter>
  )
}
