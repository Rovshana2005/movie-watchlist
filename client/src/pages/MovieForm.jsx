import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function MovieForm() {
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [genre, setGenre] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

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
            const res = await fetch('http://localhost:3000/api/movies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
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

            navigate('/');
        } catch {
            setErrors({ general: 'Server ilə əlaqə alınmadı' });
        }
    }

    return (
        <div>
            <h1>Film əlavə et</h1>

            <form onSubmit={handleSubmit} noValidate>
                <div>
                    <label>Ad *</label>
                    <input value={title} onChange={e => setTitle(e.target.value)} />
                    {errors.title && <p className="error">{errors.title}</p>}
                </div>

                <div>
                    <label>İl</label>
                    <input type="number" value={year} onChange={e => setYear(e.target.value)} />
                    {errors.year && <p className="error">{errors.year}</p>}
                </div>

                <div>
                    <label>Janr</label>
                    <input value={genre} onChange={e => setGenre(e.target.value)} />
                </div>

                {errors.general && <p className="error">{errors.general}</p>}

                <button type="submit">Əlavə et</button>
            </form>
        </div>
    );
}

export default MovieForm;