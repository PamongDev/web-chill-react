import Header from "../../components/header/Header";
import FooterHome from "../../components/layout/Footer";
import ProfileHeading from "../../components/profile/ProfileHeading";
import ProfileUserHeader from "../../components/profile/ProfileUserHeader";
import ProfileMembership from "../../components/profile/ProfileMembership";
import ProfileActions from "../../components/profile/ProfileActions";
import { useProfilePage } from "../../hooks/useProfilePage";
import "../../styles/ProfilePage.css";
import { useState } from "react";
import EditProfileModal from "../../components/profile/EditProfileModal";

export default function Profile() {
    const {
        user,
        handleLogout,
        userProfile,
        isLoading,
        error,
        handleProfileUpdated,
    } = useProfilePage();
    const [isEditOpen, setIsEditOpen] = useState(false);

    if (isLoading || !user) {
        return <div className="profile-loading">Loading profile...</div>;
    }

    if (error) {
        return <div className="profile-error">{error}</div>;
    }

    if (!userProfile) return null;


    return (
        <div className="page-wrapper profile-page">
            <Header
                username={userProfile.username}
                email={userProfile.email}
                avatar={userProfile.avatar}
                handleLogout={handleLogout}
            />

            <main className="profile-main">
                <div className="container profile-container">
                    <ProfileHeading />

                        <section className="profile-card">
                            <button
                                className="profile-edit-trigger"
                                onClick={() => setIsEditOpen(true)}
                            >
                                Edit Profile
                            </button>
                        <ProfileUserHeader userProfile={userProfile} />
                        <ProfileMembership userProfile={userProfile} />
                        <ProfileActions handleLogout={handleLogout} />

                        <div className="profile-card-footer">
                            <span>YOUR SPACE. YOUR STORIES.</span>
                            <span>CHILL MOVIES © 2026</span>
                        </div>
                    </section>
                </div>
            </main>

            <FooterHome />
        {isEditOpen && (
            <EditProfileModal
                userProfile={userProfile}
                onClose={() => setIsEditOpen(false)}
                onSaved={handleProfileUpdated}
            />
        )}
        </div>
    );
}