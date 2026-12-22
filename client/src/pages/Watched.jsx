import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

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

    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>İzlənmiş filmlər</h1>

            <div>
                <button onClick={() => setSort('date')} disabled={sort === 'date'}>
                    Tarixə görə
                </button>
                <button onClick={() => setSort('rating')} disabled={sort === 'rating'}>
                    Reytinqə görə
                </button>
            </div>

            {loading ? (
                <p>Yüklənir...</p>
            ) : movies.length === 0 ? (
                <p>Hələ izlənmiş film yoxdur.</p>
            ) : (
                <ul>
                    {movies.map(movie => (
                        <li key={movie.id}>
                            <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
                            <span> {'★'.repeat(movie.rating)}</span>
                            {movie.review && <p>{movie.review}</p>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Watched;