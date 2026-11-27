
import api from "./axiosInstance";

export const getWatchHistory = async () => {
    const response = await api.get("/watch-history");
    return response.data;
};

export const getContinueWatching = async () => {
    const response = await api.get("/watch-history/continue-watching");
    return response.data;
};

export const saveWatchProgress = async (data) => {
    const response = await api.post("/watch-history", data);
    return response.data;
};

export const deleteWatchHistory = async (historyId) => {
    const response = await api.delete(`/watch-history/${historyId}`);
    return response.data;
};
