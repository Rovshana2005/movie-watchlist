import { useState } from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
    const [imgError, setImgError] = useState(false);

    return (
        <Link to={`/movie/${movie.id}`} className="group block">
            <div className="aspect-[2/3] overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-red-600 transition">
                {movie.poster && !imgError ? (
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-5xl">🎬</div>
                )}
            </div>

            <h2 className="mt-2 font-semibold leading-tight line-clamp-2 group-hover:text-red-500 transition">
                {movie.title}
            </h2>
            <p className="text-sm text-zinc-400">
                {movie.year || '—'} · {movie.genre || 'Unknown'}
            </p>

            {movie.watched ? (
                <p className="text-yellow-400 text-sm">
                    {'★'.repeat(movie.rating)}
                    <span className="text-zinc-600">{'★'.repeat(5 - movie.rating)}</span>
                </p>
            ) : null}
        </Link>
    );
}

export default MovieCard;