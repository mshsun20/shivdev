import React from 'react';
import { useState } from 'react';
import { Save, UserRound } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import { profile as initialProfile } from '../../data/profile';

const storageKey = 'shivdev-admin-profile';
const getProfile = () => {
  try { return { ...initialProfile, ...JSON.parse(localStorage.getItem(storageKey) || '{}') }; }
  catch { return initialProfile; }
};

const Profile = () => {
  const [values, setValues] = useState(getProfile);
  const [saved, setSaved] = useState(false);
  const update = (key, value) => { setValues((current) => ({ ...current, [key]: value })); setSaved(false); };
  const submit = (event) => { event.preventDefault(); localStorage.setItem(storageKey, JSON.stringify(values)); setSaved(true); };

  return (
    <>
      <PageHeader eyebrow="ACCOUNT SETTINGS" title="My profile" description="Manage the information displayed on your administrator profile." />
      <form className="profile-layout" onSubmit={submit}>
        <section className="panel profile-form-panel">
          <div className="panel-heading"><div><span className="eyebrow">PERSONAL INFORMATION</span><h2>Profile details</h2></div><UserRound size={19} /></div>
          <div className="resource-form-grid">
            {[['name','Full name'],['email','Email address'],['title','Professional title'],['phone','Phone number'],['location','Location'],['website','Website']].map(([key,label]) => <label key={key}><span>{label}</span><input type={key === 'email' ? 'email' : key === 'website' ? 'url' : 'text'} value={values[key] || ''} onChange={(event) => update(key,event.target.value)} /></label>)}
            <label className="field-wide"><span>About</span><textarea rows="5" value={values.bio || ''} onChange={(event) => update('bio',event.target.value)} /></label>
          </div>
          <div className="profile-save-row"><span className={saved ? 'save-success' : 'muted-label'}>{saved ? 'Changes saved in this browser.' : 'Your profile changes are stored locally.'}</span><button className="btn btn-primary" type="submit"><Save size={15} /> Save profile</button></div>
        </section>
        <aside className="profile-preview"><div className="preview-avatar">{(values.name || 'A').split(' ').map((part) => part[0]).slice(0,2).join('').toUpperCase()}</div><h3>{values.name}</h3><p>{values.title}</p><span>{values.location}</span><div className="profile-preview-divider" /><small>{values.email}</small></aside>
      </form>
    </>
  );
}

export default React.memo(Profile);
