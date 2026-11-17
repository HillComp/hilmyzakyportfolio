import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.section 
      className="hero"
      variants={containerVariants}
      initial="hidden"             
      animate="visible"            
    >
      <div className="hero-content">
        <motion.p variants={itemVariants} className="greeting">
          Halo, gua Hilmy Zaky 👋
        </motion.p>
        
        <motion.h1 variants={itemVariants}>
          Student<br />Developer.
        </motion.h1>
        
        <motion.p variants={itemVariants} className="tagline">
          Belajar bikin website dari nol.<br />Setiap project, satu langkah lebih baik.
        </motion.p>
        
        <motion.div variants={itemVariants} className="hero-buttons">
          <MagneticButton href="/projects" className="btn btn-primary">
            Lihat Project
          </MagneticButton>
          
          <MagneticButton href="/contact" className="btn btn-secondary">
            Hubungi Gua
          </MagneticButton>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Hero;