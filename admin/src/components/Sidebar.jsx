import React from 'react';
import { NavLink } from 'react-router';
import { BookOpen, Code2, FolderKanban, LayoutDashboard, MapPinned, MessageSquareText, Network, PanelsTopLeft, ShieldCheck, Tags, UserCircle, Users, X, KeyRound } from 'lucide-react';

const groups = [
  { label: 'WORKSPACE', items: [['Overview','/dashboard',LayoutDashboard],['Projects','/projects',FolderKanban],['Users','/users',Users],['Content studio','/content',PanelsTopLeft],['Knowledge base','/content/knowledge-base',BookOpen],['Inquiries','/inquiries',MessageSquareText]] },
  { label: 'PORTFOLIO DATA', items: [['District master','/district-master',MapPinned],['My profile','/profile',UserCircle]] },
  { label: 'ACCESS CONTROL', items: [['Privileges','/privilege-master',ShieldCheck],['Roles','/role-master',KeyRound],['Permissions','/permission-master',Network],['KB categories','/kb-category-master',Tags],['API clients','/api-client-master',Code2]] }
];

const Sidebar = ({ open, onClose }) => {
  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">S.</div><div><b>shivdev</b><small>CONTROL STUDIO</small></div><button className="icon-btn mobile-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button></div>
      <div className="workspace-pill"><span className="status-dot" /> Personal workspace</div>
      <nav>{groups.map((group) => <section className="nav-group" key={group.label}><p>{group.label}</p>{group.items.map(([label,to,Icon]) => <NavLink key={to} to={to} onClick={onClose} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={17} /><span>{label}</span></NavLink>)}</section>)}</nav>
      <div className="sidebar-foot"><div className="avatar">SD</div><div><b>Workspace admin</b><small>Administrator</small></div></div>
    </aside>
  );
}

export default React.memo(Sidebar);
