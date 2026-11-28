
import api from "./axiosInstance";

export const requestPasswordReset = async (email) => {
    const response = await api.post("/password/forgot", {
        email,
    });

    return response.data;
};

export const resetPassword = async (token, newPassword) => {
    const response = await api.post("/password/reset", {
        token,
        newPassword,
    });

    return response.data;
};
