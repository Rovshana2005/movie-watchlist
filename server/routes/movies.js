const express = require('express');
const db = require('../db');
const validateMovie = require('../middleware/validateMovie');

const router = express.Router();

// GET all movies (optional ?watched=0/1 and ?sort=rating/date)
router.get('/', (req, res) => {
    const { watched, sort } = req.query;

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

// POST a new movie
router.post('/', validateMovie, (req, res) => {
    const { title, year, genre, poster } = req.body;

    const result = db
        .prepare('INSERT INTO movies (title, year, genre, poster) VALUES (?, ?, ?, ?)')
        .run(title.trim(), year || null, genre || null, poster || null);

    const newMovie = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(result.lastInsertRowid);

    res.status(201).json(newMovie);
});

// GET one movie by id
router.get('/:id', (req, res) => {
    const movie = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(req.params.id);

    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    res.json(movie);
});

// PUT update a movie
router.put('/:id', validateMovie, (req, res) => {
    const existing = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(req.params.id);

    if (!existing) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    const { title, year, genre, watched, rating, review, poster } = req.body;
    const isWatched = watched ? 1 : 0;

    const watchedAt = isWatched
        ? existing.watched_at || new Date().toISOString()
        : null;

    db.prepare(`
    UPDATE movies
    SET title = ?, year = ?, genre = ?, watched = ?, rating = ?, review = ?, poster = ?, watched_at = ?
    WHERE id = ?
  `).run(
        title.trim(),
        year || null,
        genre || null,
        isWatched,
        isWatched ? Number(rating) : null,
        isWatched ? review || null : null,
        poster || null,
        watchedAt,
        req.params.id
    );

    const updated = db
        .prepare('SELECT * FROM movies WHERE id = ?')
        .get(req.params.id);

    res.json(updated);
});

// DELETE a movie
router.delete('/:id', (req, res) => {
    const result = db
        .prepare('DELETE FROM movies WHERE id = ?')
        .run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    res.status(204).send();
});

module.exports = router;