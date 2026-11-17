function Services() {
  const servicesList = [
    {
      icon: "💻",
      title: "Frontend Web Dev",
      desc: "Pembuatan website modern menggunakan React.js, lengkap dengan animasi interaktif dan performa super cepat.",
      price: "Mulai dari Rp 500rb"
    },
    {
      icon: "📱",
      title: "Responsive Design",
      desc: "Memastikan website kamu terlihat sempurna dan rapi, baik saat dibuka di HP, tablet, maupun laptop.",
      price: "Mulai dari Rp 200rb"
    },
    {
      icon: "🛠️",
      title: "Bug Fixing & Revamp",
      desc: "Website kamu error, berantakan, atau ketinggalan zaman? Gua siap benerin kodenya dan bikin tampilannya fresh kembali.",
      price: "Mulai dari Rp 150rb"
    }
  ];

  return (
    <section className="services" id="services">
      <div className="section-container">
        <h2><span className="accent">04.</span> What I Can Do For You</h2>
        <p className="section-desc">Butuh website buat bisnis atau project kamu? Gua siap bantu.</p>
        
        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-price">{service.price}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <a href="/contact" className="btn btn-primary">
            Punya Project? Mari Diskusi!
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;