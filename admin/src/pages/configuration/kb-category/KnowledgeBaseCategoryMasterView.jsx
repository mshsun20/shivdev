import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Download, Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import useMockResource from '../../../hooks/useMockResource';
import { categoriesConfig } from '../../../configs/resources/categories';

const KnowledgeBaseCategoryMasterView = () => {
  const navigate = useNavigate();
  const { items, deleteItem } = useMockResource(categoriesConfig.storageKey, categoriesConfig.seed);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const columns = categoriesConfig.columns;
  const statuses = [...new Set(items.map((item) => item.status).filter(Boolean))];
  const filteredItems = useMemo(() => items.filter((item) => {
    const matches = columns.some((column) => String(item[column] ?? '').toLowerCase().includes(search.toLowerCase()));
    return matches && (status === 'All statuses' || item.status === status);
  }), [items, columns, search, status]);

  const handleDelete = (item) => {
    if (window.confirm('Delete this category?')) deleteItem(item.id);
  };
  const exportCsv = () => {
    const rows = [columns, ...filteredItems.map((item) => columns.map((column) => String(item[column] ?? '')))];
    const csv = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'kb-category.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold tracking-[0.18em] text-violet-600">RESOURCE MANAGEMENT</p><h1 className="mt-2 text-3xl font-bold text-[var(--text)]">{categoriesConfig.title}</h1><p className="mt-2 text-sm text-[var(--muted)]">View and manage category records.</p></div>
        <button onClick={() => navigate(`${categoriesConfig.basePath}/add`)} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> Add Category</button>
      </header>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[var(--border)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 sm:w-80"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records..." className="w-full bg-transparent text-sm outline-none" /></label>
          <div className="flex gap-2">{statuses.length > 0 && <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"><option>All statuses</option>{statuses.map((option) => <option key={option}>{option}</option>)}</select>}<button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-sm"><Download size={15} /> Export</button></div>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-[var(--surface-2)] text-xs uppercase text-[var(--muted)]"><tr>{columns.map((column) => <th key={column} className="px-4 py-3">{column.replace(/([A-Z])/g, ' $1')}</th>)}<th className="px-4 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-[var(--border)]">{filteredItems.map((item) => <tr key={item.id} className="hover:bg-[var(--surface-2)]">{columns.map((column) => <td key={column} className="px-4 py-3 text-[var(--text)]">{column === 'status' ? <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600">{item[column]}</span> : String(item[column] ?? '—')}</td>)}<td className="px-4 py-3"><div className="flex justify-end gap-1"><Link title="Detailed view" to={`${categoriesConfig.basePath}/${item.id}`} className="rounded-lg p-2"><Eye size={16} /></Link><Link title="Edit" to={`${categoriesConfig.basePath}/edit/${item.id}`} className="rounded-lg p-2"><Pencil size={16} /></Link><button title="Delete" onClick={() => handleDelete(item)} className="rounded-lg p-2 text-rose-500"><Trash2 size={16} /></button></div></td></tr>)}{filteredItems.length === 0 && <tr><td colSpan={columns.length + 1} className="px-4 py-12 text-center text-[var(--muted)]">No records found.</td></tr>}</tbody>
        </table></div><footer className="border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--muted)]">Showing {filteredItems.length} of {items.length} records · Demo data</footer>
      </div>
    </section>
  );
};
export default React.memo(KnowledgeBaseCategoryMasterView);
