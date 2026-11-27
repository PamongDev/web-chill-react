
import { useRef, useState, useEffect } from "react";
import ReactPlayer from "react-player";

import {
    getWatchHistory,
    saveWatchProgress,
} from "../../api/watchHistoryService";

function getYoutubeVideoId(value) {
    if (!value) return "";

    if (!value.includes("http")) return value;

    try {
        const url = new URL(value);

        if (url.hostname.includes("youtu.be")) {
            return url.pathname.slice(1);
        }

        if (url.searchParams.get("v")) {
            return url.searchParams.get("v");
        }

        const parts = url.pathname.split("/");
        return parts[parts.length - 1];
    } catch {
        return "";
    }
}

export default function DetailVideoPlayer({
    videoKey,
    title,
    movieId,
    episodeId,
}) {
    const playerRef = useRef(null);
    const lastSavedSecondsRef = useRef(0);
    const isSavingRef = useRef(false);
    const hasAppliedResumeRef = useRef(false);

    const [resumeSeconds, setResumeSeconds] = useState(0);
    const [isResumeReady, setIsResumeReady] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const youtubeId = getYoutubeVideoId(videoKey);

    // 1. Ambil posisi terakhir dari database
    useEffect(() => {
        let cancelled = false;

        const fetchResumeProgress = async () => {
            setIsResumeReady(false);
            setIsPlaying(false);
            setResumeSeconds(0);

            lastSavedSecondsRef.current = 0;
            hasAppliedResumeRef.current = false;

            if (!movieId && !episodeId) {
                setIsResumeReady(true);
                return;
            }

            try {
                const result = await getWatchHistory();

                const history = result.data.find((item) => {
                    if (movieId) {
                        return String(item.movie_id) === String(movieId);
                    }

                    return String(item.episode_id) === String(episodeId);
                });

                // Jika history sudah selesai, mulai dari awal
                const savedSeconds =
                    history && !history.completed_at
                        ? Number(history.progress_seconds) || 0
                        : 0;

                if (!cancelled) {
                    setResumeSeconds(savedSeconds);
                    lastSavedSecondsRef.current = savedSeconds;

                    console.log("Resume position:", savedSeconds);
                }
            } catch (error) {
                console.error(
                    "Gagal mengambil resume progress:",
                    error.response?.data || error.message
                );
            } finally {
                if (!cancelled) {
                    setIsResumeReady(true);
                }
            }
        };

        fetchResumeProgress();

        return () => {
            cancelled = true;
        };
    }, [movieId, episodeId]);

    // 2. Simpan progress ke database
    const saveProgress = async (isCompleted = false) => {
        if (isSavingRef.current || !isResumeReady) return;

        if (!movieId && !episodeId) return;

        const currentTime = playerRef.current?.currentTime;

        if (!Number.isFinite(currentTime) || currentTime <= 0) return;

        const progressSeconds = Math.floor(currentTime);

        isSavingRef.current = true;

        try {
            await saveWatchProgress({
                movieId: movieId ?? null,
                episodeId: episodeId ?? null,
                progressSeconds,
                isCompleted,
            });

            lastSavedSecondsRef.current = progressSeconds;

            console.log("Progress tersimpan:", progressSeconds);
        } catch (error) {
            console.error(
                "Gagal menyimpan progress:",
                error.response?.data || error.message
            );
        } finally {
            isSavingRef.current = false;
        }
    };

    // 3. Simpan setiap tambahan 10 detik
    const handleTimeUpdate = () => {
        const currentTime = playerRef.current?.currentTime;

        if (!Number.isFinite(currentTime)) return;

        const progressSeconds = Math.floor(currentTime);

        if (
            progressSeconds - lastSavedSecondsRef.current >= 10
        ) {
            saveProgress(false);
        }
    };

    // 4. Atur posisi awal video
    const handleReady = () => {
        if (hasAppliedResumeRef.current) return;

        hasAppliedResumeRef.current = true;

        if (playerRef.current && resumeSeconds > 0) {
            playerRef.current.currentTime = resumeSeconds;

            console.log("Melanjutkan dari:", resumeSeconds);
        }

        setIsPlaying(true);
    };

    if (!youtubeId) return null;

    return (
        <section className="container detail-player-section">
            <h3 className="section-subtitle">Pemutar Video</h3>

            <div className="video-player-frame">
                <ReactPlayer
                    key={`${youtubeId}-${movieId ?? episodeId}`}
                    ref={playerRef}
                    src={`https://www.youtube.com/watch?v=${youtubeId}`}
                    title={title}
                    controls
                    playing={isPlaying && isResumeReady}
                    playsInline
                    width="100%"
                    height="100%"
                    onReady={handleReady}
                    onTimeUpdate={handleTimeUpdate}
                    onPause={() => saveProgress(false)}
                    onEnded={() => saveProgress(true)}
                    onError={(error) => {
                        console.error("Player error:", error);
                    }}
                />
            </div>
        </section>
    );
}
