import React from 'react';
import PageHeader from './PageHeader';
import { Sparkles } from 'lucide-react';

const Placeholder = ({ title = 'Coming soon' }) => {
    return <>
        <PageHeader title={title} description="A focused space to manage this part of your portfolio workspace." />
        <div className="empty-state">
            <div className="empty-icon">
                <Sparkles size={25} />
            </div>
            <h2>Make this space yours</h2>
            <p>This module is scaffolded and ready for its API-backed workflow.</p>
        </div>
    </>
}

export default React.memo(Placeholder);
