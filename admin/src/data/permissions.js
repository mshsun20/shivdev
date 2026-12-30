export const permissions = [
  { id: 'PER-001', name: 'View projects', key: 'projects.read', module: 'Projects', method: 'GET', status: 'Active' },
  { id: 'PER-002', name: 'Create projects', key: 'projects.create', module: 'Projects', method: 'POST', status: 'Active' },
  { id: 'PER-003', name: 'Update users', key: 'users.update', module: 'Users', method: 'PUT', status: 'Active' },
  { id: 'PER-004', name: 'Delete articles', key: 'articles.delete', module: 'Knowledge base', method: 'DELETE', status: 'Inactive' }
];
