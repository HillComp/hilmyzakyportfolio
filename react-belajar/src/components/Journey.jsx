function Journey() {
  // Kumpulan data perjalanan lo
  const dataJourney = [
  { id: 1, tanggal: "2026 - Present", judul: "Building Portfolio", deskripsi: "Building my personal website, learning Git, GitHub, and deploying to Netlify. Currently mastering React!" },
  { id: 2, tanggal: "2026", judul: "Switched to Linux & Open Source", deskripsi: "Left Windows and started using Linux Mint as my primary OS for coding and exploring developer tools." },
  { id: 3, tanggal: "2026", judul: "First Projects: Dapur Co & Kopi Nusantara", deskripsi: "Created a restaurant landing page and a coffee shop site. Learned to build interactive sliders and responsive designs." },
  { id: 4, tanggal: "2025/2026", judul: "The Beginning", deskripsi: "Got curious about how websites work. Wrote my first lines of HTML and CSS, and fell in love with web development." }
];

  return (
    <section className="journey" id="journey">
      <div className="section-container">
        <h2><span className="accent">07.</span> My Journey</h2>
<p className="section-desc">Small steps I take every day.</p>
        
        <div className="timeline">
          {/* Looping data journey di sini */}
          {dataJourney.map((item) => (
            <div className="timeline-item" key={item.id}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">{item.tanggal}</span>
                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;