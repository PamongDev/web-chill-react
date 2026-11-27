export default function ProfileDropdownHeader({ username, email, avatar }) {
    return (
        <div className="profile-dropdown-header">
            <img
                src={avatar}
                alt={username}
                className="profile-dropdown-avatar"
            />

            <div className="profile-user-info">
                <span className="profile-name">{username}</span>
                <span className="profile-email">{email}</span>
            </div>
        </div>
    );
}