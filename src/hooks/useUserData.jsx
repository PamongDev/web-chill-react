
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    fetchWatchlist,
    addWatchlistItem,
    removeWatchlistItem,
    clearPlaylist
} from "../redux/features/playlist/playlistSlice";

export function useUserData() {
    const dispatch = useDispatch();

    const {
        watchlist,
        isLoading,
        isLoaded,
        error
    } = useSelector((state) => state.playlist);

    // Ambil Watchlist ketika hook pertama kali digunakan
    useEffect(() => {
        const token = localStorage.getItem("accessToken");

        if (token && !isLoaded) {
            dispatch(fetchWatchlist());
        }
    }, [dispatch, isLoaded]);

    // Mengecek apakah konten sudah ada di Watchlist
    const isInWatchlist = (id) => {
        return watchlist.some(
            (item) => String(item.id) === String(id)
        );
    };

    // Menambah atau menghapus konten
    const toggleWatchlist = async (movie) => {
        const exists = isInWatchlist(movie.id);

        if (exists) {
            return dispatch(removeWatchlistItem(movie.id));
        }

        return dispatch(addWatchlistItem(movie.id));
    };

    // Mengambil ulang Watchlist
    const refreshWatchlist = () => {
        return dispatch(fetchWatchlist());
    };

    // Menghapus seluruh Watchlist
    const clearWatchlist = async () => {
        try {
            for (const item of [...watchlist]) {
                await dispatch(
                    removeWatchlistItem(item.id)
                ).unwrap();
            }

            return true;
        } catch (err) {
            console.error("Gagal menghapus seluruh Watchlist:", err);

            await dispatch(fetchWatchlist());

            return false;
        }
    };

    return {
        watchlist,
        isLoaded,
        isLoading,
        error,
        toggleWatchlist,
        isInWatchlist,
        refreshWatchlist,
        clearWatchlist
    };
}
