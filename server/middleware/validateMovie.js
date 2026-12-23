function validateMovie(req, res, next) {
    const { title, year, watched, rating, review, poster } = req.body;
    const errors = {};
    const currentYear = new Date().getFullYear();

    if (!title || title.trim() === '') {
        errors.title = 'Title is required';
    }

    if (year !== undefined && year !== '' && year !== null) {
        const y = Number(year);
        if (!Number.isInteger(y) || y < 1888 || y > currentYear) {
            errors.year = `Year must be between 1888 and ${currentYear}`;
        }
    }

    if (watched) {
        const r = Number(rating);
        if (!Number.isInteger(r) || r < 1 || r > 5) {
            errors.rating = 'Rating must be between 1 and 5';
        }
    }

    if (review && review.length > 300) {
        errors.review = 'Review must be 300 characters or less';
    }

    if (poster && !/^https?:\/\//.test(poster)) {
        errors.poster = 'Poster must be a valid URL (starting with http:// or https://)';
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ errors });
    }

    next();
}

module.exports = validateMovie;