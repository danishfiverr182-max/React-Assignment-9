import '../styles/ProfileSidebar.css';

const IconLocation = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0a5.53 5.53 0 0 0-5.5 5.5c0 3.04 5.5 10.5 5.5 10.5S13.5 8.54 13.5 5.5A5.53 5.53 0 0 0 8 0zm0 7.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
  </svg>
);

const IconLink = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <path d="M7.775 3.275a.75.75 0 0 0 1.06 1.06l1.25-1.25a2 2 0 1 1 2.83 2.83l-2.5 2.5a2 2 0 0 1-2.83 0 .75.75 0 0 0-1.06 1.06 3.5 3.5 0 0 0 4.95 0l2.5-2.5a3.5 3.5 0 0 0-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 0 1 0-2.83l2.5-2.5a2 2 0 0 1 2.83 0 .75.75 0 0 0 1.06-1.06 3.5 3.5 0 0 0-4.95 0l-2.5 2.5a3.5 3.5 0 0 0 4.95 4.95l1.25-1.25a.75.75 0 0 0-1.06-1.06l-1.25 1.25a2 2 0 0 1-2.83 0z"/>
  </svg>
);

const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <path d="M1.75 2h12.5c.97 0 1.75.78 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.78.78 2 1.75 2zM1.5 12.25c0 .14.11.25.25.25h12.5a.25.25 0 0 0 .25-.25V5.06L8.98 9.26a1.5 1.5 0 0 1-1.96 0L1.5 5.06v7.19zm13-9.09L8 8.37 1.5 3.16v-.41c0-.14.11-.25.25-.25h12.5c.14 0 .25.11.25.25v.41z"/>
  </svg>
);

const IconOrg = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <path d="M1.5 14.25c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V14.5h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25v12.5zM1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5A1.75 1.75 0 0 1 10.25 16h-8.5A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0zm3 3.5h.5A.75.75 0 0 1 6 4v.5a.75.75 0 0 1-.75.75h-.5A.75.75 0 0 1 4 4.5V4a.75.75 0 0 1 .75-.75zm4 0h.5A.75.75 0 0 1 10 4v.5a.75.75 0 0 1-.75.75h-.5A.75.75 0 0 1 8 4.5V4a.75.75 0 0 1 .75-.75zm-4 4h.5A.75.75 0 0 1 6 8v.5a.75.75 0 0 1-.75.75h-.5A.75.75 0 0 1 4 8.5V8a.75.75 0 0 1 .75-.75zm4 0h.5A.75.75 0 0 1 10 8v.5a.75.75 0 0 1-.75.75h-.5A.75.75 0 0 1 8 8.5V8a.75.75 0 0 1 .75-.75z"/>
  </svg>
);

function ProfileSidebar({ followers, following, location, website, email, organizations }) {
  return (
    <aside className="profile-sidebar">
      {/* Stats */}
      <div className="sidebar-section">
        <p className="sidebar-section__title">Activity</p>
        <div className="sidebar-stats">
          <div className="stat-card">
            <div className="stat-card__number">{followers}</div>
            <div className="stat-card__label">Followers</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__number">{following}</div>
            <div className="stat-card__label">Following</div>
          </div>
        </div>
      </div>

      {/* Meta info */}
      <div className="sidebar-section">
        <p className="sidebar-section__title">Info</p>
        <div className="sidebar-meta">
          {location && (
            <div className="meta-item">
              <IconLocation />
              <span className="meta-item__text">{location}</span>
            </div>
          )}
          {website && (
            <div className="meta-item">
              <IconLink />
              <span className="meta-item__text">
                <a href={website} target="_blank" rel="noreferrer">
                  {website.replace(/^https?:\/\//, '')}
                </a>
              </span>
            </div>
          )}
          {email && (
            <div className="meta-item">
              <IconMail />
              <span className="meta-item__text">
                <a href={`mailto:${email}`}>{email}</a>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Organizations */}
      {organizations && organizations.length > 0 && (
        <div className="sidebar-section">
          <p className="sidebar-section__title">
            <IconOrg style={{ display: 'inline', marginRight: 4 }} />
            Organizations
          </p>
          <div className="sidebar-orgs">
            {organizations.map((org, i) => (
              <div key={i} className="org-badge" title={org}>
                {org.slice(0, 2).toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export default ProfileSidebar;
