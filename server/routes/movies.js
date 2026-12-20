const validateMovie = require('../middleware/validateMovie');
const express = require('express');
const db = require('../db');

const router = express.Router();

// Filmləri qaytarır (istəyə görə watched filtri ilə)
router.get('/', (req, res) => {
    const { watched } = req.query;

    let movies;
    if (watched !== undefined) {
        movies = db
            .prepare('SELECT * FROM movies WHERE watched = ? ORDER BY added_at DESC')
            .all(Number(watched));
    } else {
        movies = db.prepare('SELECT * FROM movies ORDER BY added_at DESC').all();
    }

    res.json(movies);
});

// Yeni film əlavə edir
router.post('/', validateMovie, (req, res) => {
    const { title, year, genre } = req.body;

    const result = db
        .prepare('INSERT INTO movies (title, year, genre) VALUES (?, ?, ?)')
        .run(title.trim(), year || null, genre || null);

    const newMovie = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(result.lastInsertRowid);

    res.status(201).json(newMovie);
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