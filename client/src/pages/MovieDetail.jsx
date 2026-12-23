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
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        fetch(`http://localhost:3000/api/movies/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Movie not found');
                return res.json();
            })
            .then(data => setMovie(data))
            .catch(err => setError(err.message));
    }, [id]);

    async function handleDelete() {
        const sure = window.confirm('Are you sure you want to delete this movie?');
        if (!sure) return;

        const res = await fetch(`http://localhost:3000/api/movies/${id}`, {
            method: 'DELETE',
        });

        if (res.ok) {
            navigate('/');
        } else {
            setError('Could not delete the movie');
        }
    }

    async function handleMarkWatched(e) {
        e.preventDefault();

        const newErrors = {};
        if (rating === '') newErrors.rating = 'Please choose a rating (1-5)';
        if (review.length > 300) newErrors.review = 'Review must be 300 characters or less';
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
            setFormErrors({ general: 'Could not connect to the server' });
        }
    }

    if (error) {
        return (
            <div>
                <p className="text-red-500 mb-4">{error}</p>
                <Link to="/" className="text-zinc-300 hover:text-white">
                    ← Back to Watchlist
                </Link>
            </div>
        );
    }

    if (!movie) return <p className="text-zinc-400">Loading...</p>;

    const trailerUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
        `${movie.title} ${movie.year || ''} trailer`
    )}`;

    return (
        <div>
            <Link to="/" className="inline-block text-zinc-400 hover:text-white mb-6">
                ← Back
            </Link>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Poster */}
                <div className="w-56 md:w-72 shrink-0 mx-auto md:mx-0">
                    <div className="aspect-[2/3] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center text-6xl">
                        {movie.poster && !imgError ? (
                            <img
                                src={movie.poster}
                                alt={movie.title}
                                onError={() => setImgError(true)}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            '🎬'
                        )}
                    </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                    <h1 className="text-3xl sm:text-4xl font-bold">{movie.title}</h1>

                    <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
                        <span className="bg-zinc-800 px-3 py-1 rounded-full">{movie.year || '—'}</span>
                        <span className="bg-zinc-800 px-3 py-1 rounded-full">{movie.genre || 'Unknown'}</span>
                        <span
                            className={`px-3 py-1 rounded-full ${movie.watched ? 'bg-green-900/60 text-green-400' : 'bg-zinc-800 text-zinc-300'
                                }`}
                        >
                            {movie.watched ? '✓ Watched' : 'Not watched yet'}
                        </span>
                    </div>

                    <a
                        href={trailerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-6 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-lg transition"
                    >
                        ▶ Watch trailer
                    </a>

                    {movie.watched ? (
                        <div className="mt-8">
                            <h3 className="text-sm text-zinc-400 mb-1">Your rating</h3>
                            <p className="text-yellow-400 text-3xl">
                                {'★'.repeat(movie.rating)}
                                <span className="text-zinc-600">{'★'.repeat(5 - movie.rating)}</span>
                            </p>
                            {movie.review && (
                                <p className="mt-4 text-zinc-300 bg-zinc-900 rounded-lg p-4 border border-zinc-800 italic">
                                    “{movie.review}”
                                </p>
                            )}
                        </div>
                    ) : (
                        <form
                            onSubmit={handleMarkWatched}
                            noValidate
                            className="mt-8 bg-zinc-900 rounded-xl p-6 border border-zinc-800 space-y-4 max-w-lg"
                        >
                            <h3 className="text-xl font-semibold">Watched it? Rate it!</h3>

                            <div>
                                <label className={labelClass}>Rating</label>
                                <select
                                    value={rating}
                                    onChange={e => setRating(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">Choose...</option>
                                    <option value="1">1 ★</option>
                                    <option value="2">2 ★★</option>
                                    <option value="3">3 ★★★</option>
                                    <option value="4">4 ★★★★</option>
                                    <option value="5">5 ★★★★★</option>
                                </select>
                                {formErrors.rating && <p className={errorClass}>{formErrors.rating}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Review</label>
                                <textarea
                                    value={review}
                                    onChange={e => setReview(e.target.value)}
                                    rows={3}
                                    className={inputClass}
                                    placeholder="What did you think?"
                                />
                                <p className="text-zinc-500 text-xs mt-1">{review.length}/300</p>
                                {formErrors.review && <p className={errorClass}>{formErrors.review}</p>}
                            </div>

                            {formErrors.general && <p className={errorClass}>{formErrors.general}</p>}

                            <button
                                type="submit"
                                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                            >
                                Mark as watched
                            </button>
                        </form>
                    )}

                    <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-zinc-800">
                        <Link
                            to={`/edit/${id}`}
                            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-4 py-2 rounded-lg transition"
                        >
                            ✏️ Edit
                        </Link>
                        <button
                            onClick={handleDelete}
                            className="border border-red-600 text-red-500 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg transition"
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;