import { motion } from 'framer-motion';

function ProjectCard({ judul, deskripsi, linkLive, linkGithub, gambar, tags }) {
  return (
    <motion.div 
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -8, boxShadow: "0px 20px 40px rgba(6, 182, 212, 0.15)" }}
    >
      <div 
        className="project-image" 
        style={{ backgroundImage: `url(${gambar})` }}
        role="img"
        aria-label={`Screenshot of ${judul}`}
      ></div>
      
      <div className="project-body">
        <h3>{judul}</h3>
        <p>{deskripsi}</p>
        <div className="project-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={linkLive} target="_blank" rel="noreferrer" aria-label={`Live demo of ${judul} (opens in a new tab)`}>Live Demo ↗</a>
          <a href={linkGithub} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${judul} (opens in a new tab)`}>GitHub ↗</a>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;