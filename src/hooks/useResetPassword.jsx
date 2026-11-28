
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword } from "../api/forgotPasswordService";

export function useResetPassword() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "newPassword") {
            setNewPassword(value);
        } else if (name === "confirmPassword") {
            setConfirmPassword(value);
        }

        setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setIsSuccess(false);

        if (!token) {
            setMessage("Reset token tidak ditemukan. Silakan minta link reset password baru.");
            return;
        }

        if (!newPassword || !confirmPassword) {
            setMessage("Semua kolom wajib diisi.");
            return;
        }

        if (newPassword.length < 8) {
            setMessage("Password minimal 8 karakter.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setMessage("Konfirmasi password tidak cocok.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await resetPassword(token, newPassword);

            setIsSuccess(true);
            setMessage(
                response.message || "Password berhasil diperbarui."
            );

            setTimeout(() => {
                navigate("/sign-in");
            }, 2000);

        } catch (error) {
            console.error("Reset password gagal:", error);

            setMessage(
                error.response?.data?.message ||
                "Gagal mengubah password. Silakan coba lagi."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return {
        token,
        newPassword,
        confirmPassword,
        message,
        isLoading,
        isSuccess,
        handleChange,
        handleSubmit,
    };
}
