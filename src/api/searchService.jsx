import api from "./axiosInstance";

export const searchContents = async (params) => {
    const response = await api.get("/search", {
        params,
    });

    return response.data.data;
};
