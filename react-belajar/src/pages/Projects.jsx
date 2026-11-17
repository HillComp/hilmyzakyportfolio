import { useState } from 'react'; // Import useState
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { dataProject } from '../data/projects'; // Import dari file baru

function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  // LOGIKA FILTERING & SEARCHING
  const filteredProjects = dataProject.filter((project) => {
    // 1. Cek apakah judul sesuai sama yang dicari
    const matchSearch = project.judul.toLowerCase().includes(searchTerm.toLowerCase());
    // 2. Cek apakah kategorinya sesuai
    const matchFilter = filter === "all" || project.category === filter;
    
    // Tampilin kalau dua-duanya cocok
    return matchSearch && matchFilter;
  });

  return (
    <section className="projects" style={{ minHeight: '100vh', paddingTop: '120px' }}>
      <div className="section-container">
        
        <div className="text-reveal-wrapper">
          <motion.h2
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="accent">03.</span> Project Terpilih
          </motion.h2>
        </div>
        <p className="section-desc">Beberapa project yang udah gua kerjain sejauh ini.</p>
        
        {/* UI SEARCH & FILTER */}
        <div className="project-controls">
          <input 
            type="text" 
            placeholder="Cari project..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} // Update state tiap ngetik
          />
          
          <div className="filter-buttons">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>Semua</button>
            <button className={filter === "frontend" ? "active" : ""} onClick={() => setFilter("frontend")}>Frontend</button>
            <button className={filter === "react" ? "active" : ""} onClick={() => setFilter("react")}>React</button>
          </div>
        </div>

        {/* GRID PROJECT */}
        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                judul={project.judul} 
                deskripsi={project.deskripsi} 
                linkLive={project.linkLive} 
                linkGithub={project.linkGithub} 
                gambar={project.gambar} 
              />
            ))
          ) : (
            // Kalau projectnya gak ada (search gak ketemu)
            <p style={{ color: 'var(--text-muted)', gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
              Project gak ditemukan. Coba kata kunci lain.
            </p>
          )}
        </div>

      </div>
    </section>
  );
}

export default Projects;