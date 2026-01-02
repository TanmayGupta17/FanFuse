import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../App.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        setError('');
        try {
            const res = await api.post('/user/login', { email, password });
            localStorage.setItem('token', res.data.token);
            navigate('/matches');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        }
    };

    return (
        <div className="page-shell">
            <div className="topbar">
                <div className="brand">SportsHub</div>
                <nav className="nav-links">
                    <Link className="link" to="/register">Register</Link>
                </nav>
            </div>

            <div className="auth-card">
                <h2>Welcome back</h2>
                <p className="auth-card-subtitle">Sign in to view matches and manage favorites.</p>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button className="btn primary" onClick={handleLogin}>Login</button>
                {error && <div className="error">{error}</div>}
                <div className="auth-footer">Don't have an account? <Link to="/register">Create one</Link></div>
            </div>
        </div>
    );
}
