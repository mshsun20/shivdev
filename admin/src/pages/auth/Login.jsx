import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../redux/slices/authSlice';
import { ArrowRight, LockKeyhole, Mail, Sparkles } from 'lucide-react';

const Login = () => {
    const dispatch = useDispatch();
    const { error, loading } = useSelector(s => s.auth);
    const [form, setForm] = React.useState({ email: '', password: '' });
    const change = e => setForm({ ...form, [e.target.name]: e.target.value });

    return <div className="login-page">
        <div className="login-visual">
            <div className="brand brand-light">
                <div className="brand-mark">S.</div>
                <div>
                    <b>shivdev</b>
                    <small>CONTROL STUDIO</small>
                </div>
            </div>
            <div className="login-copy">
                <span className="welcome-kicker">YOUR DIGITAL HQ</span>
                <h1>Make every<br />detail <i>count.</i></h1>
                <p>A considered space to shape your story, manage your work and build what's next.</p>
                <div className="login-decoration"><Sparkles size={18} /> Thoughtfully built for your portfolio.</div>
            </div>
        </div>
        <div className="login-form-side">
            <form className="login-form" onSubmit={e => { e.preventDefault(); dispatch(login(form)) }}>
                <span className="eyebrow">WELCOME BACK</span>
                <h2>Sign in to your workspace</h2>
                <p>Enter your credentials to continue.</p>
                <label>Email address</label>
                <div className="field-icon">
                    <Mail size={17} />
                    <input name="email" type="email" autoComplete="username" placeholder="you@example.com" value={form.email} onChange={change} required />
                </div>
                <label>Password</label>
                <div className="field-icon">
                    <LockKeyhole size={17} />
                    <input name="password" type="password" autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={change} required />
                </div>
                {error && (
                    <div className="form-error">{error}</div>
                )}
                <button className="btn btn-primary login-submit" disabled={loading}>
                    {loading ? 'Signing in…' : 'Sign in'}
                    <ArrowRight size={17} />
                </button>
                <small className="login-foot">Secure access · Shivdev portfolio administration</small>
            </form>
        </div>
    </div>
}

export default React.memo(Login);
