
import { useState, useEffect } from "react";
import { useAuth } from "./useAuth";
import { getMyProfile } from "../api/profileService";

export function useProfilePage() {
    const { user, handleLogout } = useAuth();

    const [userProfile, setUserProfile] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const formatProfile = (data) => {
        const displayName = data.username || "User";

        const joinedDate = data.createdAt
            ? new Date(data.createdAt).toLocaleDateString("id-ID", {
                day: "2-digit",
                month: "long",
                year: "numeric",
            })
            : "—";

        const subscription = data.subscription_type || "free";

        return {
            user_id: data.user_id,
            name: displayName,
            username: displayName,
            email: data.email || "—",
            phone_number: data.phone_number || "",
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(displayName)}&backgroundColor=1f1f1f`,
            plan: subscription.toUpperCase() === "FREE"
                ? "Free"
                : subscription,
            validUntil: "Belum tersedia",
            quality: "Belum tersedia",
            devices: "Belum tersedia",
            joinedDate,
            role: data.role,
        };
    };

    useEffect(() => {
        if (!user?.user_id) return;

        const fetchProfile = async () => {
            try {
                setIsLoading(true);
                setError("");

                const data = await getMyProfile();

                setUserProfile(formatProfile(data));

            } catch (err) {
                console.error("Gagal mengambil profil:", err);

                setError(
                    err.response?.data?.message ||
                    "Gagal mengambil data profil"
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, [user?.user_id]);

    const handleProfileUpdated = (data) => {
        setUserProfile(formatProfile(data));
    };

    return {
        user,
        handleLogout,
        userProfile,
        isLoading,
        error,
        handleProfileUpdated,
    };
}
