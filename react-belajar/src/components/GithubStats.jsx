import { useState, useEffect, useRef } from 'react';

function GithubStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const [repoCount, setRepoCount] = useState(0);
  const [followerCount, setFollowerCount] = useState(0);
  const [error, setError] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    fetch('https://api.github.com/users/HillComp')
      .then(response => {
        if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
        return response.json();
      })
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error:", error);
        setError(true);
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
        animateValue(0, stats.public_repos, 1500, setRepoCount);
        animateValue(0, stats.followers, 1500, setFollowerCount);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, [stats]);

  // 1. Teks loading diubah
  if (loading) return <p style={{ textAlign: 'center', color: 'var(--accent)', padding: '100px 0' }}>Fetching data from GitHub...</p>;
  if (error || !stats) return (
    <section className="github-section" style={{ textAlign: 'center' }}>
      <div className="section-container">
        <h2><span className="accent">04.</span> GitHub Activity</h2>
        <p className="section-desc">Live data directly from my GitHub profile.</p>
        <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>
          GitHub stats are unavailable right now. Please try again later.
        </p>
      </div>
    </section>
  );

  return (
    <section className="github-section" ref={sectionRef}>
      <div className="section-container">
        
        <h2><span className="accent">04.</span> GitHub Activity</h2>
        {/* 2. Deskripsi diubah */}
        <p className="section-desc">Live data directly from my GitHub profile.</p>
        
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
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
          <a href={stats.html_url} target="_blank" rel="noreferrer" className="btn btn-secondary">
            {/* 3. Teks tombol diubah */}
            Visit My GitHub Profile
          </a>
        </div>

      </div>
    </section>
  );
}

export default GithubStats;