import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Watchlist() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('http://localhost:3000/api/movies?watched=0')
            .then(res => res.json())
            .then(data => {
                setMovies(data);
                setLoading(false);
            })
            .catch(() => {
                setError('Server ilə əlaqə alınmadı');
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="text-zinc-400">Yüklənir...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Watchlist</h1>

            {movies.length === 0 ? (
                <p className="text-zinc-400">
                    Siyahı boşdur.{' '}
                    <Link to="/add" className="text-red-500 hover:underline">
                        Film əlavə et
                    </Link>
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {movies.map(movie => (
                        <Link
                            key={movie.id}
                            to={`/movie/${movie.id}`}
                            className="bg-zinc-900 rounded-xl p-4 border border-zinc-800 hover:border-red-600 transition"
                        >
                            <h2 className="text-lg font-semibold">{movie.title}</h2>
                            <p className="text-zinc-400 text-sm mt-1">
                                {movie.year || '—'} · {movie.genre || 'Janr yoxdur'}
                            </p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Watchlist;