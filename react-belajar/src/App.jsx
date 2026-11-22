import { useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader';
import './App.css';

import Home from './pages/Home';

const Projects = lazy(() => import('./pages/Projects'));
const Journey = lazy(() => import('./pages/Journey'));
const Contact = lazy(() => import('./pages/Contact'));
const HabitTracker = lazy(() => import('./pages/HabitTracker'));
const NotFound = lazy(() => import('./pages/NotFound'));

function App() {
  const location = useLocation(); 
  
  // Preloader cuma tampil sekali per sesi (kunjungan pertama tab ini)
  const [isLoading, setIsLoading] = useState(() => {
    return !sessionStorage.getItem('preloader-seen');
  });

  const finishLoading = () => {
    sessionStorage.setItem('preloader-seen', 'true');
    setIsLoading(false);
  };

useEffect(() => {
    window.scrollTo(0, 0);
    // Objek buat nyimpen judul tiap halaman
    const pageTitles = {
      "/": "Hilmy Zaky | Student Developer",
      "/projects": "Projects | Hilmy Zaky",
      "/journey": "Journey | Hilmy Zaky",
      "/contact": "Contact | Hilmy Zaky"
    };

    // Ganti judul tab browser sesuai URL saat ini
    document.title = pageTitles[location.pathname] || "Hilmy Zaky";
  }, [location.pathname]);
  // -------------------------

  return (
    <>
      {/* Kalau isLoading true, tampilin Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && <Preloader finishLoading={finishLoading} />}
      </AnimatePresence>

      {/* Website utama cuma muncul kalau loading udah selesai */}
      {!isLoading && (
        <>
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/journey" element={<Journey />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/playground" element={<HabitTracker />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </>
  );
}

export default App;