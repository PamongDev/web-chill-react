
import { useState, useEffect, useRef } from "react";
import api from "../api/axiosInstance";
import { searchContents } from "../api/searchService";

export function useSearchModal(isOpen, onClose) {
    const [query, setQuery] = useState("");
    const [contentType, setContentType] = useState("all");
    const [selectedGenre, setSelectedGenre] = useState("all");
    const [sortBy, setSortBy] = useState("relevance");

    const [results, setResults] = useState([]);
    const [genres, setGenres] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const inputRef = useRef(null);

    // Fokus input ketika modal dibuka
    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        } else {
            setQuery("");
            setContentType("all");
            setSelectedGenre("all");
            setSortBy("relevance");
            setResults([]);
            setError("");
        }
    }, [isOpen]);

    // Ambil daftar genre dari backend
    useEffect(() => {
        if (!isOpen) return;

        const fetchGenres = async () => {
            try {
                const response = await api.get("/genres");
                setGenres(response.data.data || []);
            } catch (error) {
                console.error("Gagal mengambil genre:", error);
            }
        };

        fetchGenres();
    }, [isOpen]);

    // Tutup modal dengan tombol Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isOpen) {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    // Pencarian ke backend dengan debounce
    useEffect(() => {
        if (!isOpen || !query.trim()) {
            setResults([]);
            setIsLoading(false);
            setError("");
            return;
        }

        let cancelled = false;

        const timer = setTimeout(async () => {
            setIsLoading(true);
            setError("");

            try {
                const params = {
                    keyword: query.trim(),
                    sortBy,
                    page: 1,
                    limit: 10,
                };

                if (contentType !== "all") {
                    params.contentType = contentType;
                }

                if (selectedGenre !== "all") {
                    params.genreId = selectedGenre;
                }

                const response = await searchContents(params);

                if (!cancelled) {
                    const items = response.data || [];

                    // Sesuaikan data API dengan format MovieCard
                    const normalizedResults = items.map(item => ({
                        id: item.content_id,
                        title: item.title ?? "",
                        poster: item.poster_url ?? "",
                        bg: item.backdrop_url ?? "",
                        rate: item.rating ?? "",
                        year: item.year ?? "—",
                        rating: item.age_rating ?? "—",
                        type: item.content_type ?? "",
                        contentType: item.content_type ?? "",
                    }));

                    setResults(normalizedResults);
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("Search API error:", error);
                    setResults([]);
                    setError("Terjadi kesalahan saat mencari tontonan.");
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        }, 350);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [isOpen, query, contentType, selectedGenre, sortBy]);

    const resetFilters = () => {
        setContentType("all");
        setSelectedGenre("all");
        setSortBy("relevance");
    };

    return {
        query,
        setQuery,
        inputRef,
        results,
        genres,
        contentType,
        setContentType,
        selectedGenre,
        setSelectedGenre,
        sortBy,
        setSortBy,
        resetFilters,
        isLoading,
        error,
    };
}
