import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../App.css';

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const load = async () => {
        setError('');
        try {
            const res = await api.get('/game/favorites');
            setFavorites(res.data?.favorites || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load favorites');
        }
    };

    useEffect(() => {
        load();
    }, []);

    const removeFavorite = async (id) => {
        try {
            await api.delete('/game/favorites', { data: { matchId: id } });
            await load();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to remove favorite');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="page-shell">
            <div className="topbar">
                <div className="brand">SportsHub</div>
                <nav className="nav-links">
                    <Link className="link" to="/matches">Matches</Link>
                    <Link className="link" to="/favorites">Favorites</Link>
                    <button className="btn btn-secondary btn-small" onClick={logout}>Logout</button>
                </nav>
            </div>

            <div className="content">
                <div className="section-header">
                    <h2>My Favorites</h2>
                    <p className="section-subtitle">Your saved matches</p>
                </div>

                {error && (
                    <div className="error-container">
                        <div className="error-title">Something went wrong</div>
                        <div className="error-message">{error}</div>
                    </div>
                )}

                {favorites.length === 0 ? (
                    <div className="empty-container">
                        <p className="state-title">No favorites yet</p>
                        <p className="state-message">Browse matches and add the ones you like.</p>
                        <Link to="/matches" className="btn btn-primary btn-small">Browse Matches</Link>
                    </div>
                ) : (
                    <div className="match-list">
                        {favorites.map((f) => (
                            <div className="match-card" key={f.id}>
                                <div className="match-header">
                                    <span className="match-sport">{f.sport || 'Sports'}</span>
                                    <span className="league-name">{f.league || ''}</span>
                                </div>
                                <div className="match-teams">
                                    <div className="team-name">{f.team_a}</div>
                                    <div className="match-vs">vs</div>
                                    <div className="team-name">{f.team_b}</div>
                                </div>
                                <button className="btn btn-danger btn-small" onClick={() => removeFavorite(f.id)}>
                                    Remove from Favorites
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
