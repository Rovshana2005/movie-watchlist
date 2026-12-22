import { NavLink } from 'react-router-dom';

function Navbar() {
    const linkClass = ({ isActive }) =>
        isActive
            ? 'text-red-500 font-semibold'
            : 'text-zinc-300 hover:text-white transition';

    return (
        <nav className="border-b border-zinc-800 bg-zinc-950">
            <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <NavLink to="/" className="text-2xl font-bold text-red-600">
                    🎬 MovieList
                </NavLink>

                <div className="flex gap-6">
                    <NavLink to="/" end className={linkClass}>
                        Watchlist
                    </NavLink>
                    <NavLink to="/watched" className={linkClass}>
                        Watched
                    </NavLink>
                    <NavLink to="/add" className={linkClass}>
                        Add Movie
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;