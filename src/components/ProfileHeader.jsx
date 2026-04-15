import '../styles/ProfileHeader.css';

function ProfileHeader({ name, username, bio, avatarUrl, badges }) {
  return (
    <div className="profile-header">
      <div className="profile-header__avatar-wrap">
        <img
          className="profile-header__avatar"
          src={avatarUrl}
          alt={`${name}'s avatar`}
        />
        <div className="profile-header__avatar-ring" />
      </div>

      <div className="profile-header__info">
        <h1 className="profile-header__name">{name}</h1>
        <p className="profile-header__username">
          <span>@</span>{username}
        </p>
        {bio && <p className="profile-header__bio">{bio}</p>}
        {badges && badges.length > 0 && (
          <div className="profile-header__badges">
            {badges.map((badge, i) => (
              <span key={i} className="profile-header__badge">{badge}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileHeader;
