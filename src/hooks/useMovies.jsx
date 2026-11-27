
import { useState, useEffect } from "react";
import { normalizeApiContent } from "../utils/MovieHelper";
import api from "../api/axiosInstance";

const normalizeGenreHighlight = (item) => ({
    name: item.genre_name,
    movie: normalizeApiContent(item.featured_movie),
});

export function useMovies() {
    const [homeData, setHomeData] = useState({
        hero: [],
        top_rated_movies: [],
        popular_series: [],
        ongoing_series: [],
        new_releases: [],
        new_series: [],
        genre_highlights: [],
    });

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadHomeData = async () => {
            try {
                const response = await api.get("/home");
                const data = response.data.data;

                setHomeData({
                    hero: (data.hero || []).map(normalizeApiContent),
                    top_rated_movies: (data.top_rated_movies || []).map(normalizeApiContent),
                    popular_series: (data.popular_series || []).map(normalizeApiContent),
                    ongoing_series: (data.ongoing_series || []).map(normalizeApiContent),
                    new_releases: (data.new_releases || []).map(normalizeApiContent),
                    new_series: (data.new_series || []).map(normalizeApiContent),
                    genre_highlights: (data.genre_highlights || [])
                        .filter(item => item.featured_movie)
                        .map(normalizeGenreHighlight),
                });

            } catch (error) {
                console.error("Error fetching Home:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadHomeData();
    }, []);

    return { homeData, isLoading };
}
