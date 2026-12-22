import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const labelClass = 'block text-sm text-zinc-400 mb-1';
const inputClass =
    'w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:border-red-600';
const errorClass = 'text-red-500 text-sm mt-1';

function MovieForm() {
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [genre, setGenre] = useState('');
    const [errors, setErrors] = useState({});
    const [original, setOriginal] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    // Redaktə rejimində köhnə məlumatları formaya doldur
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
            })
            .catch(() => setErrors({ general: 'Film tapılmadı' }));
    }, [id, isEdit]);

    // Frontend validasiyası
    function validate() {
        const newErrors = {};
        const currentYear = new Date().getFullYear();

        if (title.trim() === '') {
            newErrors.title = 'Film adı boş ola bilməz';
        }

        if (year !== '') {
            const y = Number(year);
            if (!Number.isInteger(y) || y < 1888 || y > currentYear) {
                newErrors.year = `İl 1888 ilə ${currentYear} arasında olmalıdır`;
            }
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
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setErrors(data.errors || {});
                return;
            }

            navigate(isEdit ? `/movie/${id}` : '/');
        } catch {
            setErrors({ general: 'Server ilə əlaqə alınmadı' });
        }
    }

    return (
        <div className="max-w-md">
            <h1 className="text-3xl font-bold mb-6">
                {isEdit ? 'Filmi redaktə et' : 'Film əlavə et'}
            </h1>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 space-y-4"
            >
                <div>
                    <label className={labelClass}>Ad *</label>
                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        className={inputClass}
                        placeholder="Məs: Inception"
                    />
                    {errors.title && <p className={errorClass}>{errors.title}</p>}
                </div>

                <div>
                    <label className={labelClass}>İl</label>
                    <input
                        type="number"
                        value={year}
                        onChange={e => setYear(e.target.value)}
                        className={inputClass}
                        placeholder="Məs: 2010"
                    />
                    {errors.year && <p className={errorClass}>{errors.year}</p>}
                </div>

                <div>
                    <label className={labelClass}>Janr</label>
                    <input
                        value={genre}
                        onChange={e => setGenre(e.target.value)}
                        className={inputClass}
                        placeholder="Məs: Sci-Fi"
                    />
                </div>

                {errors.general && <p className={errorClass}>{errors.general}</p>}

                <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                >
                    {isEdit ? 'Yadda saxla' : 'Əlavə et'}
                </button>
            </form>
        </div>
    );
}

export default MovieForm;