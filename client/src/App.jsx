import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Watchlist from './pages/Watchlist';
import Watched from './pages/Watched';
import MovieForm from './pages/MovieForm';
import MovieDetail from './pages/MovieDetail';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Watchlist />} />
        <Route path="/watched" element={<Watched />} />
        <Route path="/add" element={<MovieForm key="add" />} />
        <Route path="/edit/:id" element={<MovieForm key="edit" />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </>
  );
}

export default App;