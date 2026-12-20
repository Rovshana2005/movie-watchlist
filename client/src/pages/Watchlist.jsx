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

    if (loading) return <p>Yüklənir...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>Watchlist</h1>

            {movies.length === 0 ? (
                <p>Siyahı boşdur. <Link to="/add">Film əlavə et</Link></p>
            ) : (
                <ul>
                    {movies.map(movie => (
                        <li key={movie.id}>
                            <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
                            {movie.year && <span> ({movie.year})</span>}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Watchlist;
