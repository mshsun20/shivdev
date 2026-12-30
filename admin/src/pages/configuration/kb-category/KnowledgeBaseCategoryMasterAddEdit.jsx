import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import useMockResource from '../../../hooks/useMockResource';
import { categoriesConfig } from '../../../configs/resources/categories';

const KnowledgeBaseCategoryMasterAddEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);
  const { items, createItem, updateItem } = useMockResource(categoriesConfig.storageKey, categoriesConfig.seed);
  const record = editing ? items.find((item) => String(item.id) === String(id)) : null;
  const [values, setValues] = useState(() => Object.fromEntries(categoriesConfig.fields.map((field) => [field.name, record?.[field.name] ?? (field.type === 'checkbox' ? false : '')])));
  const [errors, setErrors] = useState({});
  const updateField = (name, value) => setValues((current) => ({ ...current, [name]: value }));
  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    categoriesConfig.fields.forEach((field) => {
      if (field.required && String(values[field.name] ?? '').trim() === '') nextErrors[field.name] = `${field.label} is required.`;
    });
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (editing) updateItem(record.id, values);
    else createItem(values);
    navigate(categoriesConfig.basePath);
  };
  if (editing && !record) return <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center"><h1 className="text-xl font-bold">Category not found</h1><Link className="mt-3 inline-block text-violet-600" to={categoriesConfig.basePath}>Back to list</Link></div>;
  const inputClass = 'w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)] outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10';
  return (
    <section className="space-y-6">
      <header className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-violet-600">{editing ? 'UPDATE RECORD' : 'NEW RECORD'}</p><h1 className="mt-2 text-3xl font-bold text-[var(--text)]">{editing ? 'Edit Category' : 'Add Category'}</h1><p className="mt-2 text-sm text-[var(--muted)]">{editing ? 'Update the fields and save your changes.' : 'Enter the details to create a new record.'}</p></div><button onClick={() => navigate(categoriesConfig.basePath)} className="rounded-xl border border-[var(--border)] px-3 py-2.5 text-sm"><ArrowLeft size={15} className="mr-1 inline" /> Back</button></header>
      <form onSubmit={handleSubmit} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"><div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">{categoriesConfig.fields.map((field) => <label key={field.name} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}><span className="mb-1.5 block text-sm font-semibold text-[var(--text)]">{field.label}{field.required && <span className="ml-1 text-rose-500">*</span>}</span>{field.type === 'select' ? <select className={inputClass} value={values[field.name] ?? ''} onChange={(event) => updateField(field.name, event.target.value)}><option value="">Select {field.label.toLowerCase()}</option>{field.options.map((option) => <option key={option} value={option}>{option}</option>)}</select> : field.type === 'textarea' ? <textarea rows={5} className={inputClass} value={values[field.name] ?? ''} onChange={(event) => updateField(field.name, event.target.value)} /> : field.type === 'checkbox' ? <span className="flex min-h-11 items-center gap-3 rounded-xl border border-[var(--border)] px-3"><input type="checkbox" checked={Boolean(values[field.name])} onChange={(event) => updateField(field.name, event.target.checked)} /><span className="text-sm">Enabled</span></span> : <input type={field.type || 'text'} className={inputClass} value={values[field.name] ?? ''} onChange={(event) => updateField(field.name, event.target.value)} />}{errors[field.name] && <span className="mt-1 block text-xs text-rose-500">{errors[field.name]}</span>}</label>)}</div><footer className="flex justify-end gap-3 border-t border-[var(--border)] px-5 py-4 sm:px-7"><button type="button" onClick={() => navigate(categoriesConfig.basePath)} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold">Cancel</button><button type="submit" className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white">{editing ? 'Save changes' : 'Create record'}</button></footer></form>
    </section>
  );
};
export default React.memo(KnowledgeBaseCategoryMasterAddEdit);
