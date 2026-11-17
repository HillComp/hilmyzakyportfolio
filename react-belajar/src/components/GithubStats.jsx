import { useState, useEffect, useRef } from 'react';

function GithubStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // State untuk animasi angka
  const [repoCount, setRepoCount] = useState(0);
  const [followerCount, setFollowerCount] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    fetch('https://api.github.com/users/HillComp')
      .then(response => response.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  // Fungsi animasi counter
  useEffect(() => {
    if (!stats) return;

    const animateValue = (start, end, duration, setter) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setter(Math.floor(progress * (end - start) + start));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    // Panggil animasi pas section-nya kelihatan
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateValue(0, stats.public_repos, 1500, setRepoCount);
        animateValue(0, stats.followers, 1500, setFollowerCount);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, [stats]);

  if (loading) return <p style={{ textAlign: 'center', color: 'var(--accent)', padding: '100px 0' }}>Menarik data dari GitHub...</p>;
  if (!stats) return null;

  // ... kode sebelumnya ...

  return (
    <section className="github-section" ref={sectionRef}>
      {/* HAPUS 'text-center' DARI SINI */}
      <div className="section-container">
        
        {/* Judul jadi rata kiri otomatis */}
        <h2><span className="accent">03.</span> GitHub Activity</h2>
        <p className="section-desc">Data live langsung dari server GitHub.</p>
        
        {/* Grid statistik tetap ke tengah */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{repoCount}</h3>
            <p>Public Repos</p>
          </div>
          <div className="stat-card">
            <h3>{followerCount}</h3>
            <p>Followers</p>
          </div>
          <div className="stat-card">
            <h3>{stats.following}</h3>
            <p>Following</p>
          </div>
        </div>
        
        {/* Bungkus tombol biar tetep ke tengah */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
          <a href={stats.html_url} target="_blank" rel="noreferrer" className="btn btn-secondary">
            Kunjungi Profil GitHub Gua
          </a>
        </div>

      </div>
    </section>
  );
}

export default GithubStats;