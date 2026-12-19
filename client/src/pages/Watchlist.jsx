import { useEffect } from 'react';

function Watchlist() {
    useEffect(() => {
        fetch('http://localhost:3000/api/movies')
            .then(res => res.json())
            .then(data => console.log('Backend-dən gəldi:', data));
    }, []);

    return <h1>Watchlist</h1>;
}

export default Watchlist;
