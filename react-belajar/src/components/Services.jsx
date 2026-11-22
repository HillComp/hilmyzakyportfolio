import { Link } from 'react-router-dom';

function Services() {
 const servicesList = [
  {
    number: "01",
    title: "Frontend Web Development",
    desc: "React sites built from scratch — real routing, smooth animation, and layouts that don't fall apart when the content changes.",
    price: "Starting from $35" // 500rb Rupiah kira-kira $35
  },
  {
    number: "02",
    title: "Responsive Design",
    desc: "Your site, checked on phone, tablet, and desktop — not just 'it scales'. I fix the breakpoints, spacing, and touch targets so it actually feels right on a small screen.",
    price: "Starting from $15" // 200rb Rupiah
  },
  {
    number: "03",
    title: "Bug Fixing & Revamp",
    desc: "Broken layout, dead links, a site that looks like 2015? Send me the URL. I'll diagnose what's wrong, fix the code, and show you exactly what changed.",
    price: "Starting from $10" // 150rb Rupiah
  }
];

  return (
    <section className="services" id="services">
      <div className="section-container">
        <h2><span className="accent">04.</span> What I Can Do For You</h2>
        <p className="section-desc">Three ways I can help — pick the one that fits, or tell me what you actually need.</p>
        
        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-number">{service.number}</div> {/* GANTI EMOJI JADI ANGKA */}
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-price">{service.price}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
            Final quote depends on scope — message me to discuss.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Have a Project? Let's Discuss!
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;