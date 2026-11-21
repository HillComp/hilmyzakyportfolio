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
        <h2><span className="accent">07.</span> What I'm Learning</h2>
<p className="section-desc">As I'm still constantly learning, here's what I'm exploring right now.</p>

        
        <div className="learning-grid">
          <LearningCard 
  icon="REACT" 
  title="React & Framer Motion" 
  desc="Building modern interfaces with dynamic components and super smooth animations." 
/>
<LearningCard 
  icon="CSS" 
  title="Vanilla CSS & Animations" 
  desc="Writing clean, scalable styles by hand and layering in smooth motion with Framer Motion." 
/>
<LearningCard 
  icon="GOAL" 
  title="6-Month Target" 
  desc="Build 3 new React projects and start taking on freelance clients." 
/>

        </div>
      </div>
    </section>
  );
}


export default Learning;