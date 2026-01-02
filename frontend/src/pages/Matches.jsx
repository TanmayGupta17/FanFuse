import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../App.css';

export default function Matches() {
    const [matches, setMatches] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const loadMatches = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.get('/game/all');
            const favRes = await api.get('/game/favorites');
            setMatches(res.data?.sports || []);
            setFavorites(favRes.data?.favorites || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load matches');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadMatches();
    }, []);

    const isFavorite = (id) => favorites.some((f) => f.id === id);

    const toggleFavorite = async (id) => {
        try {
            if (isFavorite(id)) {
                await api.delete('/game/favorites', { data: { matchId: id } });
            } else {
                await api.post('/game/favorites', { matchId: id });
            }
            const favRes = await api.get('/game/favorites');
            setFavorites(favRes.data?.favorites || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update favorite');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const filtered = matches.filter((m) => {
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
            m.team_a?.toLowerCase().includes(q) ||
            m.team_b?.toLowerCase().includes(q) ||
            m.sport?.toLowerCase().includes(q) ||
            m.league?.toLowerCase().includes(q)
        );
    });

    if (loading) {
        return (
            <div className="page-shell">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p className="loading-text">Loading matches...</p>
                </div>
            </div>
        );
    }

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
                    {/* <h2>Sports Matches</h2> */}
                    {/* <p className="section-subtitle">Browse upcoming games and add to your favorites</p> */}
                </div>

                <div className="filter-section">
                    <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                        <label htmlFor="search">Search by team or game</label>
                        <input
                            id="search"
                            type="text"
                            placeholder="Search by team name, sport, or league"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {error && (
                    <div className="error-container">
                        <div className="error-title">Something went wrong</div>
                        <div className="error-message">{error}</div>
                    </div>
                )}

                {filtered.length === 0 ? (
                    <div className="empty-container">
                        <p className="state-title">No matches found</p>
                        <p className="state-message">Try a different search term.</p>
                    </div>
                ) : (
                    <div className="match-list">
                        {filtered.map((m) => (
                            <div className="match-card" key={m.id}>
                                <div className="match-header">
                                    <span className="match-sport">{m.sport}</span>
                                    <span className="league-name">{m.league}</span>
                                </div>
                                <div className="match-teams">
                                    <div className="team-name">{m.team_a}</div>
                                    <div className="match-vs">vs</div>
                                    <div className="team-name">{m.team_b}</div>
                                </div>
                                <button
                                    className={`btn ${isFavorite(m.id) ? 'btn-danger' : 'btn-secondary'} btn-small`}
                                    onClick={() => toggleFavorite(m.id)}
                                >
                                    {isFavorite(m.id) ? 'Remove from Favorites' : '⭐ Add to Favorites'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
