const validateMovie = require('../middleware/validateMovie');
const express = require('express');
const db = require('../db');

const router = express.Router();

// Bütün filmləri qaytarır
router.get('/', (req, res) => {
    const movies = db.prepare('SELECT * FROM movies').all();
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

module.exports = router;