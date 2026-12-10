
import api from "./axiosInstance";

// Mengambil komentar berdasarkan contentId
export const getComments = async (contentId, limit = 10, offset = 0) => {
    const response = await api.get(`/comments/${contentId}`, {
        params: { limit, offset }
    });

    return response.data;
};

// Membuat komentar utama
export const createComment = async (contentId, comment_text) => {
    const response = await api.post(`/comments/${contentId}`, {
        comment_text
    });

    return response.data;
};

// Membalas komentar atau balasan lain
export const createReply = async (commentId, comment_text) => {
    const response = await api.post(`/comments/reply/${commentId}`, {
        comment_text
    });

    return response.data;
};

// Mengedit komentar
export const updateComment = async (commentId, comment_text) => {
    const response = await api.put(`/comments/${commentId}`, {
        comment_text
    });

    return response.data;
};

// Menghapus komentar
export const deleteComment = async (commentId) => {
    const response = await api.delete(`/comments/${commentId}`);

    return response.data;
};
