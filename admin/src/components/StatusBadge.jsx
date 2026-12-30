import React from 'react';
const StatusBadge = ({ status }) => {
  const normalized = String(status || 'Unknown').toLowerCase().replaceAll(' ', '-');
  return <span className={`status-badge status-${normalized}`}>{status || 'Unknown'}</span>;
}

export default React.memo(StatusBadge);
