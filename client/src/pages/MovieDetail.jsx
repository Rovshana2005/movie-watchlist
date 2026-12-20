import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function MovieDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`http://localhost:3000/api/movies/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Film tapılmadı');
                return res.json();
            })
            .then(data => setMovie(data))
            .catch(err => setError(err.message));
    }, [id]);

    async function handleDelete() {
        const sure = window.confirm('Bu filmi silmək istədiyinə əminsən?');
        if (!sure) return;

        const res = await fetch(`http://localhost:3000/api/movies/${id}`, {
            method: 'DELETE',
        });

        if (res.ok) {
            navigate('/');
        } else {
            setError('Film silinə bilmədi');
        }
    }

    if (error) return <p>{error}</p>;
    if (!movie) return <p>Yüklənir...</p>;

    return (
        <div>
            <h1>{movie.title}</h1>
            <p>İl: {movie.year || '—'}</p>
            <p>Janr: {movie.genre || '—'}</p>
            <p>Status: {movie.watched ? 'İzlənib' : 'İzlənməyib'}</p>

            <button onClick={handleDelete}>Sil</button>
        </div>
    );
}

export default MovieDetail;