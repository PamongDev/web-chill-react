import { useMemo } from "react";
import { useMovies } from "../../hooks/useMovies";
import GenreBadge from "../genre/GenreBadge";

export default function FooterHome() {
    const { homeData } = useMovies();

    const footerGenres = useMemo(() => {
        if (!homeData) return [];

        const allContents = [
            ...(homeData.hero || []),
            ...(homeData.top_rated_movies || []),
            ...(homeData.new_releases || []),
            ...(homeData.popular_series || []),
            ...(homeData.new_series || []),
            ...(homeData.ongoing_series || []),
            ...(homeData.genre_highlights || []).map(item => item.movie),
        ];

        return [
            ...new Set(
                allContents.flatMap(content => content?.genres || [])
            ),
        ].sort();
    }, [homeData]);

    return (
        <footer className="site-footer">
            <div className="container footer-grid">

                <div className="footer-brand">
                    <img
                        src="/assets/images/main/logo only no bg.png"
                        alt="Chill"
                    />
                    <p>© 2026 Chill. All rights reserved.</p>
                    <p className="footer-muted">
                        Your place to relax, discover, and watch.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>Genres</h3>
                    <div className="footer-links-grid">
                        {footerGenres.map(genre => (
                            <GenreBadge
                                key={genre}
                                genre={genre}
                                type="all"
                            />
                        ))}
                    </div>
                </div>

                <div className="footer-column">
                    <h3>Need Help?</h3>
                    <div className="footer-links-list">
                        <a href="#">Contact Us</a>
                        <a href="#">FAQ</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}