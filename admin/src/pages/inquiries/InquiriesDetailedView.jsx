import React from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import useMockResource from '../../hooks/useMockResource';
import { inquiriesConfig } from '../../configs/resources/inquiries';

const InquiriesDetailedView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { items, deleteItem } = useMockResource(inquiriesConfig.storageKey, inquiriesConfig.seed);
  const record = items.find((item) => String(item.id) === String(id));
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      deleteItem(record.id);
      navigate(inquiriesConfig.basePath);
    }
  };
  if (!record) return <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center"><h1 className="text-xl font-bold">Inquiry not found</h1><Link className="mt-3 inline-block text-violet-600" to={inquiriesConfig.basePath}>Back to list</Link></div>;
  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold tracking-widest text-violet-600">DETAILED VIEW</p><h1 className="mt-2 text-3xl font-bold text-[var(--text)]">{record[inquiriesConfig.fields[0].name] || 'Inquiry'}</h1><p className="mt-2 text-sm text-[var(--muted)]">Complete inquiry information and attributes.</p></div><div className="flex gap-2"><button onClick={() => navigate(inquiriesConfig.basePath)} className="rounded-xl border border-[var(--border)] px-3 py-2.5 text-sm"><ArrowLeft size={15} className="mr-1 inline" /> Back</button><button onClick={() => navigate(`${inquiriesConfig.basePath}/edit/${record.id}`)} className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white"><Pencil size={15} className="mr-1 inline" /> Edit</button></div></header>
      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"><div className="mb-6 border-b border-[var(--border)] pb-5"><p className="text-xs font-bold text-[var(--muted)]">RECORD IDENTIFIER</p><p className="mt-1 font-mono text-sm">{record.id}</p></div><dl className="grid gap-6 sm:grid-cols-2">{inquiriesConfig.fields.map((field) => <div key={field.name}><dt className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">{field.label}</dt><dd className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-[var(--text)]">{field.type === 'checkbox' ? (record[field.name] ? 'Enabled' : 'Disabled') : (record[field.name] || '—')}</dd></div>)}</dl><div className="mt-8 border-t border-[var(--border)] pt-5"><button onClick={handleDelete} className="rounded-xl border border-rose-500/30 px-4 py-2.5 text-sm font-semibold text-rose-500"><Trash2 size={15} className="mr-1 inline" /> Delete Inquiry</button></div></article>
    </section>
  );
};
export default React.memo(InquiriesDetailedView);
