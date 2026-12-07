
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import api from "../api/axiosInstance";
import { setCredentials } from "../redux/features/auth/authSlice";

export function useLogin() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [dataLogin, setDataLogin] = useState({
        username: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setDataLogin(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!dataLogin.username || !dataLogin.password) {
            setMessage("Username dan Password wajib diisi");
            return;
        }

        setIsLoading(true);

        try {
            const response = await api.post("/auth/login", {
                identifier: dataLogin.username,
                password: dataLogin.password
            });

            const userData = response.data.data;

            const userSession = {
                user_id: userData.user_id,
                username: userData.username,
                email: userData.email,
                role: userData.role,
                subscription_type: userData.subscription_type
            };

            // Simpan token dan session ke localStorage
            localStorage.setItem("accessToken", userData.token);

            localStorage.setItem(
                "userLoggedIn",
                JSON.stringify(userSession)
            );

            // Simpan informasi user ke Redux
            dispatch(setCredentials(userSession));

            navigate("/");
        } catch (error) {
            console.error("Login gagal:", error);

            setMessage(
                error.response?.data?.message ||
                "Terjadi kesalahan saat login"
            );
        } finally {
            setIsLoading(false);
        }
    };

    return {
        dataLogin,
        message,
        isLoading,
        handleChange,
        handleSubmit
    };
}
