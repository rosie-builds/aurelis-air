import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Search from './pages/Search'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import Manage from './pages/Manage'
import CheckIn from './pages/CheckIn'
import Destinations from './pages/Destinations'
import DestinationCountry from './pages/DestinationCountry'
import RouteMap from './pages/RouteMap'
import Baggage from './pages/Baggage'
import Loyalty from './pages/Loyalty'
import Onboard from './pages/Onboard'
import Fleet from './pages/Fleet'
import Help from './pages/Help'
import Status from './pages/Status'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/confirmation/:ref" element={<Confirmation />} />
              <Route path="/manage" element={<Manage />} />
              <Route path="/check-in/:ref" element={<CheckIn />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:slug" element={<DestinationCountry />} />
              <Route path="/route-map" element={<RouteMap />} />
              <Route path="/baggage" element={<Baggage />} />
              <Route path="/loyalty" element={<Loyalty />} />
              <Route path="/onboard" element={<Onboard />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/help" element={<Help />} />
              <Route path="/status" element={<Status />} />
              <Route path="/legal" element={<Legal />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
