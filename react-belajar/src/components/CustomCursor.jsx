import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  // Cuma munculin kursor custom di layar desktop (bukan HP)
  if (window.innerWidth < 768) return null;

  return (
    <motion.div
      className="custom-cursor"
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