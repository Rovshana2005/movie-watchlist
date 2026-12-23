import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const labelClass = 'block text-sm text-zinc-400 mb-1';
const inputClass =
    'w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:border-red-600';
const errorClass = 'text-red-500 text-sm mt-1';

function MovieForm() {
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [genre, setGenre] = useState('');
    const [poster, setPoster] = useState('');
    const [errors, setErrors] = useState({});
    const [original, setOriginal] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    // In edit mode, fill the form with the existing movie
    useEffect(() => {
        if (!isEdit) return;

        fetch(`http://localhost:3000/api/movies/${id}`)
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(data => {
                setOriginal(data);
                setTitle(data.title);
                setYear(data.year ?? '');
                setGenre(data.genre ?? '');
                setPoster(data.poster ?? '');
            })
            .catch(() => setErrors({ general: 'Movie not found' }));
    }, [id, isEdit]);

    // Frontend validation
    function validate() {
        const newErrors = {};
        const currentYear = new Date().getFullYear();

        if (title.trim() === '') {
            newErrors.title = 'Title is required';
        }

        if (year !== '') {
            const y = Number(year);
            if (!Number.isInteger(y) || y < 1888 || y > currentYear) {
                newErrors.year = `Year must be between 1888 and ${currentYear}`;
            }
        }

        if (poster !== '' && !/^https?:\/\//.test(poster)) {
            newErrors.poster = 'Poster must be a valid URL (starting with http:// or https://)';
        }

        return newErrors;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        try {
            const url = isEdit
                ? `http://localhost:3000/api/movies/${id}`
                : 'http://localhost:3000/api/movies';

            const res = await fetch(url, {
                method: isEdit ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...original,
                    title,
                    year: year === '' ? null : Number(year),
                    genre,
                    poster: poster.trim() || null,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setErrors(data.errors || {});
                return;
            }

            navigate(isEdit ? `/movie/${id}` : '/');
        } catch {
            setErrors({ general: 'Could not connect to the server' });
        }
    }

    const showPreview = /^https?:\/\//.test(poster);

    return (
        <div className="max-w-3xl">
            <h1 className="text-3xl font-bold mb-6">
                {isEdit ? 'Edit movie' : 'Add a movie'}
            </h1>

            <div className="flex flex-col md:flex-row gap-8">
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex-1 bg-zinc-900 rounded-xl p-6 border border-zinc-800 space-y-4"
                >
                    <div>
                        <label className={labelClass}>Title *</label>
                        <input
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            className={inputClass}
                            placeholder="e.g. Inception"
                        />
                        {errors.title && <p className={errorClass}>{errors.title}</p>}
                    </div>

                    <div>
                        <label className={labelClass}>Year</label>
                        <input
                            type="number"
                            value={year}
                            onChange={e => setYear(e.target.value)}
                            className={inputClass}
                            placeholder="e.g. 2010"
                        />
                        {errors.year && <p className={errorClass}>{errors.year}</p>}
                    </div>

                    <div>
                        <label className={labelClass}>Genre</label>
                        <input
                            value={genre}
                            onChange={e => setGenre(e.target.value)}
                            className={inputClass}
                            placeholder="e.g. Sci-Fi"
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Poster URL</label>
                        <input
                            value={poster}
                            onChange={e => setPoster(e.target.value)}
                            className={inputClass}
                            placeholder="https://image.tmdb.org/t/p/w500/..."
                        />
                        {errors.poster && <p className={errorClass}>{errors.poster}</p>}
                    </div>

                    {errors.general && <p className={errorClass}>{errors.general}</p>}

                    <button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                    >
                        {isEdit ? 'Save changes' : 'Add movie'}
                    </button>
                </form>

                {/* Poster preview */}
                <div className="w-40 md:w-52 mx-auto md:mx-0">
                    <p className={labelClass}>Preview</p>
                    <div className="aspect-[2/3] rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center text-5xl">
                        {showPreview ? (
                            <img src={poster} alt="Poster preview" className="h-full w-full object-cover" />
                        ) : (
                            '🎬'
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieForm;