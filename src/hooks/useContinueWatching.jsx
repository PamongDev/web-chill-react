
import { useState, useEffect } from "react";
import { getContinueWatching } from "../api/watchHistoryService";

function normalizeContinueWatching(item) {
    const content =
        item.tbMovie?.tbContent ??
        item.tbEpisode?.tbSeason?.tbSery?.tbContent;

    if (!content) return null;

    const episode = item.tbEpisode;

    const durationMinutes =
        item.tbMovie?.duration_minutes ??
        episode?.duration_minutes ??
        0;

    const progressPercent = durationMinutes > 0
        ? Math.min(
            100,
            (item.progress_seconds / (durationMinutes * 60)) * 100
        )
        : 0;

    return {
        id: content.content_id,
        historyId: item.history_id,
        title: content.title,
        poster: content.poster_url,
        bg: content.backdrop_url,
        type: content.content_type,
        episodeId: item.episode_id ?? null,
        episodeNumber: item.tbEpisode?.episode_number ?? null,
        progress: progressPercent,
        duration: `${Math.floor(item.progress_seconds / 60)} menit ditonton`,
    };
}

export function useContinueWatching() {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchContinueWatching = async () => {
            try {
                const result = await getContinueWatching();

                const normalizedData = (result.data || [])
                    .map(normalizeContinueWatching)
                    .filter(Boolean);

                setMovies(normalizedData);
            } catch (error) {
                console.error(
                    "Gagal mengambil Continue Watching:",
                    error.response?.data || error.message
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchContinueWatching();
    }, []);

    return { movies, isLoading };
}
