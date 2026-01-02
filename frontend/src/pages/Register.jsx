import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../App.css';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [msg, setMsg] = useState('');
    const navigate = useNavigate();

    const submit = async () => {
        setMsg('');
        try {
            await api.post('/user/register', form);
            setMsg('Registered successfully. Redirecting to login...');
            setTimeout(() => navigate('/login'), 900);
        } catch (err) {
            setMsg(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="page-shell">
            <div className="topbar">
                <div className="brand">SportsHub</div>
                <nav className="nav-links">
                    <Link className="link" to="/login">Login</Link>
                </nav>
            </div>

            <div className="auth-card">
                <h2>Create your account</h2>
                <p className="auth-card-subtitle">Register to track matches and favorites.</p>

                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Create a password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                </div>

                <button className="btn primary" onClick={submit}>Register</button>
                {msg && <div className="success">{msg}</div>}
                <div className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></div>
            </div>
        </div>
    );
}
