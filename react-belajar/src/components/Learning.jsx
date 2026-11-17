import { useState, useRef } from 'react';

function LearningCard({ icon, title, desc }) {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    // Ngitung posisi mouse relatif ke card
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className="learning-card-wrapper"
    >
      {/* Efek Senter/Glow yang ngikutin mouse */}
      <div
        className="mouse-glow"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(6, 182, 212, 0.15), transparent 40%)`,
        }}
      />
      
      {/* Konten Card */}
      <div className="learning-card-content">
        <span className="icon">{icon}</span>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function Learning() {
  return (
    <section className="learning" id="learning">
      <div className="section-container">
        <h2><span className="accent">05.</span> Yang Sedang Dipelajari</h2>
        <p className="section-desc">Karena gua masih terus belajar, ini yang lagi gua eksplor.</p>
        
        <div className="learning-grid">
          <LearningCard 
            icon="⚛️" 
            title="React & Framer Motion" 
            desc="Membangun antarmuka modern dengan komponen dinamis dan animasi super mulus." 
          />
          <LearningCard 
            icon="🎨" 
            title="Tailwind CSS" 
            desc="Styling framework masa kini yang bikin proses desain jadi 10x lebih cepat." 
          />
          <LearningCard 
            icon="🎯" 
            title="Target 6 Bulan" 
            desc="Bikin 3 project baru pakai React dan mulai ngerjain freelance." 
          />
        </div>
      </div>
    </section>
  );
}

export default Learning;