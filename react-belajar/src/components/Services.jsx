import { Link } from 'react-router-dom';

function Services() {
 const servicesList = [
  {
    number: "01",
    title: "Frontend Web Development",
    desc: "Building modern, responsive websites using React.js, complete with interactive animations and blazing-fast performance.",
    price: "Starting from $35" // 500rb Rupiah kira-kira $35
  },
  {
    number: "02",
    title: "Responsive Design",
    desc: "Ensuring your website looks flawless and perfectly adapted across all devices, from mobile phones to desktop monitors.",
    price: "Starting from $15" // 200rb Rupiah
  },
  {
    number: "03",
    title: "Bug Fixing & Revamp",
    desc: "Is your website broken, messy, or outdated? I can fix your code and give it a fresh, modern look.",
    price: "Starting from $10" // 150rb Rupiah
  }
];

  return (
    <section className="services" id="services">
      <div className="section-container">
        <h2><span className="accent">04.</span> What I Can Do For You</h2>
        <p className="section-desc">Need a website for your business or project? I'm here to help.</p>
        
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
          <Link to="/contact" className="btn btn-primary">
            Have a Project? Let's Discuss!
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;