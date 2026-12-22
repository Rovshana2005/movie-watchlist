import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const activeBtn =
    'bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition';
const inactiveBtn =
    'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-4 py-2 rounded-lg transition';

function Watched() {
    const [movies, setMovies] = useState([]);
    const [sort, setSort] = useState('date');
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
                setError('Server ilə əlaqə alınmadı');
                setLoading(false);
            });
    }, [sort]);

    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">İzlənmiş filmlər</h1>

            <div className="flex flex-wrap gap-2 mb-6">
                <button
                    onClick={() => setSort('date')}
                    className={sort === 'date' ? activeBtn : inactiveBtn}
                >
                    Tarixə görə
                </button>
                <button
                    onClick={() => setSort('rating')}
                    className={sort === 'rating' ? activeBtn : inactiveBtn}
                >
                    Reytinqə görə
                </button>
            </div>

            {loading ? (
                <p className="text-zinc-400">Yüklənir...</p>
            ) : movies.length === 0 ? (
                <p className="text-zinc-400">Hələ izlənmiş film yoxdur.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {movies.map(movie => (
                        <Link
                            key={movie.id}
                            to={`/movie/${movie.id}`}
                            className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 hover:border-red-600 transition"
                        >
                            <h2 className="text-lg font-semibold">{movie.title}</h2>
                            <p className="text-yellow-400 mt-1">
                                {'★'.repeat(movie.rating)}
                                <span className="text-zinc-600">{'★'.repeat(5 - movie.rating)}</span>
                            </p>
                            {movie.review && (
                                <p className="text-zinc-400 text-sm mt-2 line-clamp-2">{movie.review}</p>
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Watched;