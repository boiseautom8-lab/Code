import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import PropertyDetail from './pages/PropertyDetail'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <div
      className="min-h-screen bg-[#F4EFE9]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bien/:slug" element={<PropertyDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
