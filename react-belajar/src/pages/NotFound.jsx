import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function NotFound() {
  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 8% 80px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '640px' }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(6rem, 20vw, 14rem)',
            fontWeight: 900,
            lineHeight: 0.85,
            color: 'var(--accent)',
            letterSpacing: '-0.04em',
            marginBottom: '16px',
          }}
        >
          404
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
            color: 'var(--text-main)',
            marginBottom: '12px',
          }}
        >
          This page doesn't exist.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
          className="section-desc"
          style={{ marginBottom: '32px' }}
        >
          Either it moved, got deleted, or never existed in the first place. Let's get you back.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
        >
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default NotFound;
