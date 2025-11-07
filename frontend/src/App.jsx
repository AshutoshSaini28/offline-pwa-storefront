import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import OfflineBanner from './components/OfflineBanner'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'

export default function App() {
  return (
    <Router>
      <Navbar />
      <OfflineBanner />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  )
}
