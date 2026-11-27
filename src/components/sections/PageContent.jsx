
import MovieSection from "./MovieSection";
import GenreSection from "../genre/GenreSection";
import FeaturedSection from "../featured/FeaturedSection";
import ContinueWatching from "./ContinueWatching";
import { useContinueWatching } from "../../hooks/useContinueWatching";

export default function PageContent({ homeData, isLoading }) {
    const {
            movies: continueWatchingMovies,
            isLoading: isContinueWatchingLoading
        } = useContinueWatching();
    return (
        <>  
            {/* 1. Top Rated Movies */}
            <div className="page-content">
                <ContinueWatching
                    eyebrow="Lanjutkan"
                    title="Continue Watching"
                    linkTo="/history"
                    movies={continueWatchingMovies}
                    isLoading={isContinueWatchingLoading}
                />
                <MovieSection
                    eyebrow="TOP RATED"
                    title="Top Rated Movies"
                    linkTo="/movies"
                    movies={homeData.top_rated_movies}
                    isLoading={isLoading}
                />
            </div>

            {/* 2. New Releases */}
            <FeaturedSection
                movies={homeData.new_releases}
                titleEyebrow="New Releases"
            />

            {/* 3. Popular Series */}
            <div className="page-content">
                <MovieSection
                    eyebrow="POPULAR SERIES"
                    title="Popular Series"
                    linkTo="/series"
                    movies={homeData.popular_series}
                    isLoading={isLoading}
                />
            </div>

            {/* 4. Genre Highlights */}
            <GenreSection
                genres={homeData.genre_highlights}
            />

            {/* 5. Ongoing Series */}
            <div className="page-content">
                <MovieSection
                    eyebrow="ONGOING SERIES"
                    title="Ongoing Series"
                    linkTo="/series"
                    movies={homeData.ongoing_series}
                    isLoading={isLoading}
                />
            </div>

            {/* 6. New Series */}
            <FeaturedSection
                movies={homeData.new_series}
                titleEyebrow="New Series"
            />
        </>
    );
}
