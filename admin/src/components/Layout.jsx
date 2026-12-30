import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = () => {
    const [open, setOpen] = React.useState(false);

    return <div className="admin-shell">
        <Sidebar open={open} onClose={() => setOpen(false)} />
        <div className="main-shell">
            <Topbar onMenu={() => setOpen(v => !v)} />
            <main className="page-content">
                <Outlet />
            </main>
        </div>
        {open && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </div>
}

export default React.memo(Layout);