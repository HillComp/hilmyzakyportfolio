import { useEffect } from 'react';
import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader'; // <-- IMPORT PRELOADER
import './App.css';

import Home from './pages/Home';
import Projects from './pages/Projects';
import Journey from './pages/Journey';
import Contact from './pages/Contact';

function App() {
  const location = useLocation(); 
  
  // State buat nentuin udah loading apa belum
  const [isLoading, setIsLoading] = useState(true);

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
        {isLoading && <Preloader finishLoading={() => setIsLoading(false)} />}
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
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/journey" element={<Journey />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </>
  );
}

export default App;