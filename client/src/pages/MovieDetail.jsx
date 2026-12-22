import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function MovieDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState('');
    const [rating, setRating] = useState('');
    const [review, setReview] = useState('');
    const [formErrors, setFormErrors] = useState({});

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

    async function handleMarkWatched(e) {
        e.preventDefault();

        // Frontend validasiyası
        const newErrors = {};
        if (rating === '') newErrors.rating = 'Reytinq seç (1-5)';
        if (review.length > 300) newErrors.review = 'Rəy 300 simvoldan uzun ola bilməz';
        setFormErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        const res = await fetch(`http://localhost:3000/api/movies/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...movie,
                watched: true,
                rating: Number(rating),
                review,
            }),
        });

        const data = await res.json();

        if (!res.ok) {
            setFormErrors(data.errors || {});
            return;
        }

        setMovie(data);
    }

    if (error) return <p>{error}</p>;
    if (!movie) return <p>Yüklənir...</p>;

    return (
        <div>
            <h1>{movie.title}</h1>
            <p>İl: {movie.year || '—'}</p>
            <p>Janr: {movie.genre || '—'}</p>
            <p>Status: {movie.watched ? 'İzlənib' : 'İzlənməyib'}</p>
            {movie.watched ? (
                <div>
                    <p>Reytinq: {'★'.repeat(movie.rating)}</p>
                    {movie.review && <p>Rəy: {movie.review}</p>}
                </div>
            ) : (
                <form onSubmit={handleMarkWatched} noValidate>
                    <h3>İzlədim</h3>

                    <label>Reytinq</label>
                    <select value={rating} onChange={e => setRating(e.target.value)}>
                        <option value="">Seç</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                    {formErrors.rating && <p className="error">{formErrors.rating}</p>}

                    <label>Rəy</label>
                    <textarea value={review} onChange={e => setReview(e.target.value)} />
                    {formErrors.review && <p className="error">{formErrors.review}</p>}

                    <button type="submit">İzlənib kimi qeyd et</button>
                </form>
            )}

            <Link to={`/edit/${id}`}>Redaktə et</Link>
            <button onClick={handleDelete}>Sil</button>
        </div>
    );
}

export default MovieDetail;