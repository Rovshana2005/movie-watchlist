import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const activeBtn =
    'bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition';
const inactiveBtn =
    'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-4 py-2 rounded-lg transition';

function Watched() {
    const [movies, setMovies] = useState([]);
    const [sort, setSort] = useState('date');
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        fetch(`http://localhost:3000/api/movies?watched=1&sort=${sort}`)
            .then(res => res.json())
            .then(data => {
                setMovies(data);
                setLoading(false);
            })
            .catch(() => {
                setError('Could not connect to the server');
                setLoading(false);
            });
    }, [sort]);

    if (error) return <p className="text-red-500">{error}</p>;

    const filtered = movies.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Watched movies</h1>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setSort('date')}
                        className={sort === 'date' ? activeBtn : inactiveBtn}
                    >
                        Recently watched
                    </button>
                    <button
                        onClick={() => setSort('rating')}
                        className={sort === 'rating' ? activeBtn : inactiveBtn}
                    >
                        Top rated
                    </button>
                </div>

                <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="🔍 Search movies..."
                    className="w-full sm:w-72 bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:border-red-600"
                />
            </div>

            {loading ? (
                <p className="text-zinc-400">Loading...</p>
            ) : filtered.length === 0 ? (
                <p className="text-zinc-400">
                    {search ? `No movies found for "${search}".` : "You haven't watched any movies yet."}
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

export default Watched;