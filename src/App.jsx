import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>

        <footer className="site-footer">
          <div className="container footer-inner">
            <div>© {new Date().getFullYear()} E-Shop. Demo ecommerce UI.</div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}
