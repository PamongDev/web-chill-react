
import { useState, useMemo, useEffect } from "react";
import { useAuth } from "./useAuth";
import { normalizeApiContent } from "../utils/MovieHelper";
import { seriesPageSections } from "../data/seriesPageConfig";
import api from "../api/axiosInstance";

export function useSeriesPage() {
    const { user, handleLogout } = useAuth();

    const [series, setSeries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(12);

    useEffect(() => {
        const loadSeries = async () => {
            try {
                const response = await api.get("/series");

                setSeries(
                    (response.data.data || []).map(normalizeApiContent)
                );
            } catch (error) {
                console.error("Error fetching series:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadSeries();
    }, []);

    
    const { onlySeries, heroSeries, genreCollections } = useMemo(() => {
        if (!series.length) {
            return {
                onlySeries: [],
                heroSeries: [],
                genreCollections: [],
            };
        }

        const hero = series.slice(0, 5);

        const collections = seriesPageSections
            .map((section) => {
                const genreSeries = series.filter((item) =>
                    item.genres?.includes(section.genre)
                );

                return {
                    genreName: section.genre,
                    type: section.type,
                    series: genreSeries,
                };
            })
            .filter((collection) => collection.series.length > 0);

        return {
            onlySeries: series,
            heroSeries: hero,
            genreCollections: collections,
        };
    }, [series]);


    const displayedMovies = useMemo(
        () => onlySeries.slice(0, visibleCount),
        [onlySeries, visibleCount]
    );

    const hasMore = visibleCount < onlySeries.length;

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 12);
    };

    return {
        user,
        handleLogout,
        isLoading,
        onlySeries,
        heroSeries,
        genreCollections,
        displayedMovies,
        hasMore,
        handleLoadMore,
    };
}
