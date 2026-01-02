import { query as dbQuery } from '../server.js';

export class GameController {
    static async getAllGames(req, res) {
        try {
            const sports = await dbQuery('SELECT * FROM matches');
            return res.status(200).json({ sports: sports.rows });
        } catch (err) {
            console.error('getAllGames error', err);
            return res.status(500).json({ message: 'Error fetching games' });
        }
    }

    static async getFavoriteGames(req, res) {
        const userId = req.userId;
        try {
            const result = await dbQuery(
                `SELECT m.* FROM favorites f
                 JOIN matches m ON f.match_id = m.id
                 WHERE f.user_id = $1`,
                [userId]
            );
            return res.status(200).json({ favorites: result.rows });
        } catch (err) {
            console.error('getFavoriteGames error', err);
            return res.status(500).json({ message: 'Error fetching favorite games' });
        }
    }

    static async addFavorite(req, res) {
        const userId = req.userId;
        const { matchId } = req.body;

        if (!userId || !matchId) {
            return res.status(400).json({ message: 'Provide matchId (user from token)' });
        }

        try {
            await dbQuery(
                `INSERT INTO favorites (user_id, match_id)
                 VALUES ($1, $2)
                 ON CONFLICT (user_id, match_id) DO NOTHING`,
                [userId, matchId]
            );
            return res.status(201).json({ message: 'Favorite added' });
        } catch (err) {
            console.error('addFavorite error', err);
            return res.status(500).json({ message: 'Error adding favorite' });
        }
    }

    static async removeFavorite(req, res) {
        const userId = req.userId;
        const { matchId } = req.body;
        if (!userId || !matchId) {
            return res.status(400).json({ message: 'Provide matchId (user from token)' });
        }
        try {
            await dbQuery(
                `DELETE FROM favorites WHERE user_id = $1 AND match_id = $2`,
                [userId, matchId]
            );
            return res.status(200).json({ message: 'Favorite removed' });
        } catch (err) {
            console.error('removeFavorite error', err);
            return res.status(500).json({ message: 'Error removing favorite' });
        }
    }
}