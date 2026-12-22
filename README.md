# 🎬 MovieList — Movie Watchlist

Keep track of the films you want to watch, mark the ones you've seen, and rate and review them.

Final project for the Web Applications course.

## Features

- ➕ Add movies (title, year, genre)
- 📋 Watchlist of movies you haven't seen yet
- ✅ Mark a movie as watched
- ⭐ Rate watched movies from 1 to 5 and write a short review
- 🔃 Sort watched movies by rating or by date watched
- ✏️ Edit and delete movies
- 🛡️ Form validation on both frontend and backend, with clear error messages
- 💾 Data persists after page refresh and server restart (SQLite database)
- 📱 Responsive layout for laptop and phone screens

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), React Router, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | SQLite (better-sqlite3) |

## Project Structure

```
movie-watchlist/
├── client/                 # React frontend
│   └── src/
│       ├── components/     # Navbar
│       └── pages/          # Watchlist, Watched, MovieForm, MovieDetail
└── server/                 # Express backend
    ├── db.js               # Database connection and table setup
    ├── index.js            # Server entry point
    ├── seed.js             # Fills the database with 30 movies
    ├── middleware/         # Input validation
    └── routes/             # API endpoints
```

## Pages

| Page | Route | Description |
|---|---|---|
| Watchlist | `/` | Movies you haven't watched yet |
| Watched | `/watched` | Watched movies with ratings, sortable |
| Add / Edit Movie | `/add`, `/edit/:id` | Form to add a new movie or edit an existing one |
| Movie Details | `/movie/:id` | Full info, mark as watched, rate, review, edit, delete |

## Getting Started

**Requirements:** [Node.js](https://nodejs.org) (v18 or newer)

### 1. Clone the repository
```bash
git clone https://github.com/Rovshana2005/movie-watchlist.git
cd movie-watchlist
```

### 2. Start the backend
```bash
cd server
npm install
npm run seed    # optional: fills the database with 30 movies
npm run dev
```
The server runs at `http://localhost:3000`.

> ⚠️ `npm run seed` deletes all existing movies and replaces them with the sample list.

### 3. Start the frontend (in a new terminal)
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | URL | Description |
|---|---|---|
| GET | `/api/movies` | All movies. Optional query: `?watched=0` or `1`, `?sort=rating` or `date` |
| GET | `/api/movies/:id` | A single movie |
| POST | `/api/movies` | Add a new movie |
| PUT | `/api/movies/:id` | Update a movie (edit, mark as watched, rate, review) |
| DELETE | `/api/movies/:id` | Delete a movie |

### Validation rules
- `title` is required
- `year` must be between 1888 and the current year
- `rating` must be between 1 and 5 when a movie is marked as watched
- `review` can be at most 300 characters

Invalid requests return `400 Bad Request` with an `errors` object, which the frontend shows under the matching form field.

## Team

- **Rovshana** — backend setup, database, validation, Watchlist and Watched pages, sorting, add/edit form
- **Jala** — React setup and routing, navigation, movie details page, GET by id / PUT / DELETE endpoints