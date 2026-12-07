
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
    updateUser as updateUserAction,
    logout as logoutAction
} from "../redux/features/auth/authSlice";

export function useAuth() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);

    const handleLogout = () => {
        // Hapus session dari localStorage
        localStorage.removeItem("userLoggedIn");
        localStorage.removeItem("accessToken");

        // Hapus authentication state dari Redux
        dispatch(logoutAction());

        navigate("/sign-in", { replace: true });
    };

    const updateUser = (updatedData) => {
        if (!user) return;

        const updatedUser = {
            ...user,
            ...updatedData
        };

        // Perbarui Redux
        dispatch(updateUserAction(updatedData));

        // Perbarui localStorage
        localStorage.setItem(
            "userLoggedIn",
            JSON.stringify(updatedUser)
        );
    };

    return {
        user,
        updateUser,
        handleLogout
    };
}
