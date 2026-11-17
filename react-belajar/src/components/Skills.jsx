function Skills() {
  // Data skills kita
  const daftarSkill = [
    { id: 1, nama: "HTML", level: "Nyaman (3 Project)" },
    { id: 2, nama: "CSS", level: "Nyaman (3 Project)" },
    { id: 3, nama: "JavaScript", level: "Familiar (3 Project)" },
    { id: 4, nama: "React", level: "Sedang Belajar" },
    { id: 5, nama: "Git & GitHub", level: "Familiar" },
    { id: 6, nama: "Linux", level: "Nyaman" },
  ];

  return (
    <section className="skills" id="skills">
      <div className="section-container">
        <h2><span className="accent">02.</span> Skills</h2>
        <div className="skills-grid">
          {/* Kita looping datanya */}
          {daftarSkill.map((skill) => (
            <div className="skill-card" key={skill.id}>
              <h3>{skill.nama}</h3>
              <p>{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;