export const shuffleArray = (array) => {
    return [...array].sort(() => 0.5 - Math.random());
};

export function normalizeSeries(seriesItem, index) {
    return {
        id: seriesItem.id ?? `s-${index}`,
        title: seriesItem.title ?? `Series ${index + 1}`,
        // Map thumbnail ke poster agar MovieCard tidak error
        poster: seriesItem.thumbnail ?? "",
        key : seriesItem.key ?? "",
        year: seriesItem.year ?? "—",
        rating: "TV-MA", // Default rating karena di JSON tidak ada
        duration: `${seriesItem.seasons?.length || 1} Season`,
        genres: Array.isArray(seriesItem.genre) ? seriesItem.genre : [],
        synopsis : seriesItem.synopsis ?? seriesItem.description ?? "" ,
        cast : seriesItem.cast ?? "",
        country : seriesItem.country ?? "",
        director : seriesItem.director ?? "",
        seasons : seriesItem.seasons ?? [],
        bg : seriesItem.bg ?? "",
        rate : seriesItem.rate ?? ""

    };
}

export function normalizeMovie(movie, index) {
    return {
        id: movie.id ?? index + 1,
        title: movie.title ?? `Movie ${index + 1}`,
        poster: movie.poster ?? movie.posterPath ?? movie.image ?? "",
        trailer: movie.trailer ?? movie.trailerPath ?? movie.video ?? "",
        key: movie.key ?? movie.videoid ?? movie.link ?? "", 
        synopsis : movie.synopsis ?? movie.description ?? "" ,
        year: movie.year ?? movie.releaseYear ?? "—",
        rating: movie.rating ?? "—",
        duration: movie.duration ?? "—",
        genres: Array.isArray(movie.genres) ? movie.genres : 
                Array.isArray(movie.genre) ? movie.genre : 
                typeof movie.genre === "string" ? movie.genre.split(",").map(i => i.trim()) : [],
        cast : movie.cast ?? "",
        country : movie.country ?? "",
        director : movie.director ?? "",
        bg : movie.bg ?? "",
        rate : movie.rate ?? ""
    };
}
export function normalizeApiContent(item) {
    return {
        id: item.content_id,
        title: item.title ?? "",
        poster: item.poster_url ?? "",
        bg: item.backdrop_url ?? "",
        key: item.trailer_key ?? "",
        video_url: item.video_url ?? "",
        synopsis: item.overview ?? "",
        year: item.year ?? "—",
        rating: item.age_rating ?? "—",
        rate: item.rating ?? "",

        type: item.content_type ?? "",
        contentType: item.content_type ?? "",

        duration: item.content_type === "series"
            ? `${item.total_seasons ?? 1} Season`
            : item.duration_minutes
                ? `${item.duration_minutes} Menit`
                : "—",

        genres: Array.isArray(item.genre)
            ? item.genre
            : typeof item.genre === "string"
                ? item.genre.split(",").map(genre => genre.trim())
                : [],

        status: item.status ?? "",
        total_seasons: item.total_seasons ?? 0,
        seasons: item.seasons ?? [],
        director: item.director ?? [],
        cast: item.cast ?? [],
    };
}
