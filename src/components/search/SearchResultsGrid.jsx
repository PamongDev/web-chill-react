
import { useState } from "react";
import MovieCard from "../common/MovieCard";

export default function SearchResultsGrid({
    query,
    results,
    genres,
    contentType,
    setContentType,
    selectedGenre,
    setSelectedGenre,
    sortBy,
    setSortBy,
    resetFilters,
    onMovieClick,
    isLoading,
    error
}) {
    const [showFilters, setShowFilters] = useState(false);
    const [showSort, setShowSort] = useState(false);

    const isQueryEmpty = query.trim() === "";

    if (isQueryEmpty) {
        return (
            <div className="search-empty-state">
                <p>Cari tontonan favoritmu hari ini.</p>
            </div>
        );
    }
    if (isLoading) {
        return (
            <div className="search-empty-state">
                <p>Mencari tontonan...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="search-empty-state">
                <p>{error}</p>
            </div>
        );
    }

    const sortLabels = {
        relevance: "Relevansi",
        newest: "Terbaru",
        rating: "Rating tertinggi",
        "title-asc": "Judul A-Z",
        "title-desc": "Judul Z-A",
    };

    return (
        <>
            <div className="search-toolbar">
                <div>
                    <h3>Hasil Pencarian</h3>
                    <span>{results.length} hasil ditemukan</span>
                </div>

                <div className="search-toolbar-actions">
                    <button
                        className={showFilters ? "search-tool-btn active" : "search-tool-btn"}
                        onClick={() => {
                            setShowFilters(!showFilters);
                            setShowSort(false);
                        }}
                    >
                        ☷ Filter
                    </button>

                    <button
                        className={showSort ? "search-tool-btn active" : "search-tool-btn"}
                        onClick={() => {
                            setShowSort(!showSort);
                            setShowFilters(false);
                        }}
                    >
                        ↕ Urutkan
                    </button>
                </div>
            </div>

            {showFilters && (
                <div className="search-filter-panel">
                    <div className="search-filter-group">
                        <label>Tipe Konten</label>
                        <div className="search-filter-options">
                            {[
                                { label: "Semua", value: "all" },
                                { label: "Movie", value: "movie" },
                                { label: "Series", value: "series" },
                            ].map(option => (
                                <button
                                    key={option.value}
                                    className={contentType === option.value ? "selected" : ""}
                                    onClick={() => setContentType(option.value)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="search-filter-group">
                        <label>Genre</label>

                        <div className="search-filter-options">
                            <button
                                className={selectedGenre === "all" ? "selected" : ""}
                                onClick={() => setSelectedGenre("all")}
                            >
                                Semua
                            </button>

                            {genres.map(genre => (
                                <button
                                    key={genre.genre_id}
                                    className={
                                        String(selectedGenre) === String(genre.genre_id)
                                            ? "selected"
                                            : ""
                                    }
                                    onClick={() => setSelectedGenre(String(genre.genre_id))}
                                >
                                    {genre.genre_name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        className="search-reset-btn"
                        onClick={resetFilters}
                    >
                        Reset Filter
                    </button>
                </div>
            )}

            {showSort && (
                <div className="search-sort-panel">
                    {Object.entries(sortLabels).map(([value, label]) => (
                        <button
                            key={value}
                            className={sortBy === value ? "selected" : ""}
                            onClick={() => {
                                setSortBy(value);
                                setShowSort(false);
                            }}
                        >
                            {label}
                            {sortBy === value && <span>✓</span>}
                        </button>
                    ))}
                </div>
            )}

            {results.length === 0 ? (
                <div className="search-empty-state">
                    <p>Waduh, <span>"{query}"</span> tidak ditemukan di Chill.</p>
                </div>
            ) : (
                <div className="movie-grid" onClick={onMovieClick}>
                    {results.map(movie => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            badge={false}
                        />
                    ))}
                </div>
            )}
        </>
    );
}
