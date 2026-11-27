
import api from "./axiosInstance";

// Mengambil profil user yang sedang login
export const getMyProfile = async () => {
    const response = await api.get("/me");
    return response.data.data;
};

// Memperbarui profil user
export const updateMyProfile = async (data) => {
    const response = await api.patch("/me", data);
    return response.data.data;
};

// Mengganti password
export const changeMyPassword = async (data) => {
    const response = await api.put("/me/password", data);
    return response.data;
};
    