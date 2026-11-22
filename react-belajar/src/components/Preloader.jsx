import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function Preloader({ finishLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Timer buat naikin angka dari 0 ke 100
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Kasih jeda dikit pas udah 100%, baru tutup preloader
          setTimeout(finishLoading, 200);
          return 100;
        }
        // Increment lebih besar biar total ~1 detik, dan clamp biar nggak lewat 100
        return Math.min(prev + Math.floor(Math.random() * 5) + 4, 100);
      });
    }, 40); // Kecepatan loading (40ms per increment)

    return () => clearInterval(interval);
  }, [finishLoading]);

  return (
    <motion.div
      className="preloader"
      // Animasi pas layarnya kebuka (slide ke atas)
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader-content">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          HILMY ZAKY.
        </motion.h1>
        <h2>{progress}%</h2>
      </div>
    </motion.div>
  );
}

export default Preloader;