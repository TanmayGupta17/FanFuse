import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query as dbQuery } from '../server.js';

export class UserController {
    static async register(req, res) {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' });
        }

        try {
            const existing = await dbQuery('SELECT id FROM users WHERE email = $1', [email]);
            if (existing.rowCount > 0) {
                return res.status(409).json({ message: 'Email already exists' });
            }

            const hashed = await bcrypt.hash(password, 10);
            await dbQuery('INSERT INTO users (name, email, password) VALUES ($1, $2, $3)', [name, email, hashed]);
            return res.status(201).json({ message: 'User registered successfully' });
        } catch (err) {
            console.error('Register error', err);
            return res.status(500).json({ message: 'Error registering user' });
        }
    }

    static async login(req, res) {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        try {
            const result = await dbQuery('SELECT id, password FROM users WHERE email = $1', [email]);

            if (result.rowCount === 0) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const user = result.rows[0];
            const ok = await bcrypt.compare(password, user.password);
            if (!ok) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign({ userId: user.id, email }, process.env.JWT_SECRET, { expiresIn: '24h' });
            return res.status(200).json({ token });
        } catch (err) {
            console.error('Login error', err);
            return res.status(500).json({ message: 'Error logging in' });
        }
    }
}
