import { useMemo } from "react";
import { useUserData } from "./useUserData"; // 1. Ganti import ke useUserData
import { useAuth } from "./useAuth";

export function usePlaylistPage() {
    const {
        watchlist = [],
        toggleWatchlist,
        clearWatchlist,
    } = useUserData();

    const { user, handleLogout } = useAuth();

    const featuredMovies = useMemo(
        () => watchlist.slice(0, 4),
        [watchlist]
    );

    return {
        user,
        handleLogout,
        myList: watchlist,
        watchlist,
        featuredMovies,
        isEmpty: watchlist.length === 0,
        toggleWatchlist,
        clearWatchlist,
    };
}