const express = require('express');
const db = require('../db');

const router = express.Router();

// Bütün filmləri qaytarır
router.get('/', (req, res) => {
    const movies = db.prepare('SELECT * FROM movies').all();
    res.json(movies);
});

// Bir filmi id-yə görə qaytarır
router.get('/:id', (req, res) => {
    const movie = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(req.params.id);

    if (!movie) {
        return res.status(404).json({ error: 'Film tapılmadı' });
    }

    res.json(movie);
});

// Filmi silir
router.delete('/:id', (req, res) => {
    const result = db
        .prepare('DELETE FROM movies WHERE id = ?')
        .run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Film tapılmadı' });
    }

    res.status(204).send();
});
module.exports = router;