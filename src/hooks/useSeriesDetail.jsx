
import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useAuth } from "./useAuth";
import { useUserData } from "./useUserData";
import { shareMovie } from "../utils/shareHelper";
import { normalizeApiContent } from "../utils/MovieHelper";
import api from "../api/axiosInstance";

export function useSeriesDetail() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const requestedEpisodeId = searchParams.get("episodeId");
    const { user, handleLogout } = useAuth();
    const { toggleWatchlist, isInWatchlist } = useUserData();

    const [seriesItem, setSeriesItem] = useState(null);
    const [series, setSeries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeSeason, setActiveSeason] = useState(0);
    const [activeEpisode, setActiveEpisode] = useState(null);
    const [toastMessage, setToastMessage] = useState("");

    useEffect(() => {
        const loadSeriesDetail = async () => {
            setIsLoading(true);

            try {
                const [detailResponse, seriesResponse] = await Promise.all([
                    api.get(`/series/${id}`),
                    api.get("/series"),
                ]);

                const detail = normalizeApiContent(detailResponse.data.data);

                setSeriesItem(detail);
                setSeries((seriesResponse.data.data || []).map(normalizeApiContent));

                const seasons = detail.seasons ?? [];

                const targetSeasonIndex = seasons.findIndex((season) =>
                    season.episodes?.some(
                        (episode) =>
                            String(episode.episode_id) === String(requestedEpisodeId)
                    )
                );

                if (targetSeasonIndex !== -1) {
                    const targetEpisode = seasons[targetSeasonIndex].episodes.find(
                        (episode) =>
                            String(episode.episode_id) === String(requestedEpisodeId)
                    );

                    setActiveSeason(targetSeasonIndex);
                    setActiveEpisode(targetEpisode);
                } else {
                    setActiveSeason(0);
                    setActiveEpisode(seasons[0]?.episodes?.[0] ?? null);
                }
            } catch (error) {
                console.error("Error fetching series detail:", error);
                setSeriesItem(null);
                setActiveEpisode(null);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) loadSeriesDetail();
    }, [id, requestedEpisodeId]);

    const handleSeasonChange = (index) => {
        setActiveSeason(index);
        setActiveEpisode(
            seriesItem?.seasons?.[index]?.episodes?.[0] ?? null
        );
    };

    const similarSeries = series
        .filter((item) => item.id?.toString() !== id)
        .slice(0, 10);

    const isAdded = seriesItem ? isInWatchlist(seriesItem.id) : false;

    const handleShare = async () => {
        if (!seriesItem) return;

        const result = await shareMovie({
            title: seriesItem.title,
            text: `Yuk nonton series ${seriesItem.title} di Chill!`,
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
        seriesItem,
        similarSeries,
        isLoading,
        isAdded,
        activeSeason,
        handleSeasonChange,
        activeEpisode,
        setActiveEpisode,
        toastMessage,
        toggleWatchlist,
        handleShare,
    };
}
