
import { useState, useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "./useAuth";
import { normalizeApiContent } from "../utils/MovieHelper";
import api from "../api/axiosInstance";

export function useGenrePage(defaultType = "all") {
    const { genreName = "" } = useParams();
    const { user, handleLogout } = useAuth();

    const [genreMovies, setGenreMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(12);

    useEffect(() => {
        const loadGenreContents = async () => {
            setIsLoading(true);

            try {
                // 1. Ambil seluruh genre
                const genreResponse = await api.get("/genres");
                const genres = genreResponse.data.data || [];

                // 2. Cari genre berdasarkan nama URL
                const selectedGenre = genres.find(
                    (genre) =>
                        genre.genre_name.toLowerCase() === genreName.toLowerCase()
                );

                if (!selectedGenre) {
                    setGenreMovies([]);
                    return;
                }

                // 3. Ambil konten berdasarkan genre dan tipe
                const params = {};

                if (defaultType !== "all") {
                    params.contentType = defaultType;
                }

                const contentResponse = await api.get(
                    `/genres/${selectedGenre.genre_id}/contents`,
                    { params }
                );

                // 4. Normalisasi data
                setGenreMovies(
                    (contentResponse.data.data || []).map(normalizeApiContent)
                );
            } catch (error) {
                console.error("Error fetching genre contents:", error);
                setGenreMovies([]);
            } finally {
                setIsLoading(false);
            }
        };

        if (genreName) {
            loadGenreContents();
        }
    }, [genreName, defaultType]);

    const displayedMovies = useMemo(
        () => genreMovies.slice(0, visibleCount),
        [genreMovies, visibleCount]
    );

    const featuredMovies = useMemo(
        () => genreMovies.slice(0, 5),
        [genreMovies]
    );

    const totalCount = genreMovies.length;
    const hasMore = visibleCount < totalCount;

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 12);
    };

    const formattedGenreTitle = genreName
        ? genreName.charAt(0).toUpperCase() + genreName.slice(1)
        : "";

    return {
        user,
        handleLogout,
        genreName,
        formattedGenreTitle,
        isLoading,
        displayedMovies,
        featuredMovies,
        totalCount,
        hasMore,
        handleLoadMore,
    };
}
