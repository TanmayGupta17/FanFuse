import dotenv from 'dotenv';
import pkg from 'pg';
import express from 'express';
import cors from 'cors';
import UserRouter from './routes/user.js';
import GameRouter from './routes/game.js';

const { Pool } = pkg;

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

pool.query('SELECT 1')
    .then(() => console.log('Postgres connected'))
    .catch((err) => {
        console.error('DB connection error', err);
        process.exit(1);
    });

console.log('database url is ', process.env.DATABASE_URL);
export const query = (text, params) => pool.query(text, params);


const app = express();
app.use(express.json());
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:5173,https://fanfuse.vercel.app')
    .split(',')
    .map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.listen(8000, () => {
    console.log('Server is running on port 8000');
});

app.get('/', (req, res) => {
    res.send("Server is up and running");
});

app.use('/user', UserRouter);
app.use('/game', GameRouter);



