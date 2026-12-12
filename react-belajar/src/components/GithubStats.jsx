import { useState, useEffect, useRef } from 'react';

// Data cadangan kalau API GitHub kena limit
const FALLBACK_STATS = {
  public_repos: 4, // Sesuaikan dengan jumlah repo lo saat ini (kopi, dapur, portfolio lama, portfolio baru)
  followers: 0,
  following: 1,
  html_url: 'https://github.com/HillComp'
};

function GithubStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const [repoCount, setRepoCount] = useState(0);
  const [followerCount, setFollowerCount] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    fetch('https://api.github.com/users/HillComp')
      .then(response => {
        if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
        return response.json();
      })
      .then(data => {
        // Kalau API sukses tapi datanya aneh (0 repo), pakai fallback
        setStats(data.public_repos > 0 ? data : FALLBACK_STATS);
        setLoading(false);
      })
      .catch(error => {
        console.error("GitHub API Error, using fallback:", error);
        // Kalau API gagal total, pakai fallback
        setStats(FALLBACK_STATS);
        setLoading(false);
      });
  }, []);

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

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateValue(0, stats.public_repos || 0, 1500, setRepoCount);
        animateValue(0, stats.followers || 0, 1500, setFollowerCount);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, [stats]);

  if (loading) return <p style={{ textAlign: 'center', color: 'var(--accent)', padding: '100px 0' }}>Fetching data from GitHub...</p>;
  
  // Karena kita udah punya fallback, error state nggak akan pernah kepanggil
  if (!stats) return null;

  return (
    <section className="github-section" ref={sectionRef}>
      <div className="section-container">
        
        <h2><span className="accent">03.</span> GitHub Activity</h2>
        <p className="section-desc">Live data directly from my GitHub profile.</p>
        
        <div className="stats-strip">
          <div className="stat-item">
            <h3>{repoCount}</h3>
            <p>Public Repos</p>
          </div>
          <div className="stat-item">
            <h3>{followerCount}</h3>
            <p>Followers</p>
          </div>
          <div className="stat-item">
            <h3>{stats.following}</h3>
            <p>Following</p>
          </div>
        </div>

        <div className="github-cta">
          <a href={stats.html_url} target="_blank" rel="noreferrer" className="btn btn-secondary">
            Visit My GitHub Profile
          </a>
        </div>

      </div>
    </section>
  );
}

export default GithubStats;
