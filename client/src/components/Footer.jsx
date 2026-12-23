function Footer() {
    return (
        <footer className="border-t border-zinc-800 mt-16">
            <div className="mx-auto max-w-6xl px-4 py-6 flex flex-col sm:flex-row sm:justify-between gap-2 text-sm text-zinc-500">
                <p>🎬 MovieList — Web Applications Final Project</p>
                <p>
                    Made by Rovshana & Jala ·{' '}
                    <a
                        href="https://github.com/Rovshana2005/movie-watchlist"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        GitHub
                    </a>
                </p>
            </div>
        </footer>
    );
}

export default Footer;