const db = require('./db');

const movies = [
    // ✅ İzlənmiş filmlər
    { title: 'Inception', year: 2010, genre: 'Sci-Fi', watched: true, rating: 5, review: 'Ağıl qarışdıran süjet, mükəmməl musiqi.' },
    { title: 'Interstellar', year: 2014, genre: 'Sci-Fi', watched: true, rating: 5, review: 'Kosmos və ailə haqqında təsirli hekayə.' },
    { title: 'The Dark Knight', year: 2008, genre: 'Action', watched: true, rating: 5, review: 'Ən yaxşı Joker obrazı.' },
    { title: 'The Shawshank Redemption', year: 1994, genre: 'Drama', watched: true, rating: 5, review: 'Ümid haqqında unudulmaz film.' },
    { title: 'Spirited Away', year: 2001, genre: 'Animation', watched: true, rating: 5, review: 'Nağıl kimi gözəl dünya.' },
    { title: 'Forrest Gump', year: 1994, genre: 'Drama', watched: true, rating: 4, review: 'Həm güldürür, həm ağladır.' },
    { title: 'The Matrix', year: 1999, genre: 'Sci-Fi', watched: true, rating: 4, review: 'Hələ də müasir görünür.' },
    { title: 'Whiplash', year: 2014, genre: 'Drama', watched: true, rating: 4, review: 'Son səhnə nəfəs kəsir.' },
    { title: 'The Grand Budapest Hotel', year: 2014, genre: 'Comedy', watched: true, rating: 4, review: 'Rəngli və əyləncəli.' },
    { title: 'Coco', year: 2017, genre: 'Animation', watched: true, rating: 4, review: 'Ailə haqqında çox səmimi.' },
    { title: 'Parasite', year: 2019, genre: 'Thriller', watched: true, rating: 4, review: 'Gözlənilməz dönüşlər.' },
    { title: 'La La Land', year: 2016, genre: 'Musical', watched: true, rating: 3, review: 'Musiqisi əla, sonu kədərli.' },
    { title: 'Titanic', year: 1997, genre: 'Romance', watched: true, rating: 3, review: '' },

    // 📋 İzləniləcək filmlər
    { title: 'The Godfather', year: 1972, genre: 'Crime', watched: false },
    { title: 'Pulp Fiction', year: 1994, genre: 'Crime', watched: false },
    { title: 'Fight Club', year: 1999, genre: 'Drama', watched: false },
    { title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, genre: 'Fantasy', watched: false },
    { title: 'Gladiator', year: 2000, genre: 'Action', watched: false },
    { title: 'Joker', year: 2019, genre: 'Drama', watched: false },
    { title: 'Dune: Part Two', year: 2024, genre: 'Sci-Fi', watched: false },
    { title: 'Oppenheimer', year: 2023, genre: 'Drama', watched: false },
    { title: 'Everything Everywhere All at Once', year: 2022, genre: 'Sci-Fi', watched: false },
    { title: 'Spider-Man: Into the Spider-Verse', year: 2018, genre: 'Animation', watched: false },
    { title: 'Get Out', year: 2017, genre: 'Horror', watched: false },
    { title: 'The Silence of the Lambs', year: 1991, genre: 'Thriller', watched: false },
    { title: "Schindler's List", year: 1993, genre: 'Drama', watched: false },
    { title: 'Back to the Future', year: 1985, genre: 'Sci-Fi', watched: false },
    { title: 'The Lion King', year: 1994, genre: 'Animation', watched: false },
    { title: 'Se7en', year: 1995, genre: 'Thriller', watched: false },
    { title: 'Amélie', year: 2001, genre: 'Comedy', watched: false },
];

// Köhnə datanı təmizlə və id-ləri sıfırla
db.prepare('DELETE FROM movies').run();
db.prepare("DELETE FROM sqlite_sequence WHERE name = 'movies'").run();

const insert = db.prepare(`
  INSERT INTO movies (title, year, genre, watched, rating, review, watched_at)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

movies.forEach((m, i) => {
    // Hər izlənmiş filmə fərqli tarix ver ki, "Tarixə görə" sıralama işləsin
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
        watchedAt
    );
});

console.log(`✅ ${movies.length} film əlavə olundu`);