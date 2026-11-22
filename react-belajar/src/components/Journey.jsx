function Journey() {
  // Kumpulan data perjalanan lo
  const dataJourney = [
  { id: 1, tanggal: "2026 - Present", judul: "Building Portfolio", deskripsi: "Rebuilding this site in React and Framer Motion — every animation, every route, every small fix made on purpose. Learning Git the real way: branches, commits, and surviving my first merge conflict." },
  { id: 2, tanggal: "2026", judul: "Switched to Linux & Open Source", deskripsi: "Went all-in on Linux Mint as my daily OS. Learned the terminal out of pure necessity — and honestly, never looked back." },
  { id: 3, tanggal: "2026", judul: "First Projects: Dapur Co & Kopi Nusantara", deskripsi: "Shipped my first real projects: Dapur Co and Kopi Nusantara, a restaurant and a coffee shop landing page. Sliders, responsive layouts, and a client who wanted 'just one small change' — all worth it." },
  { id: 4, tanggal: "2025", judul: "The Beginning", deskripsi: "Opened the browser dev tools for the first time, saw that the internet is just files, and wrote my first HTML page. Broke it immediately. Fixed it. That was the moment I knew this is what I want to do." }
];

  return (
    <section className="journey" id="journey">
      <div className="section-container">
        <h2><span className="accent">07.</span> My Journey</h2>
<p className="section-desc">Every step, in order — and I'm just getting started.</p>
        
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