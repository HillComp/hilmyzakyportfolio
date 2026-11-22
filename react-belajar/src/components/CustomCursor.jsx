import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const updateIsDesktop = () => setIsDesktop(window.innerWidth >= 768);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('resize', updateIsDesktop);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('resize', updateIsDesktop);
    };
  }, []);

  // Cuma munculin kursor custom di layar desktop (bukan HP)
  if (!isDesktop) return null;

  return (
    <motion.div
      className="custom-cursor"
      aria-hidden="true"
      animate={{
        x: mousePosition.x - 16, // 16 itu setengah dari lebar kursor (32px)
        y: mousePosition.y - 16,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    />
  );
}

export default CustomCursor;