import React from 'react';
import { Bell, ExternalLink, Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const previewMode = import.meta.env.DEV && import.meta.env.VITE_ADMIN_PREVIEW_MODE === 'true';
const appUrl = import.meta.env.VITE_APPURL_DEV || '#';

const Topbar = ({ onMenu }) => {
  const { theme, toggleTheme } = useTheme();
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn menu-trigger" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
        <div className="crumb">
          Workspace <span>/</span> <b>Admin console</b>
          {previewMode && <span className="preview-mode-tag">Preview mode</span>}
        </div>
      </div>
      <div className="topbar-actions">
        <a className="preview-link" href={appUrl} target="_blank" rel="noreferrer">
          <ExternalLink size={15} /> View site
        </a>
        <button className="icon-btn" title="Notifications" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button className="icon-btn theme-toggle" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        {!previewMode && <button className="topbar-user" onClick={() => dispatch(logout())} title="Sign out">
          <span className="avatar avatar-small">{(user?.name || 'A').slice(0, 1).toUpperCase()}</span>
          <span className="user-name">{user?.name || 'Admin'}</span>
        </button>}
      </div>
    </header>
  );
}

export default React.memo(Topbar);
