import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const labelClass = 'block text-sm text-zinc-400 mb-1';
const inputClass =
    'w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:border-red-600';
const errorClass = 'text-red-500 text-sm mt-1';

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

        try {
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
        } catch {
            setFormErrors({ general: 'Server ilə əlaqə alınmadı' });
        }
    }

    if (error) {
        return (
            <div>
                <p className="text-red-500 mb-4">{error}</p>
                <Link to="/" className="text-zinc-300 hover:text-white">
                    ← Watchlist-ə qayıt
                </Link>
            </div>
        );
    }

    if (!movie) return <p className="text-zinc-400">Yüklənir...</p>;

    return (
        <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 max-w-2xl">
            <h1 className="text-3xl font-bold">{movie.title}</h1>

            <div className="mt-3 space-y-1 text-zinc-400">
                <p>İl: {movie.year || '—'}</p>
                <p>Janr: {movie.genre || '—'}</p>
                <p>
                    Status:{' '}
                    <span className={movie.watched ? 'text-green-500' : 'text-zinc-300'}>
                        {movie.watched ? 'İzlənib' : 'İzlənməyib'}
                    </span>
                </p>
            </div>

            {movie.watched ? (
                <div className="mt-6">
                    <p className="text-yellow-400 text-2xl">
                        {'★'.repeat(movie.rating)}
                        <span className="text-zinc-600">{'★'.repeat(5 - movie.rating)}</span>
                    </p>
                    {movie.review && (
                        <p className="mt-3 text-zinc-300 bg-zinc-950 rounded-lg p-4 border border-zinc-800">
                            {movie.review}
                        </p>
                    )}
                </div>
            ) : (
                <form onSubmit={handleMarkWatched} noValidate className="mt-6 space-y-4">
                    <h3 className="text-xl font-semibold">İzlədim</h3>

                    <div>
                        <label className={labelClass}>Reytinq</label>
                        <select
                            value={rating}
                            onChange={e => setRating(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">Seç</option>
                            <option value="1">1 ★</option>
                            <option value="2">2 ★★</option>
                            <option value="3">3 ★★★</option>
                            <option value="4">4 ★★★★</option>
                            <option value="5">5 ★★★★★</option>
                        </select>
                        {formErrors.rating && <p className={errorClass}>{formErrors.rating}</p>}
                    </div>

                    <div>
                        <label className={labelClass}>Rəy</label>
                        <textarea
                            value={review}
                            onChange={e => setReview(e.target.value)}
                            rows={3}
                            className={inputClass}
                            placeholder="Film haqqında fikrin..."
                        />
                        <p className="text-zinc-500 text-xs mt-1">{review.length}/300</p>
                        {formErrors.review && <p className={errorClass}>{formErrors.review}</p>}
                    </div>

                    {formErrors.general && <p className={errorClass}>{formErrors.general}</p>}

                    <button
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                    >
                        İzlənib kimi qeyd et
                    </button>
                </form>
            )}

            <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-zinc-800">
                <Link
                    to={`/edit/${id}`}
                    className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-4 py-2 rounded-lg transition"
                >
                    Redaktə et
                </Link>
                <button
                    onClick={handleDelete}
                    className="border border-red-600 text-red-500 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg transition"
                >
                    Sil
                </button>
            </div>
        </div>
    );
}

export default MovieDetail;