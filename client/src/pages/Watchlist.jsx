import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

function Watchlist() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('http://localhost:3000/api/movies')
            .then(res => res.json())
            .then(data => {
                setMovies(data);
                setLoading(false);
            })
            .catch(() => {
                setError('Could not connect to the server');
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="text-zinc-400">Loading...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    // Statistics
    const toWatch = movies.filter(m => !m.watched);
    const watched = movies.filter(m => m.watched);
    const avgRating = watched.length
        ? (watched.reduce((sum, m) => sum + m.rating, 0) / watched.length).toFixed(1)
        : '—';

    // Search
    const filtered = toWatch.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            {/* Hero */}
            <section className="rounded-2xl bg-gradient-to-br from-red-900/60 via-zinc-900 to-zinc-950 border border-zinc-800 p-6 sm:p-10 mb-10">
                <h1 className="text-3xl sm:text-5xl font-bold">Your Watchlist</h1>
                <p className="text-zinc-300 mt-2 max-w-xl">
                    Keep track of movies you want to watch, rate the ones you've seen, and never forget a good film again.
                </p>

                <div className="flex flex-wrap gap-4 mt-6">
                    <div className="bg-zinc-950/60 rounded-xl px-5 py-3 border border-zinc-800">
                        <p className="text-2xl font-bold">{toWatch.length}</p>
                        <p className="text-zinc-400 text-sm">To watch</p>
                    </div>
                    <div className="bg-zinc-950/60 rounded-xl px-5 py-3 border border-zinc-800">
                        <p className="text-2xl font-bold">{watched.length}</p>
                        <p className="text-zinc-400 text-sm">Watched</p>
                    </div>
                    <div className="bg-zinc-950/60 rounded-xl px-5 py-3 border border-zinc-800">
                        <p className="text-2xl font-bold text-yellow-400">★ {avgRating}</p>
                        <p className="text-zinc-400 text-sm">Average rating</p>
                    </div>
                </div>

                <Link
                    to="/add"
                    className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-lg transition"
                >
                    + Add a movie
                </Link>
            </section>

            {/* Search */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold">To watch</h2>
                <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="🔍 Search movies..."
                    className="w-full sm:w-72 bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:border-red-600"
                />
            </div>

            {/* Movies */}
            {filtered.length === 0 ? (
                <p className="text-zinc-400">
                    {search ? `No movies found for "${search}".` : 'Your watchlist is empty.'}
                </p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                    {filtered.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Watchlist;