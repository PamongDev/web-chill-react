import { useDropdown } from "../../hooks/useDropdown";
import ProfileDropdown from "./ProfileDropdown";
import "../../styles/components.css";
import HeaderNavbarMenus from "./HeaderNavbarMenus";
import { useScroll } from "../../hooks/useScroll";
import { Link } from "react-router-dom";
import SearchModal from "../search/SearchModal";
import { useState } from "react";
import SearchButton from "./SearchButton";
import MobileBottomNav from "../layout/MobileBottomNav";

export default function Header({
    username,
    email,
    avatar,
    handleLogout
}) {
    const { isOpen, handleToggle, menuRef } = useDropdown();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const isScrolled = useScroll(10);

    // Ambil data session login untuk fallback
    const sessionUser = JSON.parse(
        localStorage.getItem("userLoggedIn") || "{}"
    );

    // Prioritaskan props jika tersedia, fallback ke session
    const currentUsername = username || sessionUser.username || "User";
    const currentEmail = email || sessionUser.email || "";
    const currentAvatar = avatar || 
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(currentUsername)}&backgroundColor=1f1f1f`;

    return (
        <>
            <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
                <div className="container navbar-wrap">
                    <nav className="navbar" aria-label="Main navigation">
                        <Link to="/" className="brand" aria-label="Chill home">
                            <img
                                src="/assets/images/main/logo only no bg.png"
                                alt="Chill"
                            />
                        </Link>

                        <HeaderNavbarMenus />

                        <div className="nav-actions">
                            <SearchButton
                                onclick={() => setIsSearchOpen(true)}
                            />

                            <div
                                className={`profile-menu ${isOpen ? "is-open" : ""}`}
                                ref={menuRef}
                            >
                                <ProfileDropdown
                                    username={currentUsername}
                                    email={currentEmail}
                                    avatar={currentAvatar}
                                    handleLogout={handleLogout}
                                    isOpen={isOpen}
                                    handletoogle={handleToggle}
                                />
                            </div>
                        </div>
                    </nav>
                </div>
            </header>

            <SearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />

            <MobileBottomNav />
        </>
    );
}