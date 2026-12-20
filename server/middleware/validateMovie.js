function validateMovie(req, res, next) {
    const { title, year, watched, rating, review } = req.body;
    const errors = {};
    const currentYear = new Date().getFullYear();

    // Ad boş ola bilməz
    if (!title || title.trim() === '') {
        errors.title = 'Film adı boş ola bilməz';
    }

    // İl yazılıbsa, düzgün aralıqda olmalıdır
    if (year !== undefined && year !== '' && year !== null) {
        const y = Number(year);
        if (!Number.isInteger(y) || y < 1888 || y > currentYear) {
            errors.year = `İl 1888 ilə ${currentYear} arasında olmalıdır`;
        }
    }

    // İzlənibsə, reytinq 1-5 arasında olmalıdır
    if (watched) {
        const r = Number(rating);
        if (!Number.isInteger(r) || r < 1 || r > 5) {
            errors.rating = 'Reytinq 1 ilə 5 arasında olmalıdır';
        }
    }

    // Rəy çox uzun olmamalıdır
    if (review && review.length > 300) {
        errors.review = 'Rəy 300 simvoldan uzun ola bilməz';
    }

    // Xəta varsa, dayandır və xətaları göndər
    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ errors });
    }

    // Xəta yoxdursa, növbəti addıma keç
    next();
}

module.exports = validateMovie;