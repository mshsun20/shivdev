import React from 'react';
import { NavLink } from 'react-router';
import {
    LayoutDashboard,
    Users,
    PanelsTopLeft,
    BookOpen,
    MapPinned,
    UserCircle,
    ShieldCheck,
    KeyRound,
    Network,
    FolderCog,
    Tags,
    X,
    Code2
} from 'lucide-react';

const groups = [
    {
        label: 'WORKSPACE',
        items: [
            ['Overview', '/dashboard', LayoutDashboard],
            ['Users', '/users', Users],
            ['Content studio', '/content', PanelsTopLeft],
            ['Knowledge base', '/content/knowledge-base', BookOpen]
        ]
    },
    {
        label: 'PORTFOLIO DATA',
        items: [
            ['Master data', '/master-data', FolderCog],
            ['District master', '/district-master', MapPinned],
            ['My profile', '/profile', UserCircle]
        ]
    },
    {
        label: 'ACCESS CONTROL',
        items: [
            ['Privileges', '/privilege-master', ShieldCheck],
            ['Roles', '/role-master', KeyRound],
            ['Permissions', '/permission-master', Network],
            ['KB categories', '/kb-category-master', Tags],
            ['API clients', '/api-client-master', Code2]
        ]
    }
];

const Sidebar = ({ open, onClose }) => {
    return <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
            <div className="brand-mark">S.</div>
            <div>
                <b>shivdev</b>
                <small>CONTROL STUDIO</small>
            </div>
            <button className="icon-btn mobile-close" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="workspace-pill">
            <span className="status-dot" /> Personal workspace
        </div>

        <nav>
            {groups.map(g => <section className="nav-group" key={g.label}>
                <p>{g.label}</p>
                {g.items.map(([label, to, Icon]) => <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <Icon size={17} />
                    <span>{label}</span>
                </NavLink>)}
            </section>)}
        </nav>
        <div className="sidebar-foot">
            <div className="avatar">SD</div>
            <div>
                <b>Workspace admin</b>
                <small>Administrator</small>
            </div>
        </div>
    </aside>
}

export default React.memo(Sidebar);
