
import { useState, useMemo, useEffect } from "react";
import { useAuth } from "./useAuth";
import { normalizeApiContent } from "../utils/MovieHelper";
import { moviePageSections } from "../data/moviePageConfig";
import api from "../api/axiosInstance";

export function useMoviesPage() {
    const { user, handleLogout } = useAuth();

    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(12);

    useEffect(() => {
        const loadMovies = async () => {
            try {
                const response = await api.get("/movies");

                setMovies(
                    (response.data.data || []).map(normalizeApiContent)
                );
            } catch (error) {
                console.error("Error fetching movies:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadMovies();
    }, []);

    const { onlyMovies, heroMovie, genreCollections } = useMemo(() => {
        if (!movies.length) {
            return {
                onlyMovies: [],
                heroMovie: [],
                genreCollections: [],
            };
        }

        const filteredMovies = movies;
        const hero = filteredMovies.slice(0, 5);

        const collections = moviePageSections
            .map((section) => {
                const genreMovies = filteredMovies.filter(
                    (movie) => movie.genres?.includes(section.genre)
                );

                return {
                    genreName: section.genre,
                    type: section.type,
                    movies: genreMovies,
                };
            })
            .filter((collection) => collection.movies.length > 0);

        return {
            onlyMovies: filteredMovies,
            heroMovie: hero,
            genreCollections: collections,
        };
    }, [movies]);

    const displayedMovies = useMemo(
        () => onlyMovies.slice(0, visibleCount),
        [onlyMovies, visibleCount]
    );

    const hasMore = visibleCount < onlyMovies.length;

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 12);
    };

    return {
        user,
        handleLogout,
        isLoading,
        onlyMovies,
        heroMovie,
        genreCollections,
        displayedMovies,
        hasMore,
        handleLoadMore,
    };
}
