import api from "./axiosInstance";

// Mengambil konten dari My Playlist
export const getWatchlist = async () => {
    const response = await api.get("/playlist");

    const playlists = response.data.data || [];
    const myPlaylist = playlists.find(
        (playlist) => playlist.name === "My Playlist"
    );

    if (!myPlaylist) return [];

    return myPlaylist.items.map((item) => ({
        id: item.content_id,
        title: item.title ?? "",
        poster: item.poster_url ?? "",
        rate: item.rating ?? "",
        year: item.release_date
            ? String(item.release_date).slice(0, 4)
            : "—",
        rating: item.age_rating ?? "—",
        type: item.content_type ?? "",
        bg: item.backdrop_url ?? "",
        synopsis: item.overview ?? "",
        country: item.country ?? "",
        contentType: item.content_type ?? "",
        genres: item.genres ?? [],
        genres: (item.genres ?? []).map((genre) => genre.genre_name),
        addedAt: item.added_at,
        duration: item.content_type === "series"
            ? `${item.total_seasons +1 ?? 1} Seasons`
            : item.duration_minutes
                ? `${Math.floor(item.duration_minutes / 60)}h ${item.duration_minutes % 60}m`
                : "—",
    }));
};

// Menambahkan konten ke My List
export const addToWatchlist = async (contentId) => {
    const response = await api.post("/playlist/items", {
        content_id: contentId,
    });

    return response.data;
};

// Menghapus konten dari My List
export const removeFromWatchlist = async (contentId) => {
    const response = await api.delete(`/playlist/items/${contentId}`);

    return response.data;
};