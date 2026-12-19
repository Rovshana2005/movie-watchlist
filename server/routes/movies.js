const express = require('express');
const db = require('../db');

const router = express.Router();

// Bütün filmləri qaytarır
router.get('/', (req, res) => {
    const movies = db.prepare('SELECT * FROM movies').all();
    res.json(movies);
});

module.exports = router;