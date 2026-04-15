import { useState } from 'react';
import RepoCard from './RepoCard';
import '../styles/RepositoryList.css';

const FILTERS = ['All', 'C', 'C++', 'Python', 'Shell', 'Perl'];

function RepositoryList({ repositories }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? repositories
    : repositories.filter(r => r.language === activeFilter);

  return (
    <section className="repo-list">
      <div className="repo-list__header">
        <h2 className="repo-list__title">Repositories</h2>
        <span className="repo-list__count">{repositories.length}</span>
      </div>

      <div className="repo-list__filter">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="repo-list__grid">
        {filtered.map(repo => (
          <RepoCard
            key={repo.name}
            repoName={repo.name}
            description={repo.description}
            language={repo.language}
            stars={repo.stars}
            visibility={repo.visibility || 'Public'}
          >
            {repo.note}
          </RepoCard>
        ))}
      </div>
    </section>
  );
}

export default RepositoryList;
