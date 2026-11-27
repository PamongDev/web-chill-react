
import { createContext, useContext, useState, useEffect } from "react";

import {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
} from "../api/userDataService";

const UserDataContext = createContext();

export function UserDataProvider({ children }) {
    const [watchlist, setWatchlist] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState(null);

    // Inisialisasi Watchlist dari backend
    useEffect(() => {
        const initializeData = async () => {
            try {
                const token = localStorage.getItem("accessToken");

                if (token) {
                    const data = await getWatchlist();
                    setWatchlist(data);
                } else {
                    setWatchlist([]);
                }
            } catch (err) {
                console.error("Gagal mengambil Watchlist:", err);
                setError(err.response?.data?.message || err.message);
                setWatchlist([]);
            } finally {
                setIsLoaded(true);
            }
        };

        initializeData();
    }, []);

    // Memeriksa apakah konten sudah ada di My List
    const isInWatchlist = (id) => {
        return watchlist.some(
            (item) => String(item.id) === String(id)
        );
    };

    // Menambahkan atau menghapus konten dari My List
    const toggleWatchlist = async (movie) => {
        try {
            const exists = isInWatchlist(movie.id);

            if (exists) {
                await removeFromWatchlist(movie.id);

                setWatchlist((prev) =>
                    prev.filter(
                        (item) => String(item.id) !== String(movie.id)
                    )
                );
            } else {
                await addToWatchlist(movie.id);

                const updatedWatchlist = await getWatchlist();
                setWatchlist(updatedWatchlist);
            }

            setError(null);
        } catch (err) {
            console.error("Gagal memperbarui Watchlist:", err);
            setError(
                err.response?.data?.message || err.message
            );
        }
    };

    // Memuat ulang Watchlist dari backend
    const refreshWatchlist = async () => {
        try {
            const data = await getWatchlist();
            setWatchlist(data);
            setError(null);
        } catch (err) {
            console.error("Gagal refresh Watchlist:", err);
            setError(
                err.response?.data?.message || err.message
            );
        }
    };

    return (
        <UserDataContext.Provider
            value={{
                watchlist,
                isLoaded,
                error,
                toggleWatchlist,
                isInWatchlist,
                refreshWatchlist,
            }}
        >
            {children}
        </UserDataContext.Provider>
    );
}

export const useUserData = () => useContext(UserDataContext);
