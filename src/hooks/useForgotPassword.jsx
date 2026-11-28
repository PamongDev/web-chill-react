
import { useState } from "react";
import { requestPasswordReset } from "../api/forgotPasswordService";

export function useForgotPassword() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        setEmail(e.target.value);
        setMessage("");
        setIsSuccess(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setIsSuccess(false);

        if (!email.trim()) {
            setMessage("Email wajib diisi.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await requestPasswordReset(email.trim());

            setIsSuccess(true);
            setMessage(
                response.message ||
                "Jika email terdaftar, link reset password akan dikirim."
            );
        } catch (error) {
            console.error("Forgot password gagal:", error);

            setMessage(
                error.response?.data?.message ||
                "Gagal mengirim permintaan reset password. Silakan coba lagi."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return {
        email,
        message,
        isLoading,
        isSuccess,
        handleChange,
        handleSubmit,
    };
}
