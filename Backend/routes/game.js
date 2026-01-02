import express from 'express';
import { auth } from '../middleware/auth.js';
import { GameController } from '../controller/game.js';

const router = express.Router();

router.get('/all', auth, GameController.getAllGames);
router.get('/favorites', auth, GameController.getFavoriteGames);
router.post('/favorites', auth, GameController.addFavorite);
router.delete('/favorites', auth, GameController.removeFavorite);

export default router;