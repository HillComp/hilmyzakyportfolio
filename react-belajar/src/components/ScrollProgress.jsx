import { motion, useScroll, useSpring } from 'framer-motion';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Biar gerakannya mulus (spring)
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="progress-bar"
      aria-hidden="true"
      style={{ scaleX }} // Ngikutin persentase scroll
    />
  );
}

export default ScrollProgress;