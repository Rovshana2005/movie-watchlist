const db = require('./db');

const movies = [
    // Watched movies
    { title: 'Inception', year: 2010, genre: 'Sci-Fi', watched: true, rating: 5, review: 'Mind-bending plot and an amazing soundtrack.', poster: 'https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg' },
    { title: 'Interstellar', year: 2014, genre: 'Sci-Fi', watched: true, rating: 5, review: 'A moving story about space and family.', poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
    { title: 'The Dark Knight', year: 2008, genre: 'Action', watched: true, rating: 5, review: 'The best Joker ever.', poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
    { title: 'The Shawshank Redemption', year: 1994, genre: 'Drama', watched: true, rating: 5, review: 'An unforgettable film about hope.', poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
    { title: 'Spirited Away', year: 2001, genre: 'Animation', watched: true, rating: 5, review: 'A beautiful fairy-tale world.', poster: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg' },
    { title: 'Forrest Gump', year: 1994, genre: 'Drama', watched: true, rating: 4, review: 'Makes you laugh and cry.', poster: 'https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg' },
    { title: 'The Matrix', year: 1999, genre: 'Sci-Fi', watched: true, rating: 4, review: 'Still looks modern today.', poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
    { title: 'Whiplash', year: 2014, genre: 'Drama', watched: true, rating: 4, review: 'The final scene is breathtaking.', poster: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg' },
    { title: 'The Grand Budapest Hotel', year: 2014, genre: 'Comedy', watched: true, rating: 4, review: 'Colorful and fun.', poster: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg' },
    { title: 'Coco', year: 2017, genre: 'Animation', watched: true, rating: 4, review: 'A heartfelt story about family.', poster: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg' },
    { title: 'Parasite', year: 2019, genre: 'Thriller', watched: true, rating: 4, review: 'Unexpected twists.', poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
    { title: 'La La Land', year: 2016, genre: 'Musical', watched: true, rating: 3, review: 'Great music, sad ending.', poster: 'https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg' },
    { title: 'Titanic', year: 1997, genre: 'Romance', watched: true, rating: 3, review: '', poster: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg' },

    // Watchlist
    { title: 'The Godfather', year: 1972, genre: 'Crime', watched: false, poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
    { title: 'Pulp Fiction', year: 1994, genre: 'Crime', watched: false, poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
    { title: 'Fight Club', year: 1999, genre: 'Drama', watched: false, poster: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg' },
    { title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, genre: 'Fantasy', watched: false, poster: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg' },
    { title: 'Gladiator', year: 2000, genre: 'Action', watched: false, poster: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg' },
    { title: 'Joker', year: 2019, genre: 'Drama', watched: false, poster: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg' },
    { title: 'Dune: Part Two', year: 2024, genre: 'Sci-Fi', watched: false, poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg' },
    { title: 'Oppenheimer', year: 2023, genre: 'Drama', watched: false, poster: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg' },
    { title: 'Everything Everywhere All at Once', year: 2022, genre: 'Sci-Fi', watched: false, poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg' },
    { title: 'Spider-Man: Into the Spider-Verse', year: 2018, genre: 'Animation', watched: false, poster: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg' },
    { title: 'Get Out', year: 2017, genre: 'Horror', watched: false, poster: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg' },
    { title: 'The Silence of the Lambs', year: 1991, genre: 'Thriller', watched: false, poster: 'https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg' },
    { title: "Schindler's List", year: 1993, genre: 'Drama', watched: false, poster: 'https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg' },
    { title: 'Back to the Future', year: 1985, genre: 'Sci-Fi', watched: false, poster: 'https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg' },
    { title: 'The Lion King', year: 1994, genre: 'Animation', watched: false, poster: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg' },
    { title: 'Se7en', year: 1995, genre: 'Thriller', watched: false, poster: 'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg' },
    { title: 'Amélie', year: 2001, genre: 'Comedy', watched: false, poster: 'https://image.tmdb.org/t/p/w500/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg' },
];

// Clear old data and reset ids
db.prepare('DELETE FROM movies').run();
db.prepare("DELETE FROM sqlite_sequence WHERE name = 'movies'").run();

const insert = db.prepare(`
  INSERT INTO movies (title, year, genre, watched, rating, review, poster, watched_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

movies.forEach((m, i) => {
    // Give each watched movie a different date so "sort by date" works
    const watchedAt = m.watched
        ? new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString()
        : null;

    insert.run(
        m.title,
        m.year,
        m.genre,
        m.watched ? 1 : 0,
        m.watched ? m.rating : null,
        m.watched ? m.review || null : null,
        m.poster || null,
        watchedAt
    );
});

console.log(`✅ ${movies.length} movies added`);