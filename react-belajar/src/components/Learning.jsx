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
        <h2><span className="accent">05.</span> What I'm Learning</h2>
<p className="section-desc">What I'm working on right now — in public, warts and all.</p>

        
        <div className="learning-grid">
          <LearningCard 
  icon="REACT" 
  title="React & Framer Motion" 
  desc="Building this portfolio route by route — state, routing, and animation I can actually explain, not just copy-paste." 
/>
<LearningCard 
  icon="CSS" 
  title="Vanilla CSS & Animations" 
  desc="Layouts and motion by hand. No framework between me and the browser — if something looks off, I know exactly which line to fix." 
/>
<LearningCard 
  icon="GOAL" 
  title="6-Month Target" 
  desc="Ship three more React projects and start taking on freelance clients. No deadline drama — just steady progress I can point to." 
/>

        </div>
      </div>
    </section>
  );
}


export default Learning;