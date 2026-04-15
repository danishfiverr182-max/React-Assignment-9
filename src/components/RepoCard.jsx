import { useState } from 'react';
import '../styles/RepoCard.css';

const LANG_COLORS = {
  C:          '#555599',
  'C++':      '#f34b7d',
  Python:     '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#2b7489',
  Rust:       '#dea584',
  Go:         '#00ADD8',
  Shell:      '#89e051',
  Perl:       '#0298c3',
  Java:       '#b07219',
  Ruby:       '#701516',
  Makefile:   '#427819',
};

const RepoIcon = () => (
  <svg className="repo-card__icon" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 0 1 1-1h8zM5 12.25v3.25a.25.25 0 0 0 .4.2l1.45-1.087a.25.25 0 0 1 .3 0L8.6 15.7a.25.25 0 0 0 .4-.2v-3.25a.25.25 0 0 0-.25-.25h-3.5a.25.25 0 0 0-.25.25z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/>
  </svg>
);

function RepoCard({ repoName, description, language, stars, visibility = 'Public', children }) {
  const [starred, setStarred] = useState(false);
  const [starCount, setStarCount] = useState(stars);

  const handleStar = () => {
    setStarred(prev => !prev);
    const numericMatch = String(stars).match(/^([\d.]+)([kKmM]?)$/);
    if (!numericMatch) return;
    const num = parseFloat(numericMatch[1]);
    const suffix = numericMatch[2].toLowerCase();
    const multiplier = suffix === 'k' ? 1000 : suffix === 'm' ? 1_000_000 : 1;
    const raw = Math.round(num * multiplier) + (starred ? -1 : 1);
    const display = raw >= 1000
      ? (raw / 1000).toFixed(raw % 1000 === 0 ? 0 : 1) + 'k'
      : String(raw);
    setStarCount(display);
  };

  const langColor = LANG_COLORS[language] || '#8b949e';

  return (
    <div className="repo-card">
      <div className="repo-card__header">
        <div className="repo-card__name-wrap">
          <RepoIcon />
          <span className="repo-card__name">{repoName}</span>
        </div>
        <span className="repo-card__visibility">{visibility}</span>
      </div>

      {description && (
        <p className="repo-card__description">{description}</p>
      )}

      <div className="repo-card__meta">
        {language && (
          <span className="repo-card__lang">
            <span className="lang-dot" style={{ background: langColor }} />
            {language}
          </span>
        )}
        <button
          className={`repo-card__stars ${starred ? 'starred' : ''}`}
          onClick={handleStar}
          aria-label={starred ? 'Unstar repository' : 'Star repository'}
        >
          <StarIcon />
          {starCount}
        </button>
      </div>

      {children && (
        <div className="repo-card__footer">{children}</div>
      )}
    </div>
  );
}

export default RepoCard;
