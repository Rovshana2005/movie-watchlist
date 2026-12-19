import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <Link to="/">Watchlist</Link>
            <Link to="/watched">Watched</Link>
            <Link to="/add">Add Movie</Link>
        </nav>
    );
}

export default Navbar;