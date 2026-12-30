import React from "react";

const Loader = ({ fullScreen = false }) => {
    return <div className={`loader-wrap ${fullScreen ? 'loader-full' : ''}`}>
        <span className="loader-spinner" />
        <span>Preparing your workspace…</span>
    </div>
}

export default React.memo(Loader);
