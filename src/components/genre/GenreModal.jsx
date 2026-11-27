
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axiosInstance";

export default function GenreModal({ isOpen, onClose }) {
    const navigate = useNavigate();

    const [genres, setGenres] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const fetchGenres = async () => {
            setIsLoading(true);

            try {
                const response = await api.get("/genres");
                setGenres(response.data.data || []);
            } catch (error) {
                console.error(
                    "Gagal mengambil daftar genre:",
                    error.response?.data || error.message
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchGenres();
    }, [isOpen]);

    if (!isOpen) return null;

    const handleGenreClick = (genre) => {
        onClose();

        const genreName = genre.genre_name.toLowerCase();
        navigate(`/a/genre/${encodeURIComponent(genreName)}`);
    };

    return (
        <div className="genre-modal-overlay" onClick={onClose}>
            <div
                className="genre-modal-content"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="genre-modal-header">
                    <h2>Eksplorasi Kategori</h2>

                    <button
                        className="close-modal-btn"
                        onClick={onClose}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                <div className="genre-modal-body">
                    {isLoading ? (
                        <p>Memuat genre...</p>
                    ) : genres.length > 0 ? (
                        genres.map((genre) => (
                            <button
                                key={genre.genre_id}
                                className="genre-capsule-btn"
                                onClick={() => handleGenreClick(genre)}
                            >
                                {genre.genre_name}
                            </button>
                        ))
                    ) : (
                        <p>Belum ada genre tersedia.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
