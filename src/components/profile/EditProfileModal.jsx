
import { useState } from "react";
import { updateMyProfile } from "../../api/profileService";
import "../../styles/EditProfileModal.css";

export default function EditProfileModal({
    userProfile,
    onClose,
    onSaved,
}) {
    const [username, setUsername] = useState(
        userProfile.username || userProfile.name || ""
    );

    const [phoneNumber, setPhoneNumber] = useState(
        userProfile.phone_number || ""
    );

    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    const handleSave = async () => {
        setError("");

        if (!username.trim()) {
            setError("Username wajib diisi.");
            return;
        }

        try {
            setIsSaving(true);

            const updatedProfile = await updateMyProfile({
                username: username.trim(),
                phone_number: phoneNumber.trim(),
            });

            onSaved(updatedProfile);
            onClose();

        } catch (err) {
            console.error("Gagal memperbarui profil:", err);

            setError(
                err.response?.data?.message ||
                "Gagal menyimpan perubahan profil."
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="edit-profile-overlay" onClick={onClose}>
            <div
                className="edit-profile-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="edit-profile-header">
                    <div>
                        <span className="edit-profile-label">
                            ACCOUNT SETTINGS
                        </span>
                        <h2>Edit Profile</h2>
                    </div>

                    <button
                        className="edit-profile-close"
                        onClick={onClose}
                        type="button"
                    >
                        &times;
                    </button>
                </div>

                <div className="edit-profile-form">
                    <div className="edit-profile-field">
                        <label htmlFor="edit-username">Username</label>
                        <input
                            id="edit-username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                        />
                    </div>

                    <div className="edit-profile-field">
                        <label htmlFor="edit-phone">Phone Number</label>
                        <input
                            id="edit-phone"
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="Enter phone number"
                        />
                    </div>

                    <div className="edit-profile-field">
                        <label htmlFor="edit-email">Email Address</label>
                        <input
                            id="edit-email"
                            type="email"
                            value={userProfile.email || ""}
                            readOnly
                        />
                        <small>
                            Email address cannot be changed here.
                        </small>
                    </div>

                    {error && (
                        <p className="edit-profile-error">{error}</p>
                    )}
                </div>

                <div className="edit-profile-footer">
                    <button
                        type="button"
                        className="edit-profile-cancel"
                        onClick={onClose}
                        disabled={isSaving}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="edit-profile-save"
                        onClick={handleSave}
                        disabled={isSaving}
                    >
                        {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    );
}
