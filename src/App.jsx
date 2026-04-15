import ProfileHeader from './components/ProfileHeader';
import ProfileSidebar from './components/ProfileSidebar';
import RepositoryList from './components/RepositoryList';
import './styles/global.css';
import './styles/App.css';

const profile = {
  name:      'Danish Khan',
  username:  'danishfiverr182-max',
  bio:       'I develop scalable and efficient web applications using React and Node.js. Focused on clean UI and performance.',
  avatarUrl: 'https://danishfiverr182-max.github.io/My-Portfolio/Images/wmremove-transformed.png',
  badges:    ['JavaScript', 'React.js', 'Node.js', 'Open Source Contributor'],
};

const sidebarData = {
  followers:     '235k',
  following:     0,
  location:      'Portland, OR, USA',
  website:       'https://nothingfoundation.org',
  email:         'Danish@gmail.com',
  organizations: ['Linux', 'Git', 'LKML', 'OSDev'],
};

const repositories = [
  {
    name:        'linux',
    description: 'Linux kernel source tree the foundation of billions of devices worldwide.',
    language:    'C',
    stars:       '183k',
    visibility:  'Public',
    note:        'Open Source Project · GPL-2.0 License',
  },
  {
    name:        'git',
    description: 'The world-famous distributed version control system, originally created by Linus.',
    language:    'C',
    stars:       '52.1k',
    visibility:  'Public',
    note:        'Open Source Project · LGPL-2.1 License',
  },
  {
    name:        'subsurface',
    description: 'A divelog program for recreational and technical divers.',
    language:    'C++',
    stars:       '2.8k',
    visibility:  'Public',
    note:        'Personal Project · GPL-2.0 License',
  },
  {
    name:        'uemacs',
    description: 'Random version of microEmacs that Linus uses and hacks on.',
    language:    'C',
    stars:       '1.1k',
    visibility:  'Public',
    note:        'Forked personal tool',
  },
  {
    name:        'pesconvert',
    description: 'PES embroidery file converter a small weekend utility project.',
    language:    'C',
    stars:       '432',
    visibility:  'Public',
    note:        'Utility tool',
  },
  {
    name:        'wormhole',
    description: 'Quick wormhole implementation for fast point-to-point data transfer.',
    language:    'Python',
    stars:       '318',
    visibility:  'Public',
    note:        'Experimental tool',
  },
  {
    name:        'test-tlb',
    description: 'TLB (Translation Lookaside Buffer) performance analysis and testing scripts.',
    language:    'C',
    stars:       '856',
    visibility:  'Public',
    note:        'Performance Research',
  },
];

function ContributionGraph() {
  const levels = [0, 0, 1, 1, 2, 2, 3, 4];
  const weeks = Array.from({ length: 52 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const seed = (w * 7 + d) * 13 + 7;
      const r = (seed * 9301 + 49297) % 233280 / 233280;
      return r < 0.55 ? 0 : levels[Math.floor(r * levels.length)];
    })
  );

  return (
    <div className="contribution-graph">
      <p className="contribution-graph__title">
        <span>3,247</span> contributions in the last year
      </p>
      <div className="contrib-grid">
        {weeks.map((week, wi) => (
          <div key={wi} className="contrib-week">
            {week.map((level, di) => (
              <div key={di} className={`contrib-day ${level > 0 ? 'l' + level : ''}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <header className="app-topbar">
        <div className="app-topbar__inner">
          <div className="topbar-logo">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
            </svg>
            GitProfile
          </div>
          <nav className="topbar-nav">
            <a href="#">Overview</a>
            <a href="#">Repositories</a>
            <a href="#">Projects</a>
            <a href="#">Stars</a>
          </nav>
        </div>
      </header>

      <main className="app-container">
        <div className="app-profile-header">
          <ProfileHeader
            name={profile.name}
            username={profile.username}
            bio={profile.bio}
            avatarUrl={profile.avatarUrl}
            badges={profile.badges}
          />
        </div>

        <div className="app-body">
          <div className="app-sidebar">
            <ProfileSidebar
              followers={sidebarData.followers}
              following={sidebarData.following}
              location={sidebarData.location}
              website={sidebarData.website}
              email={sidebarData.email}
              organizations={sidebarData.organizations}
            />
          </div>

          <div className="app-main">
            <ContributionGraph />
            <RepositoryList repositories={repositories} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
