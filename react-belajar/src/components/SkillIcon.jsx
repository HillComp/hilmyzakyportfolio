function SkillIcon({ name }) {
  const icons = {
    HTML: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" />
        <path d="M9 8h6l-.3 4H9.6l.2 2.2 2.2.6 2.2-.6.15-1.8" />
      </svg>
    ),
    CSS: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" />
        <path d="M8.5 8h7l-.3 4H9.2l.2 2.2 2.6.7 2.6-.7.15-1.8" />
      </svg>
    ),
    JavaScript: (
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <text x="7.2" y="17" fontSize="8" fontWeight="700" fill="currentColor" fontFamily="sans-serif">JS</text>
      </svg>
    ),
    React: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-60 12 12)" />
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    ),
    'Git & GitHub': (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" />
        <circle cx="7" cy="18" r="2.2" />
        <circle cx="17" cy="9" r="2.2" />
        <path d="M7 8.2v7.6" />
        <path d="M9.2 6h3.6a2 2 0 0 1 2 2v.8" />
      </svg>
    ),
    Linux: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9l3 3-3 3" />
        <path d="M13 15h4" />
      </svg>
    ),
  };

  return <span className="skill-icon">{icons[name] || null}</span>;
}

export default SkillIcon;
