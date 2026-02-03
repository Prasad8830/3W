import './Header.css';

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Header.css';

export default function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="topbar">
      <div className="search">
        <span className="search-icon">⌕</span>
        <input type="text" placeholder="Search something here..." />
      </div>
      <div className="profile-chip">
        <span>{user?.username || 'User'}</span>
        <div className="avatar avatar-lg" aria-hidden="true" />
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>
    </header>
  );
}
