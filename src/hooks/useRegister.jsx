
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";

export function useRegister() {
    const navigate = useNavigate();

    const [dataRegister, setDataRegister] = useState({
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setDataRegister(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setIsSuccess(false);

        const {
            username,
            email,
            phone,
            password,
            confirmPassword,
        } = dataRegister;

        // 1. Validasi input kosong
        if (
            !username.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !password ||
            !confirmPassword
        ) {
            setMessage("Semua kolom wajib diisi");
            return;
        }

        // 2. Validasi password
        if (password.length < 8) {
            setMessage("Password minimal 8 karakter");
            return;
        }

        // 3. Validasi konfirmasi password
        if (password !== confirmPassword) {
            setMessage("Password dan Konfirmasi Password tidak cocok");
            return;
        }

        setIsLoading(true);

        try {
            // 4. Kirim data ke backend
            const response = await api.post("/auth/register", {
                username: username.trim(),
                email: email.trim(),
                phone_number: phone.trim(),
                password,
            });

            // 5. Registrasi berhasil
            setIsSuccess(true);
            setMessage(
                response.data.message || "Registrasi berhasil!"
            );

            // 6. Redirect ke Login
            setTimeout(() => {
                navigate("/sign-in");
            }, 1500);

        } catch (error) {
            console.error("Register gagal:", error);

            const errorMessage = error.response?.data?.message;

            if (errorMessage === "Username already registered") {
                setMessage("Username sudah digunakan.");
            } else if (errorMessage === "Email already registered") {
                setMessage("Email sudah terdaftar.");
            } else {
                setMessage(
                    errorMessage || "Registrasi gagal. Silakan coba lagi."
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    return {
        dataRegister,
        message,
        isSuccess,
        isLoading,
        handleChange,
        handleSubmit,
    };
}
