import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Landing from './pages/Landing'
import CareerNavigator from './pages/CareerNavigator'
import AdmissionPredictor from './pages/AdmissionPredictor'
import ROICalculator from './pages/ROICalculator'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/navigator" element={<CareerNavigator />} />
          <Route path="/predictor" element={<AdmissionPredictor />} />
          <Route path="/roi" element={<ROICalculator />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
