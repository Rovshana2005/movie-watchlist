const validateMovie = require('../middleware/validateMovie');
const express = require('express');
const db = require('../db');

const router = express.Router();

// Filmləri qaytarır (watched filtri və sıralama ilə)
router.get('/', (req, res) => {
    const { watched, sort } = req.query;

    // Yalnız icazə verilmiş sıralamalar
    const sortOptions = {
        rating: 'rating DESC',
        date: 'watched_at DESC',
    };
    const orderBy = sortOptions[sort] || 'added_at DESC';

    let sql = 'SELECT * FROM movies';
    const params = [];

    if (watched !== undefined) {
        sql += ' WHERE watched = ?';
        params.push(Number(watched));
    }

    sql += ` ORDER BY ${orderBy}`;

    const movies = db.prepare(sql).all(...params);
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

// Filmi yeniləyir (redaktə, izlənib qeyd etmək, reytinq, rəy)
router.put('/:id', validateMovie, (req, res) => {
    const existing = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(req.params.id);

    if (!existing) {
        return res.status(404).json({ error: 'Film tapılmadı' });
    }

    const { title, year, genre, watched, rating, review } = req.body;
    const isWatched = watched ? 1 : 0;

    // İzlənibsə tarixi saxla (əvvəldən varsa, köhnəsini saxla)
    const watchedAt = isWatched
        ? existing.watched_at || new Date().toISOString()
        : null;

    db.prepare(`
    UPDATE movies
    SET title = ?, year = ?, genre = ?, watched = ?, rating = ?, review = ?, watched_at = ?
    WHERE id = ?
  `).run(
        title.trim(),
        year || null,
        genre || null,
        isWatched,
        isWatched ? Number(rating) : null,
        isWatched ? review || null : null,
        watchedAt,
        req.params.id
    );

    const updated = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(req.params.id);

    res.json(updated);
});

module.exports = router;