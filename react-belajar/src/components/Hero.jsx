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
          Hello, I'm Hilmy Zaky
        </motion.p>

<motion.h1 variants={itemVariants}>
  Student<br />Developer.
</motion.h1>

<motion.p variants={itemVariants} className="tagline">
  Building websites from scratch.<br />Every project is a step forward.
</motion.p>
        
        <motion.div variants={itemVariants} className="hero-buttons">
          <MagneticButton href="/projects" className="btn btn-primary">
            View Projects
          </MagneticButton>
          
          <MagneticButton href="/contact" className="btn btn-secondary">
            Contact Me
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div className="hero-meta" variants={itemVariants}>
        <div className="meta-item meta-available">
          <span className="meta-dot" aria-hidden="true"></span>
          <span className="meta-label">Available for freelance</span>
        </div>
        <div className="meta-item">
          <span className="meta-label-muted">Based in</span>
          <span className="meta-value">Indonesia</span>
        </div>
        <div className="meta-item">
          <span className="meta-label-muted">Currently</span>
          <span className="meta-value">Building this portfolio</span>
        </div>
        <div className="meta-item">
          <span className="meta-label-muted">Focus</span>
          <span className="meta-value">React · Framer Motion</span>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default Hero;