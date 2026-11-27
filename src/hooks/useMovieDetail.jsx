
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "./useAuth";
import { useUserData } from "./useUserData";
import { shareMovie } from "../utils/shareHelper";
import { normalizeApiContent } from "../utils/MovieHelper";
import api from "../api/axiosInstance";

export function useMovieDetail() {
    const { id } = useParams();
    const { user, handleLogout } = useAuth();
    const { toggleWatchlist, isInWatchlist } = useUserData();

    const [movie, setMovie] = useState(null);
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [toastMessage, setToastMessage] = useState("");

    useEffect(() => {
        const loadMovieDetail = async () => {
            setIsLoading(true);

            try {
                const [detailResponse, moviesResponse] = await Promise.all([
                    api.get(`/movies/${id}`),
                    api.get("/movies"),
                ]);

                setMovie(normalizeApiContent(detailResponse.data.data));
                setMovies(
                    (moviesResponse.data.data || []).map(normalizeApiContent)
                );
            } catch (error) {
                console.error("Error fetching movie detail:", error);
                setMovie(null);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) loadMovieDetail();
    }, [id]);

    const similarMovies = movies
        .filter((item) => item.id?.toString() !== id)
        .slice(0, 10);

    const isAdded = movie ? isInWatchlist(movie.id) : false;

    const handleShare = async () => {
        if (!movie) return;

        const result = await shareMovie({
            title: movie.title,
            text: `Yuk nonton film ${movie.title} di Chill!`,
            url: window.location.href,
        });

        if (result.success && result.type === "clipboard") {
            setToastMessage("Link Berhasil disalin ke clipboard!");
            setTimeout(() => setToastMessage(""), 3000);
        }
    };

    return {
        user,
        handleLogout,
        movie,
        similarMovies,
        isLoading,
        isAdded,
        toastMessage,
        toggleWatchlist,
        handleShare,
    };
}
