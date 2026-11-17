function Journey() {
  // Kumpulan data perjalanan lo
  const dataJourney = [
    {
      id: 1,
      tanggal: "2026 - Sekarang",
      judul: "Membangun Website Portfolio",
      deskripsi: "Membuat website pribadi, belajar Git, GitHub, dan deploy ke Netlify. Sekarang lagi belajar React!"
    },
    {
      id: 2,
      tanggal: "2026",
      judul: "Beralih ke Linux & Open Source",
      deskripsi: "Meninggalkan Windows dan mulai menggunakan Linux Mint sebagai sistem operasi utama untuk belajar coding."
    },
    {
      id: 3,
      tanggal: "2026",
      judul: "Proyek Pertama: Dapur Co & Kopi Nusantara",
      deskripsi: "Membuat landing page restoran dan coffee shop. Belajar membuat slider interaktif dan desain responsif."
    },
    {
      id: 4,
      tanggal: "2025/2026",
      judul: "Awal Mula Belajar",
      deskripsi: "Mulai penasaran dengan cara kerja website. Menulis baris kode HTML dan CSS pertama, dan jatuh cinta pada web development."
    }
  ];

  return (
    <section className="journey" id="journey">
      <div className="section-container">
        <h2><span className="accent">05.</span> My Journey</h2>
        <p className="section-desc">Langkah kecil yang gua ambil setiap harinya.</p>
        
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